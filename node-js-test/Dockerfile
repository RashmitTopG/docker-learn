FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

# Force install dev dependencies
RUN npm install --include=dev

COPY . .

RUN npm run build

EXPOSE 3011

CMD ["node", "dist/index.js"]