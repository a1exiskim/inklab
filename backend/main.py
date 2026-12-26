from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="InkLab API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class DesignRequest(BaseModel):
    idea: str = Field(min_length=1, max_length=2000)


@app.get("/api/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/design-requests")
async def create_design_request(request: DesignRequest) -> dict[str, str]:
    return {
        "message": (
            "Your idea reached the InkLab API. Image generation will be connected in a later step."
        ),
        "idea": request.idea.strip(),
    }
