# 1단계: jar 빌드
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app
COPY gradlew settings.gradle build.gradle ./
COPY gradle ./gradle
RUN ./gradlew dependencies --no-daemon > /dev/null
COPY src ./src
# 테스트는 로컬에서 돌리고, 이미지 빌드에서는 jar만 만듭니다
RUN ./gradlew bootJar -x test --no-daemon
# Spring Boot 3는 -plain.jar도 같이 만들어서, 실행용 jar만 골라 이름을 고정합니다
RUN cp "$(ls build/libs/*.jar | grep -v plain)" app.jar

# 2단계: 실행 이미지
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/app.jar app.jar
EXPOSE 8080
# exec 형식이라 java가 PID 1이 되고, docker stop의 SIGTERM을 직접 받아 graceful shutdown이 동작해요
ENTRYPOINT ["java", "-jar", "app.jar"]