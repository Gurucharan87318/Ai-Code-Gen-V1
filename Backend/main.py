from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from dotenv import load_dotenv
import os
import httpx
from diskcache import Cache

# Load environment variables
load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

cache = Cache(".cache")
STATE_KEY = "current_html"

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PromptInput(BaseModel):
    prompt: str

@app.post("/generate")
async def generate_code(request: PromptInput):
    user_prompt = request.prompt.strip()
    existing_html = cache.get(STATE_KEY, "")

    full_prompt = f"""You are a coding assistant.

Your task is to modify the following HTML page based on the user instruction.

Rules:
- DO NOT include any explanation.
- DO NOT use markdown.
- DO NOT write 'User:' or anything except HTML.
- Return only the updated full HTML code starting with <!DOCTYPE html>.

Current HTML:
{existing_html}

User instruction: {user_prompt}
"""

    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                "https://api.groq.com/openai/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {GROQ_API_KEY}",
                    "Content-Type": "application/json"
                },
                json={
                    "model": "openai/gpt-oss-20b",
                    "messages": [
                        {"role": "system", "content": "You are a helpful code assistant."},
                        {"role": "user", "content": full_prompt}
                    ],
                    "temperature": 0.5,
                    "max_tokens": 1500
                }
            )
            print("🧠 Groq raw response:", response.text)
            data = response.json()
            raw = data["choices"][0]["message"]["content"].strip()

            # Extract valid HTML
            start_index = raw.find("<!DOCTYPE html>")
            if start_index == -1:
                raise ValueError("Model did not return valid HTML.")
            cleaned_html = raw[start_index:]
            if not cleaned_html.endswith("</html>"):
                cleaned_html += "</html>"

            cache[STATE_KEY] = cleaned_html
            return JSONResponse(content={"code": cleaned_html})

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})

@app.post("/reset")
async def reset_code():
    cache[STATE_KEY] = ""
    return {"message": "Reset successful"}

print("🔑 GROQ_API_KEY:", GROQ_API_KEY)