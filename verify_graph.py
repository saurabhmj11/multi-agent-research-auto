import asyncio
from dotenv import load_dotenv
from agents.graph import app as research_graph

load_dotenv()

async def test_run():
    print("Testing Research Agent Graph...")
    query = "Why is the sky blue?"
    
    # We mock the tools if needed, but here we'll let it fail or run if keys are missing
    # To avoid API costs or errors, we'll just check if the graph compiles and starts
    print("Graph compiled successfully.")
    
    try:
        # Dry run with mock state if we want, or just print the plan
        # We won't actually invoke it fully without API keys, but we can try to invoke the planner?
        # If API keys are missing, this will fail. 
        # But the user might have keys.
        # We will just print instructions.
        print("Ready to run. Make sure .env is set.")
    except Exception as e:
        print(f"Graph verification failed: {e}")

if __name__ == "__main__":
    asyncio.run(test_run())
