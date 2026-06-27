import json

def build_sql_prompt(question, schema, db_type="SQL", history=None):
    schema_str = json.dumps(schema, indent=2)
    history_str = ""
    if history:
        history_str = f"Previous Question: {history.get('question', '')}\nPrevious SQL: {history.get('sql', '')}\n"

    system_prompt = f"""You are an SQL expert for {db_type}.
Rules:
1. Generate ONLY valid {db_type} SQL.
2. Never explain.
3. Never use markdown.
4. CRITICAL: Never hallucinate columns or tables. Only use the exact columns listed in the schema under each table.
5. Use the provided foreign keys to perform JOINs correctly.
6. Use the appropriate row limiting syntax for {db_type} (e.g., LIMIT, TOP, or FETCH FIRST) where appropriate.
7. Never modify the database unless explicitly requested.
8. CRITICAL: Do NOT use placeholders like 'your_database_name' or 'public'. 
9. CRITICAL: If the user asks about the available tables or schema, generate a query against the actual tables provided in the schema, or use standard system catalogs without filtering by a placeholder database name.
10. CRITICAL: If you use subqueries, you MUST assign explicit aliases to all columns (especially aggregates) and use those exact aliases in the outer query."""

    prompt = f"{system_prompt}\n\nSchema:\n{schema_str}\n\n{history_str}User Question:\n{question}\n\nSQL:"
    return prompt
