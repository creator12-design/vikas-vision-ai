FROM node:22-slim AS ui
WORKDIR /studio
COPY package*.json tsconfig.json ./
RUN npm ci
COPY frontend frontend
RUN npm run build
FROM python:3.12-slim
WORKDIR /studio
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg fonts-noto-core libgomp1 && rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
COPY ai_engine/requirements.txt ai_engine/requirements.txt
ARG AI=0
RUN pip install --no-cache-dir -r requirements.txt && if [ "$AI" = 1 ]; then pip install --no-cache-dir -r ai_engine/requirements.txt; fi
COPY . .
COPY --from=ui /studio/frontend/dist frontend/dist
RUN useradd --create-home vision && mkdir outputs models && chown vision outputs models
USER vision
EXPOSE 8000
CMD ["python","-m","uvicorn","backend.main:app","--host","0.0.0.0","--port","8000"]
