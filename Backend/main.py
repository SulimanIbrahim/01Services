import uvicorn
import os
from fastapi import FastAPI
import dotenv
from pymongo import MongoClient
from datetime import datetime
from beanie import Document
from pydantic import BaseModel
from fastapi import HTTPException, status

dotenv.load_dotenv()

MONGO_URL = os.getenv("ME_CONFIG_MONGODB_URL")
MONGO_USERNAME = os.getenv("ME_CONFIG_MONGODB_USERNAME")
MONGO_PASSWORD = os.getenv("ME_CONFIG_MONGODB_PASSWORD")

MONGO_CLIENT = MongoClient(MONGO_URL)
MONGO_DB = MONGO_CLIENT["admin"]


app = FastAPI()


# Define the Candidate class using Pydantic
class Candidate(BaseModel):
    name: str
    email: str
    nationality: str
    phone: str
    education: str
    years_of_experience: int
    specialization: str
    DOB: str  # Can be changed to a Date type if needed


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
        


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)