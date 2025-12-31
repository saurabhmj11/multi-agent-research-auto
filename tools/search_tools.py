from langchain_community.tools import DuckDuckGoSearchRun
from langchain_community.document_loaders import PyPDFLoader
import os

def web_search_tool(query: str):
    """
    Performs a web search using DuckDuckGo (Free, No API Key).
    """
    try:
        tool = DuckDuckGoSearchRun()
        # DuckDuckGoSearchRun returns a string directly, but our agent expects a list of dicts for consistency
        # or we adapt to string. Let's wrap it to look similar to Tavily results for compatibility.
        results_text = tool.invoke(query)
        
        # Mock structured result since DDG tool returns a string blob
        return [{"url": "duckduckgo_search", "content": results_text}]
    except Exception as e:
        print(f"Search error: {e}")
        return [{"url": "error", "content": f"Search failed: {str(e)}"}]

def pdf_loader_tool(file_path: str):
    """
    Loads text from a PDF file.
    """
    loader = PyPDFLoader(file_path)
    pages = loader.load_and_split()
    return [page.page_content for page in pages]

# Wrapper for direct usage if needed
class ResearchTools:
    @staticmethod
    def search(query):
        return web_search_tool(query)
    
    @staticmethod
    def read_pdf(path):
        return pdf_loader_tool(path)
