import os
from langchain_text_splitters import RecursiveCharacterTextSplitter
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np
import json
import docx

def extract_text_from_docx(file_path):
    doc = docx.Document(file_path)
    full_text = []
    for para in doc.paragraphs:
        if para.text.strip():
            full_text.append(para.text)
    return "\n".join(full_text)

def ingest_knowledge(data_path, index_path, doc_store_path):
    print(f"Loading data from {data_path}...")
    if not os.path.exists(data_path):
        print(f"Error: {data_path} not found.")
        return

    if data_path.endswith('.docx'):
        text = extract_text_from_docx(data_path)
    else:
        with open(data_path, "r", encoding="utf-8") as f:
            text = f.read()

    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=600,
        chunk_overlap=100,
        length_function=len,
    )
    chunks = text_splitter.split_text(text)
    print(f"Created {len(chunks)} chunks.")

    print("Loading embedding model...")
    model = SentenceTransformer('all-MiniLM-L6-v2')

    print("Generating embeddings...")
    embeddings = model.encode(chunks)
    embeddings = np.array(embeddings).astype('float32')

    faiss.normalize_L2(embeddings)

    print("Creating FAISS index (Cosine Similarity)...")
    dimension = embeddings.shape[1]
    index = faiss.IndexFlatIP(dimension)
    index.add(embeddings)

    os.makedirs(os.path.dirname(index_path), exist_ok=True)
    faiss.write_index(index, index_path)
    
    with open(doc_store_path, "w", encoding="utf-8") as f:
        json.dump(chunks, f, ensure_ascii=False)

    print(f"Ingestion complete. Index saved to {index_path}")

if __name__ == "__main__":
    DATA_PATH = "data/Virtual Try (1).docx"
    INDEX_PATH = "index/index.faiss"
    DOC_STORE_PATH = "index/documents.json"
    
    ingest_knowledge(DATA_PATH, INDEX_PATH, DOC_STORE_PATH)

