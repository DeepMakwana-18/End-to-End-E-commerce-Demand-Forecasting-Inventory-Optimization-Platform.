"""Pytest fixtures for backend integration and API tests."""

import os

import pytest_asyncio

# Provide safe fallback test env vars only when not already set by CI/.env
os.environ.setdefault("DATABASE_URL", "postgresql+asyncpg://postgres:postgres@localhost:5432/demandforecaster")
os.environ.setdefault("REDIS_URL", "redis://localhost:6379/0")
os.environ.setdefault("JWT_SECRET_KEY", "ci-test-secret-key-not-for-production")
os.environ.setdefault("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173")


@pytest_asyncio.fixture(scope="session", autouse=True)
async def _ensure_db_schema():
    """Create database tables once per test session when Postgres is available."""
    from app.database import engine, init_db

    await init_db()
    yield
    await engine.dispose()
