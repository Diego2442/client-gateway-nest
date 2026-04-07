FROM node:21-alpine3.19

WORKDIR /usr/src/app

COPY package*.json ./
COPY pnpm-lock.yaml ./

# Activar corepack (habilita pnpm)
RUN corepack enable

# Instalar dependencias
RUN pnpm install

COPY . .

EXPOSE 3000
