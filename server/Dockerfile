FROM node:22-alpine
WORKDIR /app
COPY app.js index.js ./
ENV NODE_ENV=production DB_PATH=/data/civilone.db PORT=8787
RUN mkdir -p /data
VOLUME ["/data"]
EXPOSE 8787
CMD ["node", "index.js"]
