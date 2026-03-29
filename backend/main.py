from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- CHAT ----------------
class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
def chat(req: ChatRequest):
    msg = req.message.lower()

    if "join" in msg:
        return {"reply": "INNER, LEFT, RIGHT, FULL joins explained simply..."}

    elif "hello" in msg or "hi" in msg:
        return {"reply": "Hey 👋 I’m your AI Money Mentor!"}

    return {"reply": f"AI says: {req.message}"}


# ---------------- FINANCIAL PLAN ----------------
class FinanceRequest(BaseModel):
    income: int
    goal: str
    months: int

@app.post("/financial-plan")
def financial_plan(req: FinanceRequest):
    savings = int(req.income * 0.3)
    invest = int(req.income * 0.2)

    plan = []
    for i in range(1, req.months + 1):
        tips = [
            f"Save ₹{savings}",
            f"Invest ₹{invest}",
            f"Reduce unnecessary expenses",
            f"Focus on goal: {req.goal}",
        ]
        plan.append(f"Month {i}: {random.choice(tips)}")

    return {"plan": plan}


# ---------------- EXPENSE TRACKING ----------------
expenses = []

class Expense(BaseModel):
    category: str
    amount: int

@app.post("/track-expense")
def track_expense(req: Expense):
    expenses.append(req.dict())
    return {"message": "Added"}


# ---------------- ANALYTICS ----------------
@app.get("/analytics")
def analytics():
    summary = {}

    for e in expenses:
        cat = e["category"]
        summary[cat] = summary.get(cat, 0) + e["amount"]

    data = [{"category": k, "amount": v} for k, v in summary.items()]
    return {"data": data}