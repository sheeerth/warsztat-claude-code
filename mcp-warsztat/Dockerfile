FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server.js tablica.html ./
USER node
EXPOSE 3333
HEALTHCHECK --interval=10s --timeout=3s CMD wget -qO- http://127.0.0.1:3333/health || exit 1
CMD ["node", "server.js"]
