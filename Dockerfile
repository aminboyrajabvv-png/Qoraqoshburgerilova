# QORAQOSH BURGER serveri (Node 24 + node:sqlite, qo'shimcha paketlarsiz)
FROM node:24-alpine
WORKDIR /app
COPY server ./server
COPY www ./www
ENV NODE_ENV=production PORT=3000 DATA_DIR=/data TRUST_PROXY=1
VOLUME ["/data"]
EXPOSE 3000
USER node
CMD ["node", "server/server.js"]
