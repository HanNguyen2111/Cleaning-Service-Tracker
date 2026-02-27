🧼 Sparkle – Cleaning Service Booking Tracker

Internal booking management system for a cleaning company.
Built with React + Vite (JavaScript).

✨ Features

Create, edit, and delete bookings

Manage customer records

View booking status

Basic dashboard overview

Modular component structure

🛠 Tech Stack

React (Hooks)

Vite

JavaScript (ES6)

CSS

Optional: Supabase (DB integration)

📦 Project Setup
1️⃣ Install Node.js

Make sure Node.js is installed:

node -v
npm -v

Download from https://nodejs.org
 if needed.

2️⃣ Install Dependencies
npm install
3️⃣ Run Development Server
npm run dev

Open the local URL shown in the terminal (usually http://localhost:5173).

📁 Project Structure
src/
├── components/   # Reusable UI components
├── pages/        # Page-level views
├── data/         # Mock data
├── lib/          # External services (Supabase)
├── App.jsx       # App controller
└── main.jsx      # Entry point
📜 Available Scripts
Command	Purpose
npm run dev	Start dev server
npm run build	Production build
npm run preview	Preview build
🗄 Supabase (Optional)

To connect a database:

npm install @supabase/supabase-js

Add your credentials in:

src/lib/supabaseClient.js