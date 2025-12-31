from agents.model import get_model
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from typing import List
from pydantic import BaseModel, Field

class Plan(BaseModel):
    steps: List[str] = Field(description="List of specific research steps to answer the query")

def planner_agent(state):
    print("---PLANNER AGENT (DEEP THINKING)---")
    query = state['query']
    
    llm = get_model()
    
    parser = JsonOutputParser(pydantic_object=Plan)
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", """You are a Lead Research Architect. Your goal is to break down a user's research topic into a comprehensive, multi-angle research plan.
        Do not just scratch the surface. Think about:
        1. Context and History
        2. Current State of the Art / Facts
        3. Conflicting Viewpoints or Controversies
        4. Future Implications
        
        Return a JSON object with a list of 4-6 precise, search-optimized queries as 'steps'."""),
        ("user", "Topic: {query}\n\n{format_instructions}")
    ])
    
    chain = prompt | llm | parser
    
    response = chain.invoke({"query": query, "format_instructions": parser.get_format_instructions()})
    
    return {"plan": response['steps']}
