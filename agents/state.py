from typing import TypedDict, Annotated, List, Dict, Any, Union
import operator

class AgentState(TypedDict):
    query: str
    plan: List[str]
    research_data: List[Dict[str, Any]]
    verification_results: List[Dict[str, str]]
    final_report: str
    current_step: str
    # Messages list for chat history if needed, though we track state explicitly
    messages: List[Dict[str, str]]
