import sys
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Dict, Any, List

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "src")))

from retrieve import Retriever
from llm import LLMInterface

app = FastAPI(title="Vashion AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

INDEX_PATH = os.path.join(os.path.dirname(__file__), "..", "index", "index.faiss")
DOC_STORE_PATH = os.path.join(os.path.dirname(__file__), "..", "index", "documents.json")

try:
    retriever = Retriever(INDEX_PATH, DOC_STORE_PATH)
    llm = LLMInterface()
    print("Backend initialized successfully.")
except Exception as e:
    print(f"Error initializing backend: {e}")
    retriever = None
    llm = None

class ChatRequest(BaseModel):
    query: str
    user_data: Optional[Dict[str, Any]] = None

class ChatResponse(BaseModel):
    response: str
    sources: List[str]

@app.get("/health")
def health_check():
    if not retriever or not llm:
        raise HTTPException(status_code=503, detail="RAG system not initialized properly.")
    return {"status": "ok", "message": "Vashion AI Backend is running."}

@app.post("/chat", response_model=ChatResponse)
def chat_endpoint(req: ChatRequest):
    if not retriever or not llm:
        raise HTTPException(status_code=503, detail="RAG system not initialized properly.")
    
    try:
        context = retriever.retrieve(req.query)
        response_text = llm.generate_response(req.query, context, user_data=req.user_data)
        
        sources = context if "contact support@vashion.com" not in response_text else []
            
        return ChatResponse(response=response_text, sources=sources)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
