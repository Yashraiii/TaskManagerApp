FROM node:22-alpine
WORKDIR /server

COPY package*.json ./

RUN npm ci

COPY tsconfig.json ./
COPY prisma ./prisma
COPY prisma.config.ts ./
RUN npx prisma generate



COPY src ./src
RUN npx tsc

EXPOSE 8000
CMD ["node", "dist/index.js"]

