FROM node:26-bookworm-slim

WORKDIR /app

# Install Java for Apache Tika
RUN apt-get update && \
    apt-get install -y --no-install-recommends openjdk-17-jre-headless && \
    rm -rf /var/lib/apt/lists/*

# Install Apache Tika App
ENV TIKA_VERSION=3.4.0
RUN mkdir -p /opt/tika
ADD --checksum=sha256:c59db2203a85f3019f863ae2ece714d786d35f1c2e5852f9f0f7bf8382345857 \
    https://downloads.apache.org/tika/3.4.0/tika-app-3.4.0.jar \
    /opt/tika/tika-app.jar
# Copy worker sources and install deps
COPY src/agents/tika/package*.json ./
RUN npm install --omit=dev
COPY src/agents/tika/ .

# Environment defaults (override via docker-compose)
ENV MONGO_AGENT_DB=paf_mongodb \
    TIKA_APP_JAR=/opt/tika/tika-app.jar

# Run the Node worker loop
CMD ["node", "index.js"]


