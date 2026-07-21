# ============================================
# 中恒蜂创官网 — 生产环境 Dockerfile
# 多阶段构建：依赖安装 → 构建 → 运行
# ============================================

# ─── Stage 1: 依赖安装 ───
FROM node:22-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --only=production --ignore-scripts && \
    cp -R node_modules /prod_node_modules && \
    npm ci --ignore-scripts

# ─── Stage 2: 构建 ───
FROM node:22-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

RUN npm run build

# ─── Stage 3: 运行 ───
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# 复制生产依赖
COPY --from=deps /prod_node_modules ./node_modules
# 复制构建产物
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/tsconfig.json ./tsconfig.json

# Payload 需要
COPY --from=builder /app/payload.config.ts ./payload.config.ts
COPY --from=builder /app/src ./src

# 创建媒体文件目录
RUN mkdir -p media && chown -R nextjs:nodejs media

USER nextjs

EXPOSE 3000

CMD ["npx", "next", "start"]
