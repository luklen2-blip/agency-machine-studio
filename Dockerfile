FROM node:20-alpine
WORKDIR /app
COPY . .
RUN node tests/run_all.js
EXPOSE 10000
ENV PORT=10000
CMD ["node", "server.js"]
