# Stage 1: Build the application
FROM node:18 AS builder

WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the source code
COPY . .

# Compile TypeScript to JavaScript
RUN npm run tsc -- --outDir dist

# Prune development dependencies
RUN npm prune --production

# Stage 2: Production image
FROM node:18-alpine

WORKDIR /usr/src/app

# Copy production dependencies and compiled code from the builder stage
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist

EXPOSE 3000

CMD [ "node", "dist/index.js" ]
