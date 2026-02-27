# 🧼 Sparkle – Cleaning Service Booking Tracker

Internal booking management system for a cleaning company.  
Built with **React + Vite (JavaScript)**.

---

## ✨ Features

- Create, edit, and delete bookings
- Manage customer records
- View booking status
- Basic dashboard overview
- Modular component structure

---

## 🛠 Tech Stack

- React (Hooks)
- Vite
- JavaScript (ES6)
- CSS
- Optional: Supabase (DB integration)

---

## 📦 Project Setup

### 1️⃣ Install Node.js

Make sure Node.js is installed:

```bash
node -v
npm -v
```
If not installed, download from:
https://nodejs.org/


### 2️⃣ Install Dependencies
```bash
npm install
```
### 3️⃣ Run Development Server
```bash
npm run dev
```
## Project Structure
src/<br>
├── components/   # Reusable UI components<br>
├── pages/        # Page-level views<br>
├── data/         # Mock data<br>
├── lib/          # External services (Supabase)<br>
├── App.jsx       # App controller<br>
└── main.jsx      # Entry point<br>

## Material UI Installation (if has error with icons)

Run this in terminal
```bash
npm install @mui/icons-material @mui/material @emotion/styled @emotion/react
```

## 🗄 Supabase (Optional)

To connect a database:
```bash
npm install @supabase/supabase-js
Add your credentials in:
src/lib/supabaseClient.js
```

Replace:
```bash
const supabaseUrl = "YOUR_URL";
const supabaseKey = "YOUR_PUBLIC_ANON_KEY";
```
