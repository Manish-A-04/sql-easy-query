from services.connection_pool import connection_pool
from security.dangerous_sql import is_dangerous_sql
from config import MAX_ROWS_LIMIT
import re

def execute_sql(session_id, sql):
    connection = connection_pool.get_connection(session_id)
    if not connection:
        raise ValueError("Database connection not found.")
        
    if connection.read_only and is_dangerous_sql(sql):
        raise ValueError("Dangerous SQL detected. Execution blocked.")
    
    sql = sql.strip().rstrip(';')
    db_type = getattr(connection, "db_type", "sqlite").lower()
    
    if db_type == "sqlserver":
        if not re.search(r'\btop\b', sql, re.IGNORECASE):
            sql = re.sub(r'^(?i)\s*select\b', f'SELECT TOP {MAX_ROWS_LIMIT}', sql)
    elif db_type == "oracle":
        if not re.search(r'\bfetch first\b', sql, re.IGNORECASE) and not re.search(r'\brownum\b', sql, re.IGNORECASE):
            sql = f"{sql} FETCH FIRST {MAX_ROWS_LIMIT} ROWS ONLY"
    else:
        if not re.search(r'\blimit\b', sql, re.IGNORECASE):
            sql = f"{sql} LIMIT {MAX_ROWS_LIMIT}"
        
    return connection.execute(sql)
