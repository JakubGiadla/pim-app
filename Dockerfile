FROM node:24-slim
WORKDIR /app
RUN npm install -g pnpm@12.4.1
COPY pnpm-lock.yaml package.json pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
RUN apt-get update && apt-get install -y openssl ca-certificates
COPY . .
RUN DATABASE_URL="postgresql://x:x@localhost:5432/x" pnpm exec prisma generate
RUN pnpm build
CMD ["pnpm", "start"]