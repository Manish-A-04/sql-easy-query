from fastapi import APIRouter
from fastapi.responses import StreamingResponse
import json
from models.schemas import ChatRequest
from services.schema_service import get_schema_for_session
from services.prompt_builder import build_sql_prompt
from services.ollama import generate_text
from services.sql_validator import validate_sql
from security.dangerous_sql import is_dangerous_sql
from services.sql_executor import execute_sql
from services.summarizer import summarize_results
from services.cache import chat_history_cache
from services.connection_pool import connection_pool

router = APIRouter(prefix="/api/chat", tags=["chat"])

@router.post("/query")
async def chat_query(request: ChatRequest):
    async def event_generator():
        try:
            yield f"data: {json.dumps({'status': 'Retrieving schema...'})}\n\n"
            schema = get_schema_for_session(request.session_id)
            if not schema:
                yield f"data: {json.dumps({'error': 'Not connected to a database'})}\n\n"
                return

            history = chat_history_cache.get(request.session_id, None)

            connection = connection_pool.get_connection(request.session_id)
            db_type = connection.db_type if connection else "SQL"

            max_retries = 3
            current_prompt = build_sql_prompt(request.message, schema, db_type, history)
            
            rows = None
            for attempt in range(max_retries):
                if attempt > 0:
                    yield f"data: {json.dumps({'status': f'Self-correcting SQL (Attempt {attempt+1})...'})}\n\n"
                else:
                    yield f"data: {json.dumps({'status': 'Generating SQL...'})}\n\n"
                    
                sql = await generate_text(current_prompt)
                if not sql:
                    yield f"data: {json.dumps({'error': 'Failed to generate SQL'})}\n\n"
                    return
                
                sql = sql.replace('```sql', '').replace('```', '').strip()
                
                if (not connection or connection.read_only) and is_dangerous_sql(sql):
                    yield f"data: {json.dumps({'error': 'Dangerous SQL detected', 'sql': sql})}\n\n"
                    return
                    
                if not validate_sql(sql):
                    if attempt == max_retries - 1:
                        yield f"data: {json.dumps({'error': 'Invalid SQL syntax', 'sql': sql})}\n\n"
                        return
                    current_prompt += f"\n\nERROR: The SQL syntax is invalid. Please fix it and return ONLY the corrected SQL."
                    continue
                    
                yield f"data: {json.dumps({'status': 'Executing SQL...', 'sql': sql})}\n\n"
                try:
                    rows = execute_sql(request.session_id, sql)
                    break
                except Exception as db_err:
                    if attempt == max_retries - 1:
                        raise db_err
                    current_prompt += f"\n\nThe query failed with error: {str(db_err)}\nPlease fix the SQL query to resolve this exact error. Remember the rules (alias your subqueries, use exact columns). Return ONLY the corrected SQL."

            yield f"data: {json.dumps({'status': 'Summarizing results...'})}\n\n"
            summary = await summarize_results(request.message, rows)

            chat_history_cache[request.session_id] = {
                'question': request.message,
                'sql': sql
            }

            final_result = {
                'sql': sql,
                'rows': rows,
                'summary': summary
            }
            yield f"data: {json.dumps({'status': 'Done', 'result': final_result}, default=str)}\n\n"

        except Exception as e:
            yield f"data: {json.dumps({'error': str(e)})}\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")
