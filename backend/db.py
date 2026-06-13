import re
from sqlalchemy import create_engine, text
from config import DATABASE_URL

BLOCKED = re.compile(
    r"\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|TRUNCATE)\b",
    re.IGNORECASE,
)

MAX_ROWS = 500
engine = create_engine(DATABASE_URL)

def _check_readonly(sql):
    if BLOCKED.search(sql):
        raise ValueError("Write operations not allowed. Only SELECT permitted.")

def run_query(sql):
    _check_readonly(sql)
    try:
        with engine.connect() as conn:
            result = conn.execute(text(sql))
            columns = list(result.keys())
            rows = [list(r) for r in result.fetchmany(MAX_ROWS)]
            return columns, rows
    except Exception as e:
        raise ValueError(f"SQL error: {e}")