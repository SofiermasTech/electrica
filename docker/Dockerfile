ARG CACHE \
    CACHE_FULL

FROM ${CACHE_FULL}/node:22.11.0-alpine AS build

ARG VITE_BASE_URL \
    VITE_MAP_KEY

USER node

WORKDIR /build

COPY --chown=node:node . .

ENV VITE_BASE_URL=${VITE_BASE_URL}
ENV VITE_MAP_KEY=${VITE_MAP_KEY}

RUN npm install --cache .npm --progress=false \
    && npm run build

CMD ["npm", "start"]

FROM ${CACHE}/nginxinc/nginx-unprivileged:1.25-alpine3.18

ARG VITE_MAP_KEY
ENV VITE_MAP_KEY=${VITE_MAP_KEY}

WORKDIR /app

COPY docker/nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY docker/nginx/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /build/dist .
