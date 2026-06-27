from services.connection_pool import connection_pool
from services.cache import schema_cache

def get_schema_for_session(session_id):
    if session_id in schema_cache:
        return schema_cache[session_id]
        
    connection = connection_pool.get_connection(session_id)
    if not connection:
        return None
        
    schema = connection.get_schema()
    schema_cache[session_id] = schema
    return schema
