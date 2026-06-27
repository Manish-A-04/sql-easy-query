import httpx
import json
from config import OLLAMA_URL, MODEL_NAME

async def generate_text(prompt):
    async with httpx.AsyncClient() as client:
        payload = {
            "model": MODEL_NAME,
            "prompt": prompt,
            "stream": False
        }
        response = await client.post(f"{OLLAMA_URL}/api/generate", json=payload, timeout=60.0)
        if response.status_code == 200:
            data = response.json()
            return data.get("response", "").strip()
        return ""
