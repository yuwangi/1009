# Build Stage
FROM swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/library/node:20-alpine as build-stage

WORKDIR /app

COPY package*.json ./
RUN npm config set registry https://registry.npmmirror.com
# Use npm ci for faster, reliable builds
RUN npm ci

COPY . .

RUN npm run build

# Production Stage
FROM swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/library/nginx:alpine as production-stage

COPY --from=build-stage /app/dist /usr/share/nginx/html

# Custom Nginx config to handle React Router and API Proxy if needed via Nginx
# For simplicity, we can rely on default nginx but React Router with history mode needs catch-all.
# And we need to proxy /api to backend if we don't use absolute URLs in client.
# Let's generate a simple nginx.conf.

RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
    location /api { \
        proxy_pass http://backend:8000; \
        proxy_set_header Host $host; \
        proxy_set_header X-Real-IP $remote_addr; \
        proxy_read_timeout 300s; \
        proxy_connect_timeout 300s; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
