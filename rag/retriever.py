import os
from typing import List
from langchain_community.vectorstores import FAISS
# from langchain_openai import OpenAIEmbeddings # Removed
from langchain_ollama import OllamaEmbeddings # Added
from langchain_core.documents import Document

class RAGRetriever:
    def __init__(self):
        # Using Ollama Embeddings (nomic-embed-text is good, or llama3)
        # defaulting to llama3 if not specified, but nomic-embed-text is better for embeddings
        self.embeddings = OllamaEmbeddings(model="nomic-embed-text") 
        self.vector_store_path = "faiss_index"
        if os.path.exists(self.vector_store_path):
            self.vector_store = FAISS.load_local(self.vector_store_path, self.embeddings, allow_dangerous_deserialization=True)
        else:
            # Initialize empty
            self.vector_store = None

    def ingest_documents(self, documents: List[str], metadatas: List[dict] = None):
        """
        Ingest a list of text content into the vector store.
        """
        docs = [Document(page_content=txt, metadata=meta or {}) for txt, meta in zip(documents, metadatas or [{} for _ in documents])]
        
        if self.vector_store is None:
            self.vector_store = FAISS.from_documents(docs, self.embeddings)
        else:
            self.vector_store.add_documents(docs)
        
        self.vector_store.save_local(self.vector_store_path)

    def search(self, query: str, k: int = 3):
        if not self.vector_store:
            return []
        return self.vector_store.similarity_search(query, k=k)

rage_retriever = RAGRetriever()
