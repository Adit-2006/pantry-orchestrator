# Zero-Waste Pantry Orchestrator 🥦

## 🎯 Problem Statement
Households frequently waste money and food because they lack visibility into what is in their pantry and when it expires. Items get pushed to the back of the fridge or shelf, only to be discovered after they have gone bad. This leads to unnecessary grocery expenses and negative environmental impacts from food waste.

## ✨ Features
- **Authentication System:** Secure user login and signup powered by Firebase Authentication.
- **Pantry Dashboard (CRUD):** Easily add, view, update, and delete food items from your digital pantry.
- **Smart Expiry Tracking:** Visual UI cues that automatically color-code items based on their expiration proximity:
  - 🔴 **Red:** Expired or expiring today
  - 🟡 **Yellow:** Expiring in 3 days or less
  - 🟢 **Green:** Fresh
- **Smart Recipe Matcher:** Automatically identifies the top 3 ingredients closest to expiring and fetches delicious, step-by-step recipes utilizing those exact ingredients via the Spoonacular API to ensure they are used before they go bad.
- **Robust Fallback Mode:** Designed for live presentations, the app smoothly falls back to beautifully formatted mock recipes if the daily API limit is reached.
- **Responsive Design:** A premium, mobile-first UI built with Tailwind CSS for seamless usage on any device.

## 🛠️ Tech Stack
- **Frontend Framework:** React 19 (Bootstrapped with Vite)
- **Routing:** React Router v6 (with lazy loading and Suspense)
- **Styling:** Tailwind CSS v4
- **Backend & Database:** Firebase (Auth & Firestore v9 modular)
- **Icons:** Lucide React
- **External API:** Spoonacular Recipe API

## 🚀 Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd pantry-orchestrator
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Environment Variables
Rename the provided `.env.example` file to `.env`:
```bash
mv .env.example .env
```

Fill in the `.env` file with your actual API keys:
- **Firebase Keys:** Obtain these by creating a new web app project in the [Firebase Console](https://console.firebase.google.com/).
- **Spoonacular Key:** Obtain a free API key from the [Spoonacular Dashboard](https://spoonacular.com/food-api).

### 4. Start the Development Server
```bash
npm run dev
```
Your application will now be running locally, typically at `http://localhost:5173`.
