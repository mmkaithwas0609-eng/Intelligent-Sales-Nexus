from sqlalchemy import Column, String, Integer, Float, DateTime, Text, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from .store import Base, engine  # Changed to relative import

# ProspectTable
class ProspectTable(Base):
    __tablename__ = 'prospects'
    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    title = Column(String)
    company = Column(String, nullable=False)
    email = Column(String)
    avatar_url = Column(String)
    opportunity_score = Column(Integer, default=50)
    deal_value = Column(Float)
    confidence = Column(String, default='MEDIUM')
    decision_maker = Column(Boolean, default=False)
    created_at = Column(DateTime)
    updated_at = Column(DateTime)

# MessageTable
class MessageTable(Base):
    __tablename__ = 'messages'
    id = Column(String, primary_key=True)
    prospect_id = Column(String, ForeignKey('prospects.id'))
    role = Column(String)
    content = Column(Text, nullable=False)
    model_used = Column(String)
    cost = Column(Float)
    latency_ms = Column(Integer)
    created_at = Column(DateTime)

# MemoryTable
class MemoryTable(Base):
    __tablename__ = 'memories'
    id = Column(String, primary_key=True)
    prospect_id = Column(String, ForeignKey('prospects.id'))
    type = Column(String, nullable=False)
    title = Column(String, nullable=False)
    content = Column(Text, nullable=False)
    importance = Column(Integer, default=5)
    created_at = Column(DateTime)

# RoutingLogTable
class RoutingLogTable(Base):
    __tablename__ = 'routing_logs'
    id = Column(String, primary_key=True)
    prospect_id = Column(String)
    complexity = Column(String)
    model_chosen = Column(String, nullable=False)
    latency_ms = Column(Integer)
    cost = Column(Float)
    rationale = Column(Text)
    created_at = Column(DateTime)

if __name__ == "__main__":
    from .store import engine  # Use relative import here too
    Base.metadata.create_all(bind=engine)
    print("All tables created successfully")