import os

_SCHEMA_CACHE: str | None = None

SCHEMA_PATH = os.path.join(os.path.dirname(__file__), "schema.sql")


def get_schema() -> str:
    global _SCHEMA_CACHE
    if _SCHEMA_CACHE is None:
        with open(SCHEMA_PATH, "r") as f:
            _SCHEMA_CACHE = f.read().strip()
    return _SCHEMA_CACHE
