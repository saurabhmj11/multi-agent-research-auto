from langgraph.graph import StateGraph, END
from agents.state import AgentState
from agents.planner import planner_agent
from agents.researcher import researcher_agent
from agents.verifier import verifier_agent
from agents.writer import writer_agent

# Define the graph
submit_graph = StateGraph(AgentState)

# Nodes
submit_graph.add_node("planner", planner_agent)
submit_graph.add_node("researcher", researcher_agent)
submit_graph.add_node("verifier", verifier_agent)
submit_graph.add_node("writer", writer_agent)

# Edges
submit_graph.set_entry_point("planner")

# From Planner to Researcher
submit_graph.add_edge("planner", "researcher")

# From Researcher to Verifier (No more looping, parallel ver does it all)
submit_graph.add_edge("researcher", "verifier")

# From Verifier to Writer
submit_graph.add_edge("verifier", "writer")

# From Writer to End
submit_graph.add_edge("writer", END)

# Compile
app = submit_graph.compile()
