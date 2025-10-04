# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# CORS setup
origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],  # Allow POST, OPTIONS, etc.
    allow_headers=["*"],
)

# Request model
class DreamRequest(BaseModel):
    dream: str

@app.post("/generate-dream")  # Make sure it's POST
async def generate_dream(request: DreamRequest):
    # Replace with your RunwayML video generation logic
    dream_text = request.dream
    return {"videoUrl": f"https://example.com/video-for-{dream_text}.mp4"}
