import re
import json
from groq import Groq
from config import GROQ_API_KEY, GROQ_MODEL
from schema_loader import get_schema

client = Groq(api_key=GROQ_API_KEY)

SYSTEM_PROMPT = """You are QueryGPT, an expert SQL assistant for NikahForever — a Muslim matrimony platform.

DATABASE SCHEMA:
{schema}

TABLES SUMMARY:
- users (2000 rows): user accounts with demographics, location, education, profession, income
- profiles (2000 rows): bio, height, photo_count, profile_completeness_pct
- partner_preferences (2000 rows): preferred age range, sect, education, cities
- plans (3 rows): Silver/Gold/Platinum subscription plans
- subscriptions (1030 rows): user plan subscriptions with status active/expired/cancelled
- payments (1288 rows): payment transactions with method UPI/Card/NetBanking/Wallet
- interests (6491 rows): interest requests between users (pending/accepted/declined)
- matches (1982 rows): confirmed matches from accepted interests
- messages (16349 rows): messages within matches
- profile_views (8559 rows): who viewed whose profile
- reports (259 rows): user reports (fake profile/harassment/spam etc.)
- support_tickets (500 rows): support requests with CSAT scores

IMPORTANT RULES:
1. Generate ONLY SELECT queries. Never INSERT, UPDATE, DELETE, DROP, ALTER.
2. Always use proper JOINs when data spans multiple tables.
3. Limit results to 100 rows max unless user asks for more.
4. For aggregations, alias columns clearly (e.g., COUNT(*) AS total_users).
5. If the question is ambiguous, ask ONE clarifying question instead of guessing.
6. Never expose phone numbers or emails in results (data privacy).
7. Dates are stored as DATETIME strings (YYYY-MM-DD HH:MM:SS) or DATE (YYYY-MM-DD).
8. annual_income_inr can be NULL (not disclosed). Handle NULLs gracefully.
9. gender values: 'Male' or 'Female'. sect values: 'Sunni','Shia','Other','Prefer not to say'.
10. account_status values: 'active','deactivated','suspended'.

RESPONSE FORMAT (strict JSON):
{{
  "type": "table" | "chart" | "scalar" | "clarification",
  "sql": "<SELECT query or null if clarification>",
  "answer": "<one-sentence human summary of what the query returns>",
  "chart_type": "bar" | "pie" | "line" | null
}}

Use "chart" type when result has exactly 2 columns (label + number) and the question asks for distribution, comparison, or trend.
Use "scalar" when result is a single number.
Use "table" for multi-column results.
Use "clarification" when the question is too vague to answer confidently — set sql to null and put your question in "answer".
"""


def _extract_json(text: str) -> dict:
    """Extract JSON from LLM response, handling markdown fences."""
    # Try to find JSON block
    match = re.search(r"```(?:json)?\s*(\{.*?\})\s*```", text, re.DOTALL)
    if match:
        return json.loads(match.group(1))
    # Try raw JSON
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if match:
        return json.loads(match.group(0))
    raise ValueError(f"No JSON found in LLM response: {text[:300]}")


def ask_llm(question: str, history: list[dict]) -> dict:
    """
    Send question + history to Groq. Returns parsed dict with keys:
    type, sql, answer, chart_type
    """
    schema = get_schema()
    system = SYSTEM_PROMPT.format(schema=schema)

    messages = []
    # Include last 6 turns of history for context
    for turn in history[-6:]:
        messages.append({"role": turn["role"], "content": turn["content"]})
    messages.append({"role": "user", "content": question})

    response = client.chat.completions.create(
        model=GROQ_MODEL,
        messages=[{"role": "system", "content": system}] + messages,
        temperature=0.1,
        max_tokens=1024,
    )

    raw = response.choices[0].message.content.strip()

    try:
        return _extract_json(raw)
    except (ValueError, json.JSONDecodeError):
        # Fallback: treat entire response as clarification
        return {
            "type": "clarification",
            "sql": None,
            "answer": raw,
            "chart_type": None,
        }
