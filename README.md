# 🧠 Autonomous Research Agent

> A "Competition Killer" AI Researcher that generates premium, deep-dive reports with real-time neural visualization.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/backend-FastAPI%20%7C%20LangGraph-green)
![Frontend](https://img.shields.io/badge/frontend-React%20%7C%20Vite%20%7C%20Tailwind-purple)

## 🌟 Features

- **Autonomous Agent Swarm**:
    - **Planner**: Deconstructs complex queries into a strategic research plan.
    - **Researcher**: Executes parallel web searches using DuckDuckGo (No API Key required).
    - **Verifier**: Cross-checks facts and identifies gaps.
    - **Writer**: Compiles a "Competition Killer" markdown report.
- **Live Neural Link**: Real-time dashboard usage `Server-Sent Events (SSE)` to visualize the agent's thought process, plan execution, and researching status instantly.
- **Local Privacy**: Runs entirely locally using **Ollama** (Llama 3 + Nomic Embed Text).
- **High Performance**: Optimized with parallel threading and streaming responses.

## 🏗 Architecture

The system is built on a **LangGraph** state machine:

```mermaid
graph LR
    A[User Query] --> Planner
    Planner --> Researcher
    Researcher --> Verifier
    Verifier --> Writer
    Writer --> Final Report
```

## 🚀 Getting Started

### Prerequisites

1.  **Ollama**: Install [Ollama](https://ollama.com/) and pull the required models:
    ```bash
    ollama pull llama3
    ollama pull nomic-embed-text
    ```
2.  **Node.js** & **Python 3.10+**.

### 1. Backend Setup

```bash
# Clone the repository
git clone https://github.com/saurabhmj11/multi-agent-research-auto.git
cd multi-agent-research-auto

# Create & Activate Virtual Environment
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the API Server
uvicorn api.main:app --reload
```

The API will run at `http://localhost:8000`.

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start Development Server
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🛠 Tech Stack

-   **Backend**: FastAPI, LangGraph, LangChain, FAISS (Vector DB).
-   **Frontend**: React, TypeScript, TailwindCSS, Framer Motion, Lucide Icons.
-   **AI**: Ollama (Local LLMs).

## 📄 License

MIT
