# Production Dockerfile for NirmaanX ITS Emergency Platform
FROM node:20-alpine AS build

WORKDIR /app

# Copy package descriptors
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build Vite frontend assets
RUN npm run build

# Production runtime stage
FROM node:20-alpine AS runner

WORKDIR /app

# Copy production node_modules and built assets
COPY package*.json ./
RUN npm ci --only=production

COPY server ./server
COPY --from=build /app/dist ./dist

EXPOSE 5000

ENV NODE_ENV=production
ENV PORT=5000

CMD ["node", "server/index.js"]
