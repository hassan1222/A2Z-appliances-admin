# Use Node.js as base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy all other source code files
COPY . .

# Disable source maps and treat warnings as warnings, not errors
ENV GENERATE_SOURCEMAP=false
ENV CI=false

# Build the application
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"] 