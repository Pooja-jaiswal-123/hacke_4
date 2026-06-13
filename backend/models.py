from pydantic import BaseModel
from typing import Any, Optional, List, Dict


class QueryRequest(BaseModel):
    question: str
    history: List[Dict] = []

class QueryResponse(BaseModel):
    type: str
    answer: Optional[str] = None
    sql: Optional[str] = None
    columns: Optional[List[str]] = None
    rows: Optional[List[List[Any]]] = None
    chart_type: Optional[str] = None
    error: Optional[str] = None