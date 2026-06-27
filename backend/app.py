from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.database import router as database_router
from api.chat import router as chat_router
from services.ollama import generate_text
import asyncio

app = FastAPI(title="Text-to-SQL API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(database_router)
app.include_router(chat_router)

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(generate_text("hello"))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.app:app", host="0.0.0.0", port=8000, reload=True)
