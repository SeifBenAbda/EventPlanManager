# Use an official Node.js image as the base
FROM node:18-alpine

# Set the working directory
WORKDIR /app

# Copy pnpm-lock.yaml and package.json
COPY pnpm-lock.yaml package.json ./

# Install pnpm globally
RUN npm install -g pnpm

# Install dependencies with pnpm
RUN pnpm install --frozen-lockfile

# Copy the rest of the application
COPY . .

# Pass environment variable at build time
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}

# Build the application
RUN pnpm build

# Serve the app using a lightweight HTTP server
RUN pnpm add serve

# Expose the desired port
EXPOSE 3000

# Serve the app
CMD ["pnpm", "serve", "-s", "dist", "-l", "3000"]
