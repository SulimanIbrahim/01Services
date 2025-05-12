FROM node:18-alpine

WORKDIR /frontend

# COPY . /app
COPY package.json ./

# For initial build, copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# During development, the rest of the app will be mounted as a volume
# as configured in docker-compose.yml

CMD ["npm", "start"]
