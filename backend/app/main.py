from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware

from app.api.employees import router as employee_router
from app.api.rooms import router as room_router
from app.api.devices import router as device_router
from app.api.auth import router as auth_router
from app.api.microsoft_auth import router as microsoft_router

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.add_middleware(
    SessionMiddleware,
    secret_key="supersecretkey",
    same_site="lax",
    https_only=False,
    session_cookie="session"
)

app.include_router(microsoft_router)
app.include_router(auth_router)
app.include_router(employee_router)
app.include_router(room_router)
app.include_router(device_router)


@app.get("/")
async def root():
    return {
        "message": "Smart Workplace API"
    }