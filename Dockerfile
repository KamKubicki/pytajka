# syntax=docker/dockerfile:1

# Builds the whole Pytajka game (backend + both frontends) into a single image that
# serves everything from one HTTP port, so it can sit behind a reverse proxy / tunnel
# on one public hostname. Local `npm run dev` (3 separate dev servers) is unaffected.

# ---- Stage 1: build frontend-tv (served at "/") ----------------------------------
FROM node:20-alpine AS build-tv
WORKDIR /app/frontend-tv
COPY frontend-tv/package.json frontend-tv/package-lock.json ./
RUN npm ci
COPY frontend-tv/ ./
RUN npm run build

# ---- Stage 2: build frontend-mobile (served at "/m") ------------------------------
FROM node:20-alpine AS build-mobile
WORKDIR /app/frontend-mobile
COPY frontend-mobile/package.json frontend-mobile/package-lock.json ./
RUN npm ci
COPY frontend-mobile/ ./
# NODE_ENV=production makes vite.config.js use base: '/m/' for this build only;
# the dev server (npm run dev) is unaffected since it never sets NODE_ENV=production.
RUN NODE_ENV=production npm run build

# ---- Stage 3: backend runtime, serving both built frontends -----------------------
FROM node:20-alpine AS final
WORKDIR /app/backend

COPY backend/package.json backend/package-lock.json ./
RUN npm ci --omit=dev

COPY backend/ ./

# Question data lives at repo root and is read via `path.join(__dirname, '../questions')`
# from backend/game.js, so it must land one level above backend/ in the image.
COPY questions/ /app/questions/

# Built frontend assets, served by Express static middleware wired up in backend/server.js.
COPY --from=build-tv /app/frontend-tv/dist ./public-tv
COPY --from=build-mobile /app/frontend-mobile/dist ./public-mobile

ENV NODE_ENV=production
ENV PORT=3001
EXPOSE 3001

CMD ["node", "server.js"]
