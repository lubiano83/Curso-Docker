# esto lo utilizamos para generar una imagen
# imagen 1: copia todo y ejecuta test, lint, build, etc
FROM node:24 AS builder
WORKDIR /usr/app
RUN corepack enable
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm test
RUN pnpm lint
RUN pnpm build

# imagen 2: solo copia las dependencias productivas
FROM node:24 AS builder-prod
WORKDIR /usr/app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --prod --frozen-lockfile

# imagen 3: es lo que sale finalmente pero optimizada
FROM node:24-alpine AS runner
WORKDIR /usr/app
COPY --from=builder /usr/app/dist ./dist
COPY --from=builder /usr/app/package.json .
COPY --from=builder-prod /usr/app/node_modules ./node_modules

USER node

CMD ["node", "dist/main.js"]