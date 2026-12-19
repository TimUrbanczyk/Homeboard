FROM node:22-alpine AS frontend
WORKDIR /app

COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build


FROM maven:3.9-eclipse-temurin-21 AS backend
WORKDIR /app

COPY backend/ ./
COPY --from=frontend /app/dist ./src/main/resources/static

RUN mvn -B clean package -DskipTests
RUN cp target/*.jar /app/app.jar


FROM eclipse-temurin:21-jre-alpine AS runtime

RUN addgroup -g 1000 -S app \
 && adduser -u 1000 -S app -G app \
 && mkdir -p /data \
 && chown -R app:app /data

WORKDIR /app
COPY --from=backend --chown=app:app /app/app.jar ./app.jar

USER app
ENV HOMEBOARD_DATA_DIR=/data
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=70"
VOLUME ["/data"]
EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
