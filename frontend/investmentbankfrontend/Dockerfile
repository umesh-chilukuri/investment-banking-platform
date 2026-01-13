# =========================
# Build stage
# =========================
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# =========================
# Run stage (Nginx)
# =========================
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html

# Nginx reverse proxy + React Router support
RUN echo 'server { \
    listen 90; \
    \
    location /api/ { \
    proxy_pass http://backend:9090/api/; \
    proxy_set_header Host $host; \
    proxy_set_header X-Real-IP $remote_addr; \
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; \
    proxy_set_header X-Forwarded-Proto $scheme; \
    } \
    \
    location / { \
    root /usr/share/nginx/html; \
    index index.html index.htm; \
    try_files $uri $uri/ /index.html; \
    } \
    }' > /etc/nginx/conf.d/default.conf

EXPOSE 90
CMD ["nginx", "-g", "daemon off;"]
