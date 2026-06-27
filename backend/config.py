import os

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")
MODEL_NAME = os.getenv("MODEL_NAME", "gemma3:4b")
DB_POOL_SIZE = int(os.getenv("DB_POOL_SIZE", "5"))
MAX_ROWS_LIMIT = int(os.getenv("MAX_ROWS_LIMIT", "100"))
