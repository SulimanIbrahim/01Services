import uvicorn
import os
from fastapi import FastAPI
import dotenv
from pymongo import MongoClient

dotenv.load_dotenv()

MONGO_URL = os.getenv("ME_CONFIG_MONGODB_URL")
MONGO_USERNAME = os.getenv("ME_CONFIG_MONGODB_USERNAME")
MONGO_PASSWORD = os.getenv("ME_CONFIG_MONGODB_PASSWORD")

MONGO_CLIENT = MongoClient(MONGO_URL)
MONGO_DB = MONGO_CLIENT["collection"]


app = FastAPI()

@app.get("/api/")
async def root():
    return {"message": "Hello World"}

@app.get("/api/health")
async def health():
    return {"status": "ok"}


@app.get("/api/mongo")
async def mongo():
    try:
        MONGO_DB.command("ping")
        return {"status": "ok", "data": {"message": "MongoDB is running"}}
    except Exception as e:
        return {"status": "error", "error": str(e)}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)