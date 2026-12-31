FROM node:24-alpine AS base
WORKDIR /app
COPY package.json package-lock.json prisma.config.ts ./
COPY prisma ./prisma

FROM base AS build
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

FROM base AS production
ENV NODE_ENV=production
RUN npm ci --omit=dev && npm cache clean --force
COPY schema.graphql ./
COPY --from=build /app/dist ./dist
RUN mkdir data && chown node:node data
USER node
EXPOSE 4000
CMD ["sh", "-c", "npm run db:migrate && exec node dist/server.js"]
