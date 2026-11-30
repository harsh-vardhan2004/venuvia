FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json tsconfig.base.json ./
COPY packages/ ./packages/
COPY apps/web/package*.json ./apps/web/
COPY apps/api/package*.json ./apps/api/
COPY services/ ./services/

RUN npm install --no-audit

COPY apps/web ./apps/web

RUN npm run build:shared
RUN npm run build -w apps/web

FROM nginx:alpine AS runner

COPY --from=builder /app/apps/web/dist /usr/share/nginx/html
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 5173

CMD ["nginx", "-g", "daemon off;"]
