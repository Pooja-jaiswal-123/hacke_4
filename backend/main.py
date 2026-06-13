from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import QueryRequest, QueryResponse
from llm import ask_llm
from db import run_query
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="QueryGPT — NikahForever",
    description="Ask your database anything in plain English",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # tighten in production
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/query", response_model=QueryResponse)
def query(req: QueryRequest):
    question = req.question.strip()
    if not question:
        raise HTTPException(status_code=400, detail="Question cannot be empty.")

    logger.info(f"Question: {question}")

    # Step 1: Ask LLM to generate SQL
    try:
        llm_result = ask_llm(question, req.history)
    except Exception as e:
        logger.error(f"LLM error: {e}")
        return QueryResponse(type="error", error=f"LLM error: {str(e)}")

    response_type = llm_result.get("type", "clarification")
    sql = llm_result.get("sql")
    answer = llm_result.get("answer", "")
    chart_type = llm_result.get("chart_type")

    # Step 2: Clarification — no SQL to run
    if response_type == "clarification" or not sql:
        return QueryResponse(type="clarification", answer=answer, sql=None)

    # Step 3: Execute SQL
    try:
        columns, rows = run_query(sql)
    except ValueError as e:
        logger.warning(f"Query blocked or failed: {e}")
        return QueryResponse(type="error", sql=sql, error=str(e))

    # Step 4: Determine final type
    if len(columns) == 1 and len(rows) == 1:
        response_type = "scalar"
    elif chart_type and len(columns) == 2:
        response_type = "chart"
    else:
        response_type = "table"

    logger.info(f"Returning {response_type} with {len(rows)} rows")

    return QueryResponse(
        type=response_type,
        answer=answer,
        sql=sql,
        columns=columns,
        rows=rows,
        chart_type=chart_type,
    )
