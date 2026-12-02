from backend.main import app as fastapi_app


async def app(scope, receive, send):
    # Vercel meneruskan path dengan prefix /api; hapus prefix agar cocok dengan rute FastAPI.
    if scope["type"] in ("http", "websocket"):
        path = scope.get("path", "")
        if path == "/api" or path.startswith("/api/"):
            scope = dict(scope, path=path[4:] or "/")
    await fastapi_app(scope, receive, send)
