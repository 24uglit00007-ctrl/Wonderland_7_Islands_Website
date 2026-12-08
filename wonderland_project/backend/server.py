import json
import sqlite3
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Wonderland Sky Vault API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
DB_PATH = "wonderland.db"

def init_db():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("CREATE TABLE IF NOT EXISTS users (email TEXT PRIMARY KEY, payload TEXT NOT NULL)")

init_db()

class UserPayload(BaseModel):
    name: str
    email: str
    passwordHash: str
    ageGroup: str = "children"
    avatar: str = "🧙‍♂️"
    accessory: str = "🧢"
    createdAt: str = ""
    completedLevels: dict = {}
    unlockedRewards: dict = {}
    passportStamps: dict = {}
    dailyMissionDate: str | None = None
    points: int = 0

class AuthRequest(BaseModel):
    email: str
    passwordHash: str

@app.post("/api/signup")
def signup(user: UserPayload):
    with sqlite3.connect(DB_PATH) as conn:
        if conn.execute("SELECT email FROM users WHERE email = ?", (user.email,)).fetchone():
            raise HTTPException(status_code=400, detail="Account already exists.")
        conn.execute("INSERT INTO users (email, payload) VALUES (?, ?)", (user.email, user.model_dump_json()))
    return user

@app.post("/api/login")
def login(req: AuthRequest):
    with sqlite3.connect(DB_PATH) as conn:
        row = conn.execute("SELECT payload FROM users WHERE email = ?", (req.email,)).fetchone()
        if not row:
            raise HTTPException(status_code=401, detail="Invalid credentials.")
        data = json.loads(row[0])
        if data.get("passwordHash") != req.passwordHash:
            raise HTTPException(status_code=401, detail="Invalid credentials.")
        return data

@app.post("/api/reset-password")
def reset_password(req: AuthRequest):
    with sqlite3.connect(DB_PATH) as conn:
        row = conn.execute("SELECT payload FROM users WHERE email = ?", (req.email,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="User not found.")
        data = json.loads(row[0])
        data["passwordHash"] = req.passwordHash
        conn.execute("UPDATE users SET payload = ? WHERE email = ?", (json.dumps(data), req.email))
    return {"status": "updated"}

@app.get("/api/user/{email}")
def get_user(email: str):
    with sqlite3.connect(DB_PATH) as conn:
        row = conn.execute("SELECT payload FROM users WHERE email = ?", (email,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Not found")
        return json.loads(row[0])

@app.put("/api/user/{email}")
def update_user(email: str, user: UserPayload):
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("INSERT OR REPLACE INTO users (email, payload) VALUES (?, ?)", (email, user.model_dump_json()))
    return user
