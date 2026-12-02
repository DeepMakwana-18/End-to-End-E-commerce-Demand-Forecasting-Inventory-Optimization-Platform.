# Vercel + Render deployment

This repository supports two deployment shapes:

| Shape | What runs | Suitable for |
| --- | --- | --- |
| Vercel + Render Free | Vercel frontend; Render API, Postgres and Redis | Read-only portfolio demo |
| Full Render | API, Postgres, Redis, Celery worker and Celery Beat | Complete asynchronous ML workflow |

## Important limitation

Render Free does **not** provide a background-worker plan or persistent disks. Do not present CSV upload, model retraining, scheduled alerts, or model persistence as available on that deployment. The API can still serve seeded/demo data.

For the complete system, the API and Celery worker must share durable model and uploaded-dataset storage. Render disks attach to one service only, so use object storage (S3-compatible) before enabling uploads and retraining in a multi-service Render deployment.

## 1. Deploy the API on Render

Create a Render **Web Service** from this repository:

- Runtime: `Docker`
- Dockerfile path: `docker/backend.Dockerfile`
- Docker build context: `.`
- Start command: `gunicorn app.main:app --workers 1 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:$PORT`
- Health check path: `/api/health`

Create Render Postgres and Render Key Value (Redis), then configure the API with:

```text
APP_ENV=production
APP_DEBUG=False
DATABASE_URL=<Render Postgres internal connection string, with postgresql+asyncpg://>
REDIS_URL=<Render Key Value internal connection string>
JWT_SECRET_KEY=<new long random secret>
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=60
JWT_REFRESH_TOKEN_EXPIRE_DAYS=7
CORS_ORIGINS=https://<your-vercel-project>.vercel.app
LOG_JSON=True
LOG_LEVEL=INFO
```

Do not expose Flower publicly. For the full deployment, add separate Render Background Worker services with the commands below only after configuring shared object storage:

```text
celery -A app.celery_app worker --loglevel=info --concurrency=2
celery -A app.celery_app beat --loglevel=info
```

## 2. Deploy the frontend on Vercel

Import the same Git repository in Vercel and set **Root Directory** to `frontend`.
The committed `frontend/vercel.json` supplies the Vite build configuration and SPA deep-link rewrite.

Set these production environment variables before deploying:

```text
VITE_API_URL=https://<your-render-service>.onrender.com/api/v1
VITE_WS_URL=wss://<your-render-service>.onrender.com/ws
```

After Vercel creates its domain, replace `CORS_ORIGINS` on Render with that exact HTTPS origin and redeploy the API.

## 3. Verify

1. Open `https://<render-service>.onrender.com/api/health` and confirm a healthy response.
2. Open the Vercel URL, log in, and check dashboard API calls in the browser network panel.
3. Confirm a direct navigation to `/dashboard` still loads the React app.
4. In the full deployment, confirm the WebSocket connects after login and a Celery job finishes.

## Security checklist

- Use a unique production `JWT_SECRET_KEY`.
- Replace the repository demo accounts or remove them before sharing the deployment.
- Keep the database and Redis private; only the API is public.
- Add the final custom Vercel domain to `CORS_ORIGINS` when one is configured.
