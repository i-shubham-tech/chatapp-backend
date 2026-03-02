# --------build stage-------
FROM  node:22 as builder

WORKDIR /app 

COPY package*.json .

RUN npm install

COPY . .


# -------- Runtime stage ------------

FROM node:22-slim

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json .
COPY --from=builder /app/src ./src
COPY --from=builder /app/public ./public

EXPOSE 3001

CMD ["node","./src/index.js"]







