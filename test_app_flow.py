import requests
import time
import json

BASE_URL = "http://127.0.0.1:8000"

def test_research_flow():
    print("1. Submitting research query...")
    payload = {"query": "What are the latest advancements in solid state batteries?"}
    try:
        response = requests.post(f"{BASE_URL}/research", json=payload)
        response.raise_for_status()
        data = response.json()
        job_id = data["job_id"]
        print(f"   Job submitted successfully. Job ID: {job_id}")
    except Exception as e:
        print(f"   FAILED to submit job: {e}")
        return

    print("2. Polling for results...")
    status = "pending"
    max_retries = 60 # wait up to 2 minutes
    retries = 0
    
    while status == "pending" or status == "running":
        if retries >= max_retries:
            print("   Timeout waiting for job completion.")
            return
            
        time.sleep(2)
        try:
            res = requests.get(f"{BASE_URL}/status/{job_id}")
            res.raise_for_status()
            state = res.json()
            status = state["status"]
            print(f"   Status: {status}")
            
            if status == "failed":
                print(f"   Job FAILED. Error: {state.get('error')}")
                return
            elif status == "completed":
                print("   Job COMPLETED.")
                print("-" * 30)
                print("FINAL REPORT SNIPPET:")
                report = state.get("result", "")
                print(report[:500] + "..." if len(report) > 500 else report)
                print("-" * 30)
                return
        except Exception as e:
            print(f"   Error checking status: {e}")
            return
        
        retries += 1

if __name__ == "__main__":
    test_research_flow()
