from pydantic import BaseModel
from typing import Dict, Any, Optional, List

class ConnectRequest(BaseModel):
    db_type: str
    connection_string: str
    read_only: bool = True

class ConnectResponse(BaseModel):
    session_id: str
    message: str

class ChatRequest(BaseModel):
    session_id: str
    message: str

class QueryResult(BaseModel):
    sql: str
    rows: List[Dict[str, Any]]
    summary: str
