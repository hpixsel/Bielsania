# Strona budowana w kontenerze - wersja Node na serwerze nie ma znaczenia
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
# ci = dokładnie wersje z package-lock.json
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
