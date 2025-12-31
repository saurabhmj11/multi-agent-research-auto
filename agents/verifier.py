from agents.model import get_model
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from typing import List, Dict, Any
from pydantic import BaseModel, Field

class VerificationResult(BaseModel):
    is_conclusive: bool = Field(description="Whether the researched information is sufficient")
    contradictions: List[str] = Field(description="List of found contradictions or gaps")
    verified_facts: List[str] = Field(description="List of verified facts")

def verifier_agent(state):
    print("---VERIFIER AGENT---")
    query = state['query']
    research_data = state.get('research_data', [])
    
    # Flatten research data for context
    context = ""
    for item in research_data:
        context += f"Step: {item['step']}\n"
        for result in item['results']:
            context += f"Source: {result.get('url', 'unknown')}\nContent: {result.get('content', '')[:500]}...\n\n"
            
    llm = get_model()
    parser = JsonOutputParser(pydantic_object=VerificationResult)
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are a senior verifier. specific responsibility is to check if the gathered information is sufficient and consistent to answer the user query. Output JSON."),
        ("user", "Query: {query}\n\nGathered Information:\n{context}\n\n{format_instructions}")
    ])
    
    chain = prompt | llm | parser
    
    response = chain.invoke({"query": query, "context": context, "format_instructions": parser.get_format_instructions()})
    
    return {"verification_results": [response]}
