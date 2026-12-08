FROM node:22-bookworm-slim AS build
WORKDIR /repo
RUN corepack enable
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @can-nguoi/api db:generate
RUN pnpm --filter @can-nguoi/shared build && pnpm --filter @can-nguoi/api build

# Giữ nguyên cây workspace để liên kết pnpm và Prisma client còn hiệu lực; tối ưu kích thước ở Giai đoạn 6.1.
FROM node:22-bookworm-slim
WORKDIR /repo/apps/api
ENV NODE_ENV=production
COPY --from=build /repo /repo
EXPOSE 3333
CMD ["node", "dist/main.js"]
