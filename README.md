# Payment Gateway - Backend

Spring Boot backend for merchant payments, checkout, and webhooks.

## Prerequisites
- Java 17 or 21
- Git

Maven is included through Maven Wrapper, no separate install needed.

## Setup

1. Clone repo
```bash
git clone https://github.com/YOUR-USERNAME/Payment-Gateway-Backend.git
cd Payment-Gateway-Backend
```

2. Check configuration
```properties
# src/main/resources/application.properties
spring.application.name=payment-gateway
```
Database configuration will be added here when database is connected.
Use `application-example.properties` as template, do not commit real passwords.

3. Run backend

Windows:
```powershell
.\mvnw.cmd spring-boot:run
```

Mac/Linux:
```bash
./mvnw spring-boot:run
```

Backend runs at: http://localhost:8080

## Documentation
- [Database ERD](docs/database.md)
- [Architecture](docs/architecture.md)
- [Payment Flow](docs/payment-flow.md)
- [API](docs/api.md)
- [Testing](docs/testing.md)