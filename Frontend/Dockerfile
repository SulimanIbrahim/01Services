FROM node:18-alpine

WORKDIR /frontend

<<<<<<< HEAD
# COPY . /app
COPY package.json ./

COPY package-lock.json ./
=======
# For initial build, copy package.json and package-lock.json
COPY package*.json ./
>>>>>>> d6c0bce0b8e783eac687d43fc1d7a550dd15c5d5

# Install dependencies
RUN npm install

# During development, the rest of the app will be mounted as a volume
# as configured in docker-compose.yml

CMD ["npm", "start"]
