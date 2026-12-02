#!/bin/bash
set -euo pipefail

# Render's free web service has no separate worker process. Run one Celery
# consumer alongside the single web worker so queued uploads can complete.
# Docker Compose keeps its dedicated celery_worker service instead.
if [[ "${RENDER_SERVICE_TYPE:-}" == "web" && "$*" == *"gunicorn app.main:app"* ]]; then
  celery -A app.celery_app worker --pool=solo --concurrency=1 \
    --loglevel=info --without-gossip --without-mingle --without-heartbeat &
  worker_pid=$!

  "$@" &
  web_pid=$!

  stop_children() {
    kill "$web_pid" "$worker_pid" 2>/dev/null || true
    wait "$web_pid" "$worker_pid" 2>/dev/null || true
  }
  trap stop_children EXIT
  trap 'exit 143' TERM INT

  # Restart the container if either process exits, rather than silently
  # accepting uploads that no process will consume.
  status=0
  wait -n "$web_pid" "$worker_pid" || status=$?
  if [[ "$status" -eq 0 ]]; then
    exit 1
  fi
  exit "$status"
fi

exec "$@"
