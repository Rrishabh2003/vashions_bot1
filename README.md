# Vashion AI (React + FastAPI)

A production-grade, domain-restricted Retrieval-Augmented Generation (RAG) chatbot using FAISS for vector storage and Groq (Llama-3) for response generation. The streamli app was replaced by a modern React frontend and FastAPI backend.

## Features
- **Cosine Similarity Retrieval**: Using Inner Product search with normalized vectors and 600/100 chunking for optimal context parsing.
- **Glassmorphism UI**: Beautiful, premium React frontend built with Vite.
- **FastAPI Backend**: Fast, modular REST API.
- **Personalization**: Injects user data into the prompt for tailored context.

## Setup Instructions

### 1. Requirements & Environment
Ensure you have `python 3.9+` and `Node.js` installed.
Add your Groq API key to `.env` in the root:
```env
GROQ_API_KEY=your_groq_api_key_here
```

### 2. Backend Setup
Install the Python dependencies:
```bash
pip install -r requirements.txt
```
Ingest the knowledge base to create the FAISS index:
```bash
python src/ingest.py
```
Start the FastAPI backend server:
```bash
uvicorn backend.main:app --reload
```
*The backend will be running at `http://localhost:8000`.*

### 3. Frontend Setup
Open a new terminal window and navigate to `frontend`:
```bash
cd frontend
npm install
npm run dev
```
*The frontend will run at `http://localhost:5173`. Open this URL in your browser.*

## File Structure
- `data/knowledge.txt`: Source documentation for retrieval.
- `index/`: Contains the FAISS index and document storage json.
- `src/ingest.py`: Script to build the vector index.
- `src/retrieve.py`: Logic for semantic search.
- `src/llm.py`: Integration with Groq's API.
- `backend/main.py`: FastAPI application serving `/chat` REST endpoint.
- `frontend/`: The React + Vite SPA.
