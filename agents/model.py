import os
from langchain_ollama import ChatOllama

def get_model():
    """Returns the configured ChatOllama instance."""
    model_name = os.getenv("OLLAMA_MODEL", "llama3")
    base_url = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
    
    print(f"--- Initialize Model: {model_name} at {base_url} ---")
    
    return ChatOllama(
        model=model_name,
        base_url=base_url,
        temperature=0
    )
