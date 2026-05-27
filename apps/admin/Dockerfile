FROM node:22-alpine AS build

ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL

WORKDIR /app
COPY package*.json ./
COPY apps/admin/package*.json apps/admin/
RUN npm install --workspace apps/admin

COPY apps/admin apps/admin
WORKDIR /app/apps/admin
RUN npm run build

FROM nginx:1.27-alpine
COPY infra/nginx/spa.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/admin/dist /usr/share/nginx/html
EXPOSE 80
