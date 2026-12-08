#!/usr/bin/env zsh

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

PID_FILE="$SCRIPT_DIR/.project-fisheye.pid"
LOG_FILE="$SCRIPT_DIR/.project-fisheye.log"

# Stop a previous instance without leaving duplicate Vite servers behind.
if [[ -f "$PID_FILE" ]]; then
  OLD_PID="$(cat "$PID_FILE" 2>/dev/null || true)"
  if [[ -n "$OLD_PID" ]] && kill -0 "$OLD_PID" 2>/dev/null; then
    kill "$OLD_PID" 2>/dev/null || true
  fi
  rm -f "$PID_FILE"
fi

npm run dev -- --host 0.0.0.0 > "$LOG_FILE" 2>&1 &
SERVER_PID=$!
echo "$SERVER_PID" > "$PID_FILE"

for _ in {1..30}; do
  if curl --silent --fail --max-time 1 http://127.0.0.1:5173/ >/dev/null 2>&1; then
    break
  fi
  if ! kill -0 "$SERVER_PID" 2>/dev/null; then
    echo "The game server failed to start. Check $LOG_FILE"
    exit 1
  fi
  sleep 0.2
done

LOCAL_IP="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo "<your-local-IP>")"

echo "Project FishEye is running."
echo "Local:    http://127.0.0.1:5173/"
echo "Network:  http://$LOCAL_IP:5173/"
echo "Log:      $LOG_FILE"
