# Docker Setup for Frontend (Demo Mode)

Simple Docker configuration for running the frontend application in demonstration mode.

## Quick Start

```bash
# Build and run
docker-compose up -d

# Application will be available at http://localhost:5173
```

## Commands

```bash
# Run in background
docker-compose up -d

# Stop
docker-compose down

# Rebuild and run
docker-compose up -d --build

# View logs
docker-compose logs -f frontend

# Stop and remove containers
docker-compose down --volumes
```

## What's Included

- **Dockerfile**: Multi-stage build with Node.js 20 and Nginx
- **docker-compose.yml**: Simple configuration for demonstration
- **Nginx**: Web server for serving static files
- **Health Check**: Application health monitoring
- **Port Mapping**: 5173 (host) → 80 (container)

## Problem Solving

### Dependency Issues
If you encounter dependency installation problems:
- Uses `--legacy-peer-deps` and `--ignore-scripts` flags
- Installs necessary build tools (python3, make, g++)
- Bypasses native module issues

### "Buffer is not defined" Error
This error occurs in browser when code tries to use Node.js modules. Solution:
- Added Buffer polyfill in `main.tsx`
- Configured Vite for Node.js module support
- Buffer available globally via `window.Buffer`

## Requirements

- Docker
- Docker Compose
- Port 5173 available on host

## Structure

```
frontend/
├── Dockerfile              # Application build
├── docker-compose.yml      # Container startup
├── nginx.conf             # Nginx configuration
├── vite.config.ts         # Vite configuration with polyfills
└── README_Docker_Simple.md # This documentation
```

Application will be available at: **http://localhost:5173**

## Verification

```bash
# Check container status
docker-compose ps

# Check application availability
curl -I http://localhost:5173

# Check health check
curl http://localhost:5173/health
```

## Technical Details

- **Polyfills**: Buffer, global objects
- **Vite Configuration**: Aliases for Node.js modules
- **Build**: TypeScript + Vite + Nginx
- **Image Size**: Optimized with multi-stage build
