# 🎢 Wonderla Park Management System

A full-stack web application for managing amusement park operations with role-based authentication and an AI chatbot.

---

## 🚀 Quick Setup (5 Steps)

### 1. Install Dependencies
```bash
cd wonderla
npm install
```

### 2. Setup MySQL Database
Run the SQL schema in your MySQL client:
```bash
mysql -u root -p < database.sql
```
Or open MySQL Workbench / phpMyAdmin and run the contents of `database.sql`.

### 3. Configure Environment
```bash
cp .env.example .env
```
Edit `.env` and set your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=wonderla_db
```

### 4. (Optional) Add OpenAI Key for AI Chatbot
In `.env`, set:
```
OPENAI_API_KEY=sk-your-openai-key-here
```
Without this, the chatbot uses smart rule-based responses (still works great!).

### 5. Start the Server
```bash
npm start
```
Visit: **http://localhost:3000**

---

## 🔑 Demo Login Credentials

### Visitor Login (Phone Number)
| Name | Phone |
|------|-------|
| Aarav Sharma | 9876543210 |
| Priya Nair | 8765432109 |
| Rohit Kumar | 7654321098 |

### Staff Login (Staff ID)
| Name | Staff ID | Role |
|------|----------|------|
| Arun Pillai | STF001 | Manager |
| Divya Menon | STF002 | Operator |
| Rajan Thampi | STF003 | Technician |

---

## 📁 Project Structure

```
wonderla/
├── server.js              # Express server entry point
├── package.json
├── .env.example           # Environment template
├── database.sql           # MySQL schema + seed data
├── config/
│   └── db.js              # MySQL connection pool
├── routes/
│   ├── auth.js            # Login/logout routes
│   ├── visitor.js         # Visitor API (rides, booking, history)
│   ├── staff.js           # Staff API (rides, stats, team)
│   └── chatbot.js         # AI/Rule-based chatbot
└── public/
    ├── index.html         # Login page
    └── pages/
        ├── visitor-dashboard.html
        └── staff-dashboard.html
```

---

## 🎯 Features

### Visitor Module
- 🔐 Login with registered phone number
- 🎟️ Book tickets (Standard ₹799 / Premium ₹1,299 / VIP ₹1,999)
- 🎢 Browse and select rides
- 💳 Multiple payment modes (Cash, Card, UPI, NetBanking)
- 📋 View booking history
- 🤖 AI Chatbot assistance

### Staff Module
- 🔐 Login with Staff ID
- 📊 Park statistics dashboard (visitors, bookings, revenue, active rides)
- 🎢 View assigned rides
- ⚙️ Toggle ride operational status
- 👷 Team directory
- 🤖 AI Chatbot assistance

### Chatbot (WonderBot)
Handles queries about:
- Available rides
- Ticket prices
- How to book
- Park timings
- Location & directions
- Payment options
- Food & dining
- Safety guidelines
- Parking info
- Offers & discounts

---

## 🗄️ Database Schema (ER Diagram Entities)

| Table | Key Fields |
|-------|-----------|
| Visitor | VisitorID, Name, Age, Phone |
| Staff | StaffID (PK), Name, Role, Salary |
| Ride | RideID, RideName, RideType, Duration |
| Ticket | TicketID, TicketType, Price, Date |
| Booking | BookingID, VisitorID (FK), TicketID (FK) |
| Payment | PaymentID (PK), BookingID (FK), VisitorID (FK), Amount, PaymentMode |
| Ticket_Ride | ID, TicketID (FK), RideID (FK) — M:N junction |
| Staff_Ride | StaffID (FK), RideID (FK) — M:N junction (OPERATES) |

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js + Express.js
- **Database**: MySQL2 (with connection pooling)
- **Session**: express-session
- **Chatbot**: Rule-based + optional OpenAI GPT-3.5
- **Fonts**: Google Fonts (Bebas Neue + DM Sans)
