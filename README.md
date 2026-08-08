# 🧳 TravelMate AI — Full Stack Travel Concierge & Real-Time Booking System

[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61DAFB.svg?style=flat&logo=react)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-54.0.0-000000.svg?style=flat&logo=expo)](https://expo.dev/)
[![Java](https://img.shields.io/badge/Java-17-orange.svg?style=flat&logo=openjdk)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.4-6DB33F.svg?style=flat&logo=springboot)](https://spring.io/projects/spring-boot)
[![Groq AI](https://img.shields.io/badge/AI-Groq%20Llama%203.3--70B-f05032.svg?style=flat)](https://groq.com/)
[![Playwright](https://img.shields.io/badge/Automation-Playwright-45ba4b.svg?style=flat&logo=playwright)](https://playwright.dev/)
[![MySQL](https://img.shields.io/badge/Database-MySQL%208.x-4479A1.svg?style=flat&logo=mysql)](https://www.mysql.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat)](LICENSE)

TravelMate AI is a full-stack travel planning app I built to explore how far you can push an AI agent when you give it real tools instead of just a chat window. It's made up of three pieces working together: a React Native (Expo) mobile app, a Spring Boot backend that talks to an LLM, and a small Node.js/Playwright server that goes out and scrapes live hotel, flight, train, and bus data on request.

The idea is simple — you tell the AI "plan me a 3-day trip to Goa," and instead of just generating text, it actually reaches out through the MCP layer to pull real pricing and availability, then hands back a structured itinerary with bookable cards.

---

## 🏗️ How It All Fits Together

```
React Native Mobile App
        ↓
Spring Boot Backend (REST APIs)
        ↓
AI Layer (MCP Server + Tools)
        ↓
Database + External APIs
```

**Request flow:**
`User → React Native App → Spring Boot → MCP AI → Tools → Response`

**Example — "Plan a 3-day Goa trip":**
1. User types the request in the app
2. React Native sends it to the Spring Boot API
3. Spring Boot forwards the prompt to the AI layer (Groq Llama 3.3-70B)
4. The AI decides it needs live data, so it calls out to the MCP server
5. MCP triggers Playwright to scrape hotels, weather, and places in real time
6. The AI stitches everything into a day-by-day itinerary
7. The response — complete with booking cards — goes back to the mobile app

Here's the fuller architecture diagram for anyone digging into the code:

```mermaid
flowchart TD
    subgraph Client ["📱 Mobile Client (travelmate-app)"]
        UI["React Native & Expo UI"]
        AIChat["AI Chat Concierge ('Happy')"]
        Planner["Trip Planner & Booking Screen"]
    end

    subgraph Backend ["⚡ Core Service (travelmate backend)"]
        SpringBoot["Spring Boot 3.2.4 API Gateway"]
        Security["Spring Security & JWT Auth"]
        GroqAgent["TravelAIPlanner (Groq Llama 3.3-70B)"]
        MCPClient["MCP RestTemplate Client"]
        MySQL[("MySQL Database\nUsers, Trips, Bookings")]
    end

    subgraph Scraper ["🕸️ MCP Scraper Server (travelmate-mcp)"]
        NodeServer["Express MCP Server (Port 3005)"]
        PlaywrightScraper["Playwright Browser Automation"]
    end

    subgraph External ["🌐 External Services & Data"]
        GroqAPI["Groq Cloud API"]
        TravelSites["Live Travel Portals\n(Hotels, Flights, Trains, Buses)"]
    end

    UI -->|REST / HTTP Requests| SpringBoot
    AIChat -->|Chat & Prompt Stream| GroqAgent
    SpringBoot <--> Security
    SpringBoot <--> MySQL
    GroqAgent <-->|LLM Inference| GroqAPI
    GroqAgent -->|Trigger Live Data Tools| MCPClient
    MCPClient -->|POST /mcp/execute| NodeServer
    NodeServer -->|Automated Scraping| PlaywrightScraper
    PlaywrightScraper -->|Scrape Live Rates & Cards| TravelSites
    NodeServer -->|Return Scraped Cards| MCPClient
    SpringBoot -->|Structured Response + Cards| UI
```

---

## 🌟 What It Actually Does

### 📱 Mobile App (`travelmate-app`)
- **"Happy" — the AI travel concierge**: a real chat interface that responds with interactive booking cards, not just text
- **Custom trip builder**: pick a destination, duration, number of travelers, and budget, and it builds an itinerary around that
- **Hotel listings & booking**: browse stays, pick dates with a native date picker, and see a live total in ₹
- **Auth & session handling**: login/signup flows managed through React Context

### ⚡ Backend (`travelmate backend`)
- **Groq Llama 3.3-70B integration**: the AI engine behind trip planning — generates day-by-day itineraries and rough cost breakdowns
- **MCP client**: a custom REST client that bridges the AI's tool calls over to the scraper service
- **JWT-based security**: stateless auth with password hashing and Spring Security filters
- **MySQL via Spring Data JPA**: stores users, trips, destinations, hotels, and bookings

### 🕸️ MCP Scraper Server (`travelmate-mcp`)
- **Playwright-driven scraping** for real-time data:
  - `getHotels` — rates, ratings, stay cards
  - `getFlights` — routes, schedules, pricing
  - `getTrains` — availability and timings
  - `getBuses` — fares and operators
- **Simple MCP interface**: one endpoint, `POST /mcp/execute`, takes a tool name and arguments, e.g. `{ "tool": "getHotels", "arguments": { "city": "Goa" } }`

---

## 🛠️ Tech Stack

| Tier | Component | Tech | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend** | Framework | React Native 0.81.5 + Expo ^54.0.0 | Cross-platform mobile app |
| | Navigation | React Navigation v7 | Screen routing |
| | Networking/UI | Axios, Vector Icons, Markdown Display | API calls & UI rendering |
| **Backend** | Framework | Java 17 + Spring Boot 3.2.4 | Core REST API |
| | Security | Spring Security 6 + JJWT | JWT auth, password hashing |
| | AI | Groq API (`llama-3.3-70b-versatile`) | Powers the "Happy" concierge |
| | Data | Spring Data JPA (Hibernate) + MySQL 8 | Persistence layer |
| **Scraper** | Engine | Node.js + Express + Playwright | Live web scraping |
| | Protocol | Model Context Protocol (MCP) | Standardized tool calling |

---

## 📁 Project Structure

```text
Travelmate-AI/
├── travelmate-app/                 # React Native / Expo mobile app
│   ├── App.js
│   ├── app.json
│   ├── package.json
│   └── src/
│       ├── components/             # Reusable UI cards
│       ├── context/                # Auth context
│       ├── navigation/             # App router
│       ├── screens/                # Chat, Home, Stays, Planner, Auth screens
│       ├── services/               # Axios API handlers
│       └── utils/                  # Base URL & helpers
│
├── travelmate backend/              # Spring Boot backend
│   ├── pom.xml
│   ├── src/main/java/com/example/travelmate/
│   │   ├── ai/                     # Groq agent + MCP client
│   │   ├── config/                 # Security, CORS, JWT config
│   │   ├── controller/             # REST controllers
│   │   ├── dto/                    # DTOs
│   │   ├── entity/                 # JPA entities
│   │   ├── repository/             # Spring Data repos
│   │   ├── service/                # Business logic
│   │   └── util/                   # JWT & password utils
│   └── src/main/resources/
│       └── application.properties
│
└── travelmate-mcp/                 # Node.js Playwright MCP server
    ├── package.json
    ├── server.js                   # /mcp/execute endpoint
    └── scraper.js                  # Hotel/Flight/Train/Bus scrapers
```

---

## ⚙️ Getting It Running Locally

### You'll need
- Node.js v18+
- JDK 17+
- Maven 3.x (or use the bundled `./mvnw`)
- MySQL 8.x running on `localhost:3306`
- Expo Go on your phone, or an Android/iOS emulator

### 1. Set up the database
```sql
CREATE DATABASE travelmate;
```

### 2. Configure the backend
In `travelmate backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/travelmate
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

groq.api.key=YOUR_GROQ_API_KEY
mcp.server.url=http://localhost:3005/mcp/execute
```

### 3. Configure the mobile app
In `travelmate-app/src/utils/constants.js`:
```javascript
export const BASE_URL = "http://YOUR_LOCAL_IP:8080";
// Android emulator: "http://10.0.2.2:8080"
// Ngrok tunnel: "https://xxxx.ngrok-free.dev"
```

### 4. Start everything, in order

**MCP scraper server first:**
```bash
cd travelmate-mcp
npm install
npx playwright install
node server.js
```
Runs on `http://localhost:3005`

**Then the backend:**
```bash
cd "travelmate backend"
./mvnw clean install
./mvnw spring-boot:run
```
Runs on `http://localhost:8080`

**Then the mobile app:**
```bash
cd travelmate-app
npm install
npm start
```
Scan the QR code with Expo Go, or run it on an emulator.

---

## 🌐 API Overview

### Auth
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/auth/register` | Register a new user |
| `POST` | `/auth/login` | Log in and get a JWT |

### AI Concierge
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/ai/chat` | Chat with "Happy" — can trigger live MCP scraper cards |
| `POST` | `/api/ai/trip-plan` | Generate a custom itinerary directly |

### Trips & Bookings
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/trip/create` | Save a generated itinerary |
| `GET` | `/trip/user/{userId}` | Get a user's saved trips |
| `POST` | `/bookings` | Create a new booking |
| `GET` | `/bookings/user/{userId}` | Get a user's bookings |
| `DELETE` | `/bookings/{id}` | Cancel a booking |

---

