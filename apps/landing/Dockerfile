FROM node:22-alpine AS build

ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL

WORKDIR /app
COPY package*.json ./
COPY apps/landing/package*.json apps/landing/
RUN npm install --workspace apps/landing

COPY apps/landing apps/landing
WORKDIR /app/apps/landing
RUN npm run build

FROM nginx:1.27-alpine
COPY infra/nginx/spa.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/landing/dist /usr/share/nginx/html
EXPOSE 80
