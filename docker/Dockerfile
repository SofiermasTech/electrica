ARG CACHE \
    CACHE_FULL

FROM ${CACHE_FULL}/node:22.11.0-alpine AS build

ARG VITE_BASE_URL

USER node

WORKDIR /build

COPY --chown=node:node . .

ENV VITE_BASE_URL=${VITE_BASE_URL}

RUN npm install --cache .npm --progress=false \
    && npm run build

CMD ["npm", "run", "preview"]
