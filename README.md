# InkLab

InkLab is a web app for exploring tattoo ideas and previews.

## Current starter

- `frontend/` is a React and TypeScript app built with Vite.
- `backend/` is a FastAPI app.
- The create page sends an idea to the API. Image generation is not connected yet.

## Run locally

Start the API in one terminal:

```sh
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Start the web app in another terminal:

```sh
cd frontend
npm install
npm run dev
```

The web app uses `http://localhost:8000` for the API by default. To change it, copy `frontend/.env.example` to `frontend/.env.local` and update `VITE_API_URL`.

Still in development.
