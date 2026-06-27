from cachetools import TTLCache

schema_cache = TTLCache(maxsize=100, ttl=3600)
chat_history_cache = TTLCache(maxsize=1000, ttl=86400)
