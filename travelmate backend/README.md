# 🌍 TravelMate AI - Backend API Service

[![Java](https://img.shields.io/badge/Java-17-orange.svg)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.4-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Groq AI](https://img.shields.io/badge/AI-Groq%20Llama%203.3--70B-blueviolet.svg)](https://groq.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

An intelligent, AI-powered travel concierge and trip planning backend built with **Spring Boot 3.2.4**, **Groq Llama 3.3-70B AI Agent**, **Model Context Protocol (MCP)** integration, **Spring Security with JWT**, and **MySQL JPA/Hibernate**.

---

## 🚀 Architecture & Key Features

- **🤖 AI Travel Concierge ("Happy")**:
  - Powered by Groq's `llama-3.3-70b-versatile` model.
  - Generates comprehensive day-by-day itineraries, complete cost breakdowns (accommodation, transport, food, activities).
  - Native Tool Calling for live data lookup (Hotels, Flights, Trains, Buses).
- **🔌 Model Context Protocol (MCP) Bridge**:
  - Bridges Spring Boot backend to a Node.js MCP Server (`http://localhost:3005/mcp/execute`) to fetch live booking options and prices.
- **🔐 Authentication & Security**:
  - Spring Security with Stateless JWT Authentication.
  - Secure Password Hashing and custom JWT validation utilities (`JWTUtil`, `PasswordUtil`).
- **🧳 Trip & Booking Management**:
  - Full CRUD operations for user trip itineraries and booking reservations.
  - Support for multiple booking types (Hotel, Flight, Train, Bus).
- **📊 JPA / Database Infrastructure**:
  - Automated database schema migration using Hibernate `ddl-auto=update`.
  - Relational mapping between Users, Trips, Bookings, Destinations, and Hotels.

---

## 🛠️ Technology Stack

| Component | Technology / Library |
| :--- | :--- |
| **Language** | Java 17 |
| **Framework** | Spring Boot 3.2.4 |
| **AI LLM** | Groq API (`llama-3.3-70b-versatile`) / Spring AI |
| **Tool Execution** | Custom MCP (Model Context Protocol) RestTemplate Client |
| **Database** | MySQL 8.x + Spring Data JPA (Hibernate) |
| **Security** | Spring Security 6 + JJWT (`jjwt-api:0.11.5`) |
| **Build Tool** | Maven 3.x |
| **Utilities** | Lombok, Jackson ObjectMapper |

---

## 📁 Directory & Package Structure

```
travelmate/
├── pom.xml                                   # Maven Dependencies & Build Setup
├── src/
│   ├── main/
│   │   ├── java/com/example/travelmate/
│   │   │   ├── TravelmateApplication.java    # Spring Boot Main Class
│   │   │   ├── ai/                           # AI & MCP Integration
│   │   │   │   ├── TravelAIPlanner.java      # Groq AI Concierge Logic & Tool Handler
│   │   │   │   ├── MCPClient.java            # Node.js MCP Client Bridge
│   │   │   │   └── ToolRequestBuilder.java   # Tool Call Request Helpers
│   │   │   ├── config/                       # Security & CORS Configurations
│   │   │   │   ├── SecurityConfig.java
│   │   │   │   ├── JWTConfig.java
│   │   │   │   └── CorsConfig.java
│   │   │   ├── controller/                   # REST Controllers
│   │   │   │   ├── AIController.java         # AI Chat & Itinerary Endpoints
│   │   │   │   ├── AuthController.java       # Login & Registration
│   │   │   │   ├── TripController.java       # User Trips Management
│   │   │   │   ├── BookingController.java    # Booking Reservations
│   │   │   │   ├── DestinationController.java
│   │   │   │   └── HotelController.java
│   │   │   ├── dto/                          # Request Data Transfer Objects
│   │   │   ├── entity/                       # JPA Database Entities (User, Trip, Booking, etc.)
│   │   │   ├── repository/                   # Spring Data Repositories
│   │   │   ├── response/                     # Standardized Response Wrapper Objects
│   │   │   ├── service/ & serviceImpl/       # Business Logic Services
│   │   │   └── util/                         # JWT & Password Helpers, ApiResponse Wrapper
│   │   └── resources/
│   │       └── application.properties        # Application Configuration
```

---

## 🌐 API Endpoints Reference

### 🔐 Authentication (`/auth`)
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Register a new user account | Public |
| `POST` | `/auth/login` | Authenticate user & return JWT token | Public |

### 🤖 AI Agent Concierge (`/api/ai`)
| Method | Endpoint | Description | Payload |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/ai/chat` | Main stateful AI concierge chat (Itinerary generation & live tool triggers) | `[{"text": "...", "isUser": true}]` |
| `POST` | `/api/ai/trip-plan` | Direct trip itinerary generation | `{"city": "Paris", "days": 3, "budget": 50000}` |

### 🧳 Trips (`/trip`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/trip/create` | Save a generated trip itinerary for a user |
| `GET` | `/trip/user/{userId}` | Retrieve all trips saved by a specific user |

### 🏨 Bookings (`/bookings`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/bookings` | Create a booking reservation (hotel, flight, train, bus) |
| `GET` | `/bookings/user/{userId}` | Get all booking reservations for a user |
| `DELETE`| `/bookings/{id}` | Cancel a booking reservation |

---

## ⚙️ Configuration Setup

### 1. Database Configuration
Ensure MySQL Server is running on `localhost:3306` and create the `travelmate` database:

```sql
CREATE DATABASE travelmate;
```

Update `src/main/resources/application.properties` with your MySQL credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/travelmate
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### 2. Groq AI & MCP Setup
Set your Groq API Key and Node.js MCP server URL in `application.properties`:

```properties
groq.api.key=YOUR_GROQ_API_KEY
mcp.server.url=http://localhost:3005/mcp/execute
```

---

## 🚀 Running the Application

### Prerequisites
- JDK 17 or higher installed
- Apache Maven installed (or use `./mvnw`)
- MySQL 8.x
- Node.js MCP tool server running on port `3005` (optional for live data tools)

### Build & Run Commands

1. **Clone & Navigate to Project**:
   ```bash
   cd travelmate
   ```

2. **Build the Spring Boot App**:
   ```bash
   ./mvnw clean install
   ```

3. **Run the Application**:
   ```bash
   ./mvnw spring-boot:run
   ```
   *The server will start at `http://localhost:8080`.*

---

## 🧪 Testing the AI Concierge API

You can test the AI agent endpoint using `curl` or Postman:

```bash
curl -X POST http://localhost:8080/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '[
    {
      "text": "Plan a 3 day trip to Goa with a budget of 20000 INR",
      "isUser": true
    }
  ]'
```

---

## 📝 License
This project is licensed under the **MIT License**.
