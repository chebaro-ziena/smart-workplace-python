from fastapi import FastAPI
from .database import engine

app = FastAPI()

@app.get("/")
async def root():
    connection = engine.connect()
    connection.close()

    return {
        "database": "Connected successfully"
    }