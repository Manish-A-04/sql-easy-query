from fastapi import APIRouter, HTTPException
import uuid
from models.schemas import ConnectRequest, ConnectResponse
from services.connection_pool import connection_pool
from services.schema_service import get_schema_for_session

router = APIRouter(prefix="/api/database", tags=["database"])

@router.post("/connect", response_model=ConnectResponse)
def connect_db(request: ConnectRequest):
    session_id = str(uuid.uuid4())
    success = connection_pool.add_connection(session_id, request.db_type, request.connection_string, request.read_only)
    if not success:
        raise HTTPException(status_code=400, detail="Failed to connect to database")
    return ConnectResponse(session_id=session_id, message="Connected successfully")

@router.post("/disconnect/{session_id}")
def disconnect_db(session_id: str):
    connection_pool.remove_connection(session_id)
    return {"message": "Disconnected successfully"}

@router.get("/schema/{session_id}")
def get_schema(session_id: str):
    schema = get_schema_for_session(session_id)
    if not schema:
        raise HTTPException(status_code=404, detail="Schema not found or not connected")
    return {"schema": schema}
