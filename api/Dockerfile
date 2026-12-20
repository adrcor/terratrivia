FROM oven/bun:1 AS install
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

FROM oven/bun:1
ENV NODE_ENV=production
WORKDIR /app
COPY --from=install /app/node_modules ./node_modules
COPY . .
USER bun
ENV PORT=8000
EXPOSE 8000

CMD ["sh", "-c", "bun db/lib/migrate.ts && exec bun cmd/api.ts"]
