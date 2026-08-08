# 🧳 TravelMate AI — Mobile App Frontend

> An AI-powered, real-time travel planning and booking mobile application built with **React Native** and **Expo**. TravelMate AI connects users with **"Happy"**, an intelligent AI travel concierge that generates customized itineraries, scrapes live travel deals, and facilitates seamless hotel bookings.

---

## 📸 Overview & Key Features

TravelMate AI delivers a modern, fluid mobile experience for travelers looking to discover destinations, plan detailed itineraries with AI assistance, and book stays with real-time dynamic pricing.

### 🌟 Features

* 🤖 **"Happy" AI Travel Concierge (`AIChatScreen`)**
  * Interactive, real-time chat interface powered by backend AI integration.
  * Live status indicator displaying real-time data scraping updates.
  * Inline interactive **Booking Cards carousel** embedded directly within AI responses.
  * Voice microphone toggle UI and intelligent multi-line message composer.

* 🗺️ **Smart Trip Planner (`TripPlannerScreen`)**
  * Form inputs for Destination, Trip Duration (Days), Group Size (Travelers), and Total Budget (₹).
  * Auto-generates structured prompts and seamlessly routes to the AI engine for full custom itineraries.

* 🏨 **Live Hotel Search & Stays (`HotelsScreen`)**
  * Displays live hotel options scraped from real-time travel sources.
  * Quick filter pills (*Top Rated*, *Budget*, *Luxury*, *Near Beach*).
  * Direct action buttons to proceed to instant booking.

* 📅 **Native Booking & Price Calculation (`BookingScreen`)**
  * Integrated native calendar date pickers (`@react-native-community/datetimepicker`).
  * Dynamic night count & real-time total price calculation in INR (₹).
  * One-tap checkout dispatching booking data directly to the backend service.

* 🔍 **Discovery Home Dashboard (`HomeScreen`)**
  * Personalized user header and live destination search bar.
  * Scrollable travel categories (*Hotels*, *Flights*, *Trains*, *Buses*, *Cabs*).
  * Live trending destination cards (e.g., Goa, Manali, Jaipur).
  * Floating Action Button (FAB) for instant one-tap AI planning.

* 🔐 **Authentication & Session Management (`AuthContext`)**
  * Global state provider for user authentication context.
  * Clean Login (`LoginScreen`) and Signup (`SignupScreen`) flows linked with auth services.

---

## 🛠️ Tech Stack & Dependencies

| Category | Technology / Library | Description |
| :--- | :--- | :--- |
| **Core Framework** | React 19.1.0 / React Native 0.81.5 | Cross-platform mobile development framework |
| **Tooling & SDK** | Expo ^54.0.0 | Expo platform toolchain & runtime environment |
| **Navigation** | React Navigation v7 | Stack Navigation (`@react-navigation/native-stack`) |
| **HTTP Client** | Axios ^1.13.6 | REST API client configured with central base URL |
| **UI Icons & Components**| `@expo/vector-icons` | Ionicons & MaterialIcons for rich UI components |
| **Date Picker** | `@react-native-community/datetimepicker` | Native date pickers for iOS & Android |
| **Markdown Parsing** | `react-native-markdown-display` | Markdown rendering for AI assistant responses |

---

## 📁 Directory Architecture

```text
travelmate-app/
├── App.js                     # Main entry point mounting AppNavigator
├── app.json                   # Expo configuration settings & plugins
├── index.js                   # Entry point register for Expo runtime
├── package.json               # Project dependencies and npm scripts
└── src/                       # Application source code
    ├── components/            # Reusable UI components
    │   ├── BookingCard.js     # Horizontal card for inline AI recommendations
    │   ├── ChatBubble.js      # Styled user/AI chat speech bubbles
    │   ├── DestinationCard.js # Card item for trending travel spots
    │   └── HotelCard.js       # Hotel listing item with price & booking CTA
    ├── context/               # Global React Context providers
    │   └── AuthContext.js     # User auth state (user, login, logout)
    ├── navigation/            # React Navigation setup
    │   └── AppNavigator.js    # Native stack router defining app screens
    ├── screens/               # Main application screens
    │   ├── AIChatScreen.js    # AI Assistant "Happy" chat interface
    │   ├── BookingScreen.js   # Hotel booking confirmation & date picker screen
    │   ├── DestinationScreen.js # Detailed destination view
    │   ├── HomeScreen.js      # Main dashboard with search, filters & FAB
    │   ├── HotelsScreen.js    # Live hotel search results & listings
    │   ├── LoginScreen.js     # User login screen
    │   ├── SignupScreen.js    # User registration screen
    │   └── TripPlannerScreen.js # Custom AI itinerary builder form
    ├── services/              # API and HTTP service abstractions
    │   ├── api.js             # Central Axios instance with base URL configuration
    │   ├── authService.js     # Login & registration endpoint calls
    │   └── tripService.js     # Trip creation & fetch user trips services
    └── utils/                 # Utility constants and helper functions
        └── constants.js       # Environment configuration (BASE_URL)
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
* [Expo Go](https://expo.dev/go) app installed on your physical mobile device **OR** an Android Emulator / iOS Simulator.

### 1. Installation

Clone the repository and install the project dependencies:

```bash
cd travelmate-app
npm install
```

### 2. Configure Backend API Endpoint

Set up the backend connection URL in `src/utils/constants.js`:

```javascript
// src/utils/constants.js
export const BASE_URL = "https://your-backend-api-url.ngrok-free.dev";
```

*(Note: Replace with your active local backend URL, Ngrok tunnel, or production server endpoint).*

---

## 📱 Running the Project

Start the Expo development server:

```bash
# Start Expo dev server
npm start

# Run specifically for Android Emulator
npm run android

# Run specifically for iOS Simulator
npm run ios

# Run in Web browser
npm run web
```

### Running on Physical Device
1. Run `npm start`.
2. Scan the QR code shown in the terminal using:
   * **Android**: Camera app or Expo Go app.
   * **iOS**: Native Camera app (opens in Expo Go).

---

## 🔌 API Endpoint Integration Overview

The mobile frontend communicates with the backend via the following API endpoints defined in `src/services/`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/auth/login` | Authenticate existing user |
| `POST` | `/auth/register` | Register a new user |
| `POST` | `/api/ai/chat` | Send messages to AI Assistant ("Happy") & trigger real-time scraper |
| `POST` | `/trip/create` | Save a generated trip itinerary |
| `GET`  | `/trip/user/:userId` | Retrieve trips created by a specific user |
| `POST` | `/booking` | Confirm hotel reservation with dates and total price |

---

## 📄 License

This project is proprietary and built as part of the TravelMate AI platform. All rights reserved.
