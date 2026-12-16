FROM node:24-bookworm-slim
WORKDIR /app
COPY --chown=node:node package.json package-lock.json build.mjs ./
COPY --chown=node:node index.html LICENSE dashboard.js dashboard.css store.js timer.html budget.js ./
COPY --chown=node:node api/ api/
COPY --chown=node:node server/ server/
RUN npm ci --omit=dev && npm run build
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
USER node
EXPOSE 3000
CMD ["node", "server/local.mjs"]
