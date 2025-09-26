# Use Node 22 Alpine as base image
FROM node:22-alpine

WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./

RUN npm ci

# Copy source code
COPY . .

RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "start:dev"]