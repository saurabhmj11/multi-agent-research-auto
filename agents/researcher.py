from tools.search_tools import web_search_tool
from rag.retriever import rage_retriever
import concurrent.futures

def search_single_step(step):
    """Execution function for a single research step"""
    print(f"   -> Researching: {step}")
    # 1. Search Web
    web_results = web_search_tool(step)
    
    # 2. Search RAG (if valid)
    try:
        rag_results = rage_retriever.search(step)
        rag_formatted = [{"url": "local_rag", "content": doc.page_content} for doc in rag_results]
    except Exception:
        rag_formatted = []
    
    # Combine
    all_results = web_results + rag_formatted
    return {"step": step, "results": all_results}

def researcher_agent(state):
    print("---RESEARCHER AGENT (PARALLEL)---")
    
    # Get all planned steps that haven't been researched yet
    plan = state.get('plan', [])
    research_data = state.get('research_data', [])
    existing_steps = {item['step'] for item in research_data}
    
    steps_to_execute = [step for step in plan if step not in existing_steps]
    
    if not steps_to_execute:
        # If no new steps, maybe just return or handle edge case
        return {}
    
    print(f"Concurrent execution of {len(steps_to_execute)} steps...")
    
    new_results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        future_to_step = {executor.submit(search_single_step, step): step for step in steps_to_execute}
        for future in concurrent.futures.as_completed(future_to_step):
            try:
                result = future.result()
                new_results.append(result)
            except Exception as exc:
                print(f"Step generated an exception: {exc}")

    # Combine old and new data
    updated_research_data = research_data + new_results
    
    # Since we did everything in one go, clear current_step to avoid confusion or set to last
    return {
        "research_data": updated_research_data,
        "current_step": "all_completed" 
    }
