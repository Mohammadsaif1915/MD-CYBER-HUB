# MD Cyber Hub 🌐

MD Cyber Hub is a modern, premium full-stack web application designed for digital services and government application processing. It features a stunning, animated React frontend and a robust Node.js backend integration with real-time updates and automated email notifications.

---

## ✨ Features

- **Dynamic Service Selection & Application Forms**: Users can request specific services (e.g., Aadhaar updates, PAN Card applications, certificates, tickets, money transfers) with forms customized per service.
- **Real-Time Admin Dashboard**: Staff can view, search, and manage enquiries in real-time. Features real-time status updates (Pending → Completed) powered by WebSockets.
- **SQLite Persistence**: Robust local SQLite database storing all enquiries and reviews safely.
- **Real-Time WebSocket Sync**: Dynamic notifications and live-updating list feeds across client and admin screens using Socket.IO.
- **Automated Mail Services**: 
  - Send transactional receipt emails to customers upon request submission.
  - Send completion/feedback follow-up emails instantly when staff marks an application as completed.
- **Stunning UI/UX**:
  - Dark-themed glassmorphism interface.
  - Interactive "Live Services" animated terminal on the hero landing page.
  - Staggered entrance animations, premium gradient buttons, and micro-interactions.
  - Fully mobile-responsive layouts.

---

## 🛠️ Tech Stack

**Frontend:**
- Vite + React
- Framer Motion (for fluid animations)
- Vanilla CSS Custom Variables (Design System)
- React Icons & React Router DOM
- Socket.IO-Client

**Backend:**
- Node.js + Express
- SQLite3 (Database storage)
- Socket.IO (Real-time synchronization)
- Nodemailer (SMTP email processor)
- Dotenv (Environment configuration)

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v16.0.0 or higher)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/Mohammadsaif1915/MD-CYBER-HUB.git
cd MD-CYBER-HUB
```

### 2. Configure Environment Variables
Navigate to the `server/` directory, copy the `.env.example` template to `.env`, and fill in your Gmail SMTP details:
```bash
cd server
cp .env.example .env
```
Open `server/.env` and edit:
```env
SMTP_USER=info.mdcyberhub@gmail.com
SMTP_PASS=zrrrmhjfqtpgjsmv # 16-character Google App Password
SMTP_FROM=info.mdcyberhub@gmail.com
```

### 3. Install Dependencies & Run

#### Backend Server:
From the root folder, navigate to `server/`, install packages, and start the node service:
```bash
cd server
npm install
node server.js
```
The backend server runs on `http://localhost:3001`.

#### Frontend Dev Server:
In a separate terminal window, return to the root folder, install packages, and run Vite:
```bash
npm install
npm run dev
```
The frontend dev server runs on `http://localhost:5173`.

---

## 📂 Project Structure

```
MD_CYBER_HUB/
├── public/                 # Static assets
├── server/                 # Express backend
│   ├── data/               # SQLite DB storage (.db)
│   ├── .env                # Private SMTP settings
│   ├── db.js               # Database schema & seeding
│   ├── mail.js             # Nodemailer transporter logic
│   └── server.js           # API endpoints & socket connections
├── src/                    # React frontend application
│   ├── components/         # Reusable widgets (Navbar, Cards, Button, etc.)
│   ├── pages/              # Main routing pages (Home, Services, Admin, etc.)
│   ├── services/           # API handlers (api.js calls backend)
│   ├── styles/             # Global CSS & theme design system
│   └── main.jsx            # React root mount
├── package.json
└── README.md
```

---

## 🛡️ Admin Panel Credentials

To manage user requests:
1. Navigate to `/admin` in the app.
2. Enter the staff credentials:
   - **Username:** `MDCYBERHUB15`
   - **Password:** `Mdsaif@z6`
