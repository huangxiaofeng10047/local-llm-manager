.PHONY: start stop dev build install clean status

# Ports
FRONTEND_PORT := 5173
BACKEND_PORT := 3001
DEV_PORTS := 5173 5174 5175 3001

# Start frontend + backend in background
start:
	@echo "Starting Local LLM Manager..."
	@make stop > /dev/null 2>&1 || true
	@npm run dev &
	@sleep 3
	@echo "Frontend: http://localhost:$(FRONTEND_PORT)"
	@echo "Backend:  http://localhost:$(BACKEND_PORT)"
	@echo "Run 'make stop' to stop."

# Stop all processes on dev ports
stop:
	@stopped=0; \
	for port in $(DEV_PORTS); do \
		pids=$$(lsof -ti :$$port 2>/dev/null); \
		if [ -n "$$pids" ]; then \
			echo $$pids | xargs kill -9 2>/dev/null; \
			echo "Killed processes on port $$port"; \
			stopped=1; \
		fi; \
	done; \
	if [ $$stopped -eq 0 ]; then \
		echo "Not running."; \
	fi

# Start in foreground (interactive)
dev:
	npm run dev

# Build production frontend
build:
	npm run build

# Install dependencies
install:
	npm install

# Check running status
status:
	@running=0; \
	for port in $(DEV_PORTS); do \
		pids=$$(lsof -ti :$$port 2>/dev/null); \
		if [ -n "$$pids" ]; then \
			echo "Port $$port: Running (PID: $$pids)"; \
			running=1; \
		fi; \
	done; \
	if [ $$running -eq 0 ]; then \
		echo "Not running."; \
	fi

# Clean build artifacts
clean:
	rm -rf dist node_modules/.vite
	@echo "Cleaned."
