FROM node:24-alpine
WORKDIR /app

COPY package*.json prisma.config.ts ./
COPY prisma/schema.prisma ./prisma/
RUN npm ci --no-audit --no-fund

COPY tsconfig*.json nest-cli.json ./
COPY prisma/migrations ./prisma/migrations
COPY src ./src

CMD ["npm", "run", "start:dev"]
