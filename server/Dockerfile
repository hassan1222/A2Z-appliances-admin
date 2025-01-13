# Use Node.js as base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all other source code files
COPY . .

# Expose the server port (typically 5000)
EXPOSE 5000

# Start the server
CMD ["npm", "start"] 