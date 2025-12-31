from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Dict
import uuid
import json
from dotenv import load_dotenv
import asyncio

# Import the compiled graph
from agents.graph import app as research_graph

load_dotenv()

app = FastAPI(title="Autonomous Research Agent API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory store for outdated poll-based results (kept for backward compatibility if needed, though we are moving to stream)
job_store: Dict[str, Dict] = {}

class ResearchQuery(BaseModel):
    query: str

@app.post("/research")
async def submit_research(query: ResearchQuery):
    async def event_generator():
        initial_state = {"query": query.query}
        yield f"data: {json.dumps({'type': 'log', 'content': 'Starting research process...'})}\n\n"
        
        try:
            # Stream events from the graph
            async for event in research_graph.astream_events(initial_state, version="v1"):
                kind = event["event"]
                name = event.get("name", "")
                
                # Check for major node entries
                if kind == "on_chain_start":
                    if name in ["planner", "researcher", "verifier", "writer"]:
                        yield f"data: {json.dumps({'type': 'status', 'content': f'Entering {name} phase...'})}\n\n"
                
                # If we want to capture specific logs or outputs, we can check for 'on_chain_end' of specific nodes
                if kind == "on_chain_end":
                    if name == "planner":
                        yield f"data: {json.dumps({'type': 'log', 'content': 'Plan created.'})}\n\n"
                        # Extract plan from output
                        output = event.get("data", {}).get("output")
                        if output and "plan" in output:
                             yield f"data: {json.dumps({'type': 'plan', 'content': output['plan']})}\n\n"
                    elif name == "researcher":
                        yield f"data: {json.dumps({'type': 'log', 'content': 'Research gathered.'})}\n\n"

                # Capture final output
                if kind == "on_chain_end" and name == "LangGraph":
                    output = event.get("data", {}).get("output")
                    if output and "final_report" in output:
                        report = output["final_report"]
                        yield f"data: {json.dumps({'type': 'result', 'content': report})}\n\n"
        
        except Exception as e:
            yield f"data: {json.dumps({'type': 'error', 'content': str(e)})}\n\n"
            
        yield "data: [DONE]\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")

@app.get("/")
async def root():
    return {"message": "Autonomous Research Agent API is running (Streaming Enabled)"}
