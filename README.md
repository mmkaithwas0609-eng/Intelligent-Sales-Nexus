# Intelligent Sales Nexus
### AI Sales Deal Intelligence Agent — Hindsight × CascadeFlow Hackathon

An AI agent that behaves like a senior sales rep — remembers every 
prospect interaction, learns from objections, tracks deals, and 
recommends next best actions.

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: FastAPI + SQLite + SQLAlchemy
- AI: Groq LLMs (llama-3.1-8b, llama-3.1-70b, qwen3-32b)
- Memory: Hindsight (Vectorize.io)
- Routing: CascadeFlow

## How to Run

### Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Add your GROQ_API_KEY to .env
uvicorn main:app --reload --port 8000
```

### Seed Demo Data
```bash
cd backend
python seed_demo.py
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000

## Demo
Select **Acme Corp · Sarah Chen** in Intelligence Chat and ask:
> "What is the current status of the AcmeCorp pilot? 
> Did Sarah mention anything about the Q4 budget or implementation timing?"

The agent recalls budget freeze, CTO approval requirement, 
implementation timing concern, and K8s buying signal — 
all from previous conversations, without being told anything.

## Hackathon
Built for Hindsight × CascadeFlow Hackathon
- Hindsight: persistent memory across sessions
- CascadeFlow: intelligent model routing with cost audit trail