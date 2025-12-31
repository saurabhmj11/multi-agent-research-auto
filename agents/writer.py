from agents.model import get_model
from langchain_core.prompts import ChatPromptTemplate

def writer_agent(state):
    print("---WRITER AGENT (EXECUTIVE MODE)---")
    query = state['query']
    research_data = state.get('research_data', [])
    verification_results = state.get('verification_results', [])
    
    # Context building
    context = ""
    for item in research_data:
        context += f"## Topic: {item['step']}\n"
        results = item.get('results', [])
        # DuckDuckGo returns a list with one item usually, or list of items. Handle carefully.
        if isinstance(results, list):
            for res in results:
                content = res.get('content', '')
                url = res.get('url', 'N/A')
                context += f"**Source**: {url}\n> {content[:800]}...\n\n"
        else:
            context += f"> {str(results)}\n\n"
            
    llm = get_model()
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", """You are an Executive AI Analyst. Your task is to write a "Competition Killer" research report.
        
        Guidelines:
        - **Format**: Beautifully structured Markdown with H2, H3, bullet points, and blockquotes.
        - **Tone**: Professional, insightful, and authoritative. Avoid generic AI fluff.
        - **Structure**:
            1. **Executive Summary**: High-level impact and key findings.
            2. **Deep Dive Analysis**: Comprehensive breakdown of the research.
            3. **Market/Strategic Implications**: What does this mean for the future?
            4. **Conclusion**: Final verdict.
        - **Citation**: seamlessly integrate verified facts.
        
        Do not start with "Here is your report". Jump straight into the title."""),
        ("user", "Research Topic: {query}\n\nRaw Intelligence Data:\n{context}\n\nDraft the premium report now.")
    ])
    
    chain = prompt | llm
    
    response = chain.invoke({"query": query, "context": context})
    
    return {"final_report": response.content}
