# Imagen del frontend de IncidentFlow. Multietapa:
#   dependencias -> npm ci con el package-lock (instalación reproducible)
#   dev          -> servidor Vite con recarga (código montado como volumen)
#   test         -> ESLint y Vitest con cobertura
#   build        -> compila la aplicación (archivos estáticos en dist/)
#   prod         -> Nginx sirve dist/ y reenvía /api y /health al backend
FROM node:24-alpine AS dependencias
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund


FROM dependencias AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]


FROM dependencias AS test
COPY . .
CMD ["sh", "-c", "npm run lint && npm run test:cobertura"]


FROM dependencias AS build
COPY . .
RUN npm run build


FROM nginx:1.30-alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=10s --timeout=5s --start-period=10s --retries=5 \
    CMD wget -q --spider http://127.0.0.1/ || exit 1
