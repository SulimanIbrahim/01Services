FROM node:18-alpine

WORKDIR /frontend

# COPY . /app
COPY package.json ./

COPY package-lock.json ./

RUN npm install

CMD ["npm", "start"]
