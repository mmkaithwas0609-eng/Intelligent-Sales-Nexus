from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from db.store import Base, engine
from db import tables  # noqa: F401

# Model imports
from models.prospect import Prospect, ProspectCreate
from models.deal import Deal, DealStage
from models.memory import Memory, MemoryCreate, MemoryType
from models.message import Message, MessageRole
from models.routing_log import RoutingLog, ComplexityLevel

# Router imports
from routers.prospects import router as prospects_router
from routers.routing_logs import router as routing_logs_router
from routers.chat import router as chat_router
from routers.memories import router as memories_router

app = FastAPI(title="Hindsight AI Sales Agent")
app.include_router(prospects_router)
app.include_router(memories_router)
app.include_router(routing_logs_router)
app.include_router(chat_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    Base.metadata.create_all(bind=engine)


@app.get("/")
async def root():
    return {"status": "ok", "service": "Hindsight AI Sales Agent", "version": "1.0.0"}


@app.get("/health")
async def health():
    return {"healthy": True, "database": "connected"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)