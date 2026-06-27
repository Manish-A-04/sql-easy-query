import json
from services.ollama import generate_text

async def summarize_results(question, rows):
    rows_str = json.dumps(rows, default=str)
    
    prompt = f"""You are a friendly and intelligent data analyst assistant.
User asked: {question}
Database returned: {rows_str}

Analyze the database results and provide a rich, natural, and conversational response to the user's question. 
If the data contains numbers, dates, or lists, format them beautifully in your response to be easily readable. 
Do NOT show the raw JSON arrays or dictionaries. Do NOT explain the SQL query. Just give a direct, polished answer that a human would enjoy reading."""

    summary = await generate_text(prompt)
    return summary
