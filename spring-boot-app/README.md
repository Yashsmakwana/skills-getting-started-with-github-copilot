# Spring Boot Application

A standard Spring Boot application with Maven build system.

## Project Structure

```
spring-boot-app/
├── src/
│   ├── main/
│   │   ├── java/com/example/
│   │   │   ├── Application.java        # Main entry point
│   │   │   ├── controller/             # REST controllers
│   │   │   ├── service/                # Business logic
│   │   │   ├── repository/             # Data access layer
│   │   │   └── model/                  # Entity/POJO classes
│   │   └── resources/
│   │       ├── application.properties  # Application configuration
│   │       └── templates/              # HTML templates
│   └── test/
│       └── java/com/example/           # Unit tests
├── pom.xml                             # Maven configuration
└── README.md                           # This file
```

## Prerequisites

- Java 17 or later
- Maven 3.6+

## Getting Started

### Build the application

```bash
mvn clean package
```

### Run the application

```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

### Access H2 Console

The H2 database console is available at: `http://localhost:8080/api/h2-console`

Database URL: `jdbc:h2:mem:testdb`
Username: `sa`
Password: (leave empty)

## Key Directories

- **controller/** - REST API endpoints
- **service/** - Business logic and services
- **repository/** - Data access objects (DAOs)
- **model/** - Entity classes and POJOs

## Running Tests

```bash
mvn test
```

## Dependencies

- Spring Boot Web (REST APIs)
- Spring Data JPA (Database access)
- H2 Database (In-memory database for development)
- Lombok (Reduce boilerplate code)
- JUnit 5 (Testing framework)
