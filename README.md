
# Thermal Inspector — Backend

Node/Express API that your frontend calls. Replace the mock logic with MATLAB/Python.

## Run locally
```bash
npm i
npm start     # listens on :3001 by default
```

## Endpoints
- `POST /api/analyze/image` (form-data, key: `file`) → returns { maxTempC, avgTempC, hotspots[], message }
- `POST /api/analyze/batch` (form-data, key: `file` multiple) → returns { items[] }

## Deploy to Render
- Web Service
- Start command: `node server.js`
