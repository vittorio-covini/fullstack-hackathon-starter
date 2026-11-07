# Immagine di SVILUPPO per il frontend Next.js (hot reload via `docker compose up --watch`).
# Non adatta alla produzione: avvia `next dev`.
FROM node:22.17.0-bookworm-slim

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

# Dipendenze in un layer separato: si reinstallano solo se cambia il lockfile.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 3000

CMD ["npx", "next", "dev", "--hostname", "0.0.0.0", "--port", "3000"]
