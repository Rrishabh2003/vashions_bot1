import faiss
import numpy as np
import json
from sentence_transformers import SentenceTransformer

class Retriever:
    def __init__(self, index_path, doc_store_path):
        self.index = faiss.read_index(index_path)
        with open(doc_store_path, "r") as f:
            self.chunks = json.load(f)
        self.model = SentenceTransformer('all-MiniLM-L6-v2')

    def retrieve(self, query, k=3, threshold=0.30):
        query_embedding = self.model.encode([query])
        query_embedding = np.array(query_embedding).astype('float32')
        
        faiss.normalize_L2(query_embedding)

        distances, indices = self.index.search(query_embedding, k)

        
        results = []
        for dist, idx in zip(distances[0], indices[0]):
            print(f"DEBUG - FAISS Match: Score={dist:.4f} for Chunk {idx}")
            if idx < len(self.chunks) and dist >= threshold:
                results.append(self.chunks[idx])

        
        return results

if __name__ == "__main__":
    retriever = Retriever("index/index.faiss", "index/documents.json")
    test_query = "What is Vashions AI?"
    context = retriever.retrieve(test_query)
    print(f"Query: {test_query}")
    print(f"Retrieved {len(context)} chunks:")
    for i, c in enumerate(context):
        print(f"Chunk {i+1}: {c[:100]}...")
