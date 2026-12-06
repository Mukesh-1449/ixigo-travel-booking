# ✈️ IXIGO – Full Stack Travel Booking Website

## 📌 Project Overview

IXIGO is a full-stack travel booking web application that allows users to explore and book different travel services through a simple and user-friendly interface.

The application provides flight, train, bus, and hotel booking sections. Users can create an account, log in, make bookings, and view their booking details.

## 🚀 Features

- **User Authentication** – Sign up and log in using Supabase Authentication.
- **Flight Booking** – Search flights by source, destination, and travel date.
- **Train Booking** – Explore train booking options.
- **Bus Booking** – Search and book bus journeys.
- **Hotel Booking** – Explore hotel booking options.
- **My Bookings** – View previously saved bookings.
- **Booking Management** – Save and delete bookings.
- **User-specific Bookings** – Each user can access their own bookings.
- **Responsive Interface** – Simple and user-friendly design.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Vite

### Backend
- Node.js
- Express.js
- REST API

### Database and Authentication
- Supabase
- PostgreSQL

## 📂 Project Structure

```text
ixigo/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Flights.jsx
│   │   │   ├── Trains.jsx
│   │   │   ├── Buses.jsx
│   │   │   ├── Hotels.jsx
│   │   │   ├── Login.jsx
│   │   │   └── MyBookings.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── supabase.js
│   │
│   └── package.json
│
├── backend/
│   ├── server.js
│   ├── supabase.js
│   ├── .env
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mukesh-1449/ixigo-travel-booking.git
```

### 2. Install Frontend Dependencies

```bash
cd ixigo-travel-booking/frontend
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd ixigo-travel-booking/backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_server_key
```

Use the appropriate Supabase key for your backend configuration. Never upload secret keys to GitHub.

### 5. Run the Backend

```bash
cd backend
npm start
```

Backend runs at:

`http://localhost:5000`

### 6. Run the Frontend

```bash
cd frontend
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🗄️ Database

The application uses Supabase PostgreSQL to store booking information.

The `bookings` table contains:

| Column | Description |
|---|---|
| id | Unique booking ID |
| travel_type | Type of travel and airline/service |
| from_location | Starting location |
| to_location | Destination |
| travel_date | Date of travel |
| user_id | Logged-in user's ID |
| created_at | Booking creation timestamp |

## 🔐 Security

- Supabase Authentication is used for user login.
- Backend verifies the user's access token.
- Booking records are associated with the authenticated user's ID.
- Secret backend credentials are stored in environment variables.
- Users can access their own booking records through the backend.

## 🌐 Deployment

Frontend deployment: GitHub Pages

GitHub Repository: https://github.com/mukesh-1449/ixigo-travel-booking

## 🎯 Project Objective

The main objective of IXIGO is to develop a full-stack travel booking application that demonstrates frontend development, backend API integration, database connectivity, and user authentication.

## 👩‍💻 Developed By

**IXIGO – Full Stack Travel Booking Project**

