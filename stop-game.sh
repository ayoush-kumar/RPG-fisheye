#!/usr/bin/env zsh

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PID_FILE="$SCRIPT_DIR/.project-fisheye.pid"

STOPPED=false

if [[ -f "$PID_FILE" ]]; then
  SERVER_PID="$(cat "$PID_FILE" 2>/dev/null || true)"

  if [[ -n "$SERVER_PID" ]] && kill -0 "$SERVER_PID" 2>/dev/null; then
    kill "$SERVER_PID" 2>/dev/null || true

    for _ in {1..25}; do
      kill -0 "$SERVER_PID" 2>/dev/null || break
      sleep 0.2
    done

    if kill -0 "$SERVER_PID" 2>/dev/null; then
      kill -9 "$SERVER_PID" 2>/dev/null || true
    fi

    STOPPED=true
  fi

  rm -f "$PID_FILE"
fi

# Clean up a Vite server on port 5173 if it was started without this script.
PIDS="$(lsof -tiTCP:5173 -sTCP:LISTEN 2>/dev/null || true)"
if [[ -n "$PIDS" ]]; then
  echo "$PIDS" | xargs kill 2>/dev/null || true
  STOPPED=true
fi

if [[ "$STOPPED" == true ]]; then
  echo "Project FishEye server stopped."
else
  echo "Project FishEye server is not running."
fi
