FROM node:22-slim

WORKDIR /app

COPY backend/package*.json ./backend/
RUN npm install --prefix backend --omit=dev

COPY backend ./backend
COPY frontend ./frontend

# Seed the temporary demo data into the image. Render's filesystem is ephemeral.
RUN npm run seed --prefix backend

ENV NODE_ENV=production
EXPOSE 4000

CMD ["node", "backend/src/server.js"]