import uvicorn
import os
import dotenv
from models import Candidate, User
from pymongo import MongoClient
from datetime import datetime, timedelta
from beanie import Document
from pydantic import BaseModel
from fastapi import HTTPException, status, File, FastAPI
from bson.objectid import ObjectId
from fastapi.responses import FileResponse
from passlib.hash import bcrypt
from fastapi import Depends
from auth import JWTHandler, get_current_user
import random
import string

dotenv.load_dotenv()

MONGO_URL = os.getenv("ME_CONFIG_MONGODB_URL")
MONGO_USERNAME = os.getenv("ME_CONFIG_MONGODB_USERNAME")
MONGO_PASSWORD = os.getenv("ME_CONFIG_MONGODB_PASSWORD")

MONGO_CLIENT = MongoClient(MONGO_URL)
MONGO_DB = MONGO_CLIENT["admin"]


app = FastAPI()


from add_canidates import add_candidate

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

def mongo_to_dict(mongo_obj):
    # Convert the ObjectId to string for serialization
    mongo_dict = dict(mongo_obj)
    mongo_dict["_id"] = str(mongo_dict["_id"])  # Convert ObjectId to string
    return mongo_dict

@app.post("/api/mongo/get_candidate")
async def get_candidate(request: dict):
    try:
        # if MONvGO_DB["candidates"].find({}).count() == 0:
        token = request.get("token")
        if not token or not MONGO_DB["users"].find_one({"access_token": token}):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        add_candidate(MONGO_DB)
        print(request, 'get_candidate')
        specialization = request.get("specialization")

        # Validate that candidate_id is provided
        if not specialization:
            candidate = MONGO_DB["candidates"].find({})

        # Fetch the candidate from MongoDB
        else:
            candidate = MONGO_DB["candidates"].find({"specialization": specialization})

        # Check if the candidate exists
        if not candidate:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Candidate not found")

        return {"status": "ok", "data": [mongo_to_dict(c) for c in candidate]}
    except HTTPException as e:
        # Handle validation errors or missing candidate ID
        return {"status": "error", "error": e.detail}
    except Exception as e:
        # Handle unexpected errors
        return {"status": "error", "error": str(e)}

@app.post("/api/create_candidate")
async def create_candidate(request: dict):
    try:
        candidate = request.get("candidate")

        # Validate that candidate data is provided
        if not candidate:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Candidate data is required")

        # Validate the candidate data using the Candidate Pydantic model
        candidate_obj = Candidate(**candidate)  # Will raise error if any fields are missing or invalid
        if MONGO_DB["candidates"].find_one({"name": candidate_obj.name}):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Candidate already exists")
        # Insert the candidate data into MongoDB
        MONGO_DB["candidates"].insert_one(candidate_obj.dict())

        return {"status": "ok", "data": candidate_obj.dict()}
    except HTTPException as e:
        # Handle validation errors or missing candidate data
        return {"status": "error", "error": e.detail}
    except Exception as e:
        # Handle unexpected errors
        return {"status": "error", "error": str(e)}

@app.post("/api/search_candidate")
async def search_candidate(request: dict):
    try:
        # if MONGO_DB["candidates"].find({}).count() == 0:
        add_candidate(MONGO_DB)
        token = request.get("token")
        if not token:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        # check expiry
        user = MONGO_DB["users"].find_one({"access_token": token})
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        if user["expires_at"] < datetime.now():
            MONGO_DB["users"].delete_one({"access_token": token})
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        print(request, 'search_candidate')
        search_query = request.get("query")
        # Validate that query is provided
        if not search_query:
            return get_candidate(request)
        # Fetch the candidate from MongoDB
        l = []
        for i in MONGO_DB["candidates"].find({"$or": [{"name": {"$regex": search_query}}, {"email": {"$regex": search_query}}, {"phone": {"$regex": search_query}}, {"nationality": {"$regex": search_query}}, {"education": {"$regex": search_query}}, {"specialization": {"$regex": search_query}}]}):
            l.append(mongo_to_dict(i))
        if not l:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Candidate not found")
        return {"status": "ok", "data": l}
    except HTTPException as e:
        # Handle validation errors or missing candidate ID
        return {"status": "error", "error": e.detail}
    except Exception as e:
        # Handle unexpected errors
        return {"status": "error", "error": str(e)}
        
@app.post("/api/mongo/download_cv")
async def download_cv(request: dict):
    try:
        token = request.get("token")
        if not token:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        # check expiry
        user = MONGO_DB["users"].find_one({"access_token": token})
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        if user["expires_at"] < datetime.now():
            MONGO_DB["users"].delete_one({"access_token": token})
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        # print(request, 'download_cv')
        # print(request.get("id"))
        candidate_id = request.get("id")
        # Validate that candidate_id is provided
        if not candidate_id:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Candidate ID is required")
        # Fetch the candidate from MongoDB
        candidate = MONGO_DB["candidates"].find_one({"_id": ObjectId(candidate_id)})
        # Check if the candidate exists
        # print(candidate)
        if not candidate:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Candidate not found")
        # Return the CV file
        return FileResponse(candidate["CVPath"])
    except HTTPException as e:
        # Handle validation errors or missing candidate ID
        return {"status": "error", "error": e.detail}
    except Exception as e:
        # Handle unexpected errors
        return {"status": "error", "error": str(e)}

@app.post("/api/generate_visitor_account")
async def generate_visitor_account(request: dict):
    try:
        # generate a random username and password of 8 characters
        username = request.get("username")
        days = request.get("days")
        expires_at = datetime.now() + timedelta(days=days)
        # print(username, 'username')
        if not username:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Username is required")
        if MONGO_DB["users"].find_one({"username": username}):
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Username already exists")
        password = ''.join(random.choices(string.ascii_letters + string.digits, k=8))
        _type = "visitor"
        MONGO_DB["users"].insert_one({"username": username, "password": bcrypt.hash(password), "_type": _type, "access_token": None, "expires_at": expires_at})
        return {"status": "ok", "data": {"user": {"username": username, "password": password, "expires_at": expires_at}}}
    except HTTPException as e:
        # Handle validation errors or missing user data
        return {"status": "error", "error": e.detail}
    except Exception as e:
        # Handle unexpected errors
        return {"status": "error", "error": str(e)}

@app.post("/api/login")
async def login(request: dict):
    try:
        username = request.get("username")
        password = request.get("password")
        user = MONGO_DB["users"].find_one({"username": username})
        # check expiry
        if user["expires_at"] < datetime.now():
            MONGO_DB["users"].delete_one({"username": username})
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        if not bcrypt.verify(password, user["password"]):
            # print("Invalid credentials")
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        Token = JWTHandler().encode_token(username)
        MONGO_DB["users"].update_one({"username": username}, {"$set": {"access_token": Token}})
        return {"status": "ok", "data": {"token": Token}}
    except HTTPException as e:
        # Handle validation errors or missing user data
        return {"status": "error", "error": e.detail}
    except Exception as e:
        # Handle unexpected errors
        return {"status": "error", "error": str(e)}

@app.post("/api/is_logged_in")
async def is_logged_in(request: dict):
    try:
        token = request.get("token")
        user = MONGO_DB["users"].find_one({"access_token": token})
        # check expiry
        if user["expires_at"] < datetime.now():
            MONGO_DB["users"].delete_one({"access_token": token})
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        return {"status": "ok", "data": {"is_logged_in": True}}
    except HTTPException as e:
        # Handle validation errors or missing user data
        return {"status": "error", "error": e.detail}
    except Exception as e:
        # Handle unexpected errors
        return {"status": "error", "error": str(e)}

@app.post("/api/logout")
async def logout(request: dict):
    try:
        token = request.get("token")
        if not token:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        user = MONGO_DB["users"].find_one({"access_token": token})
        # check expiry
        if user["expires_at"] < datetime.now():
            MONGO_DB["users"].delete_one({"access_token": token})
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        MONGO_DB["users"].update_one({"access_token": token}, {"$set": {"access_token": None}})
        return {"status": "ok", "data": {"token": None}}
    except HTTPException as e:
        return {"status": "error", "error": e.detail}
    except Exception as e:
        return {"status": "error", "error": str(e)}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)