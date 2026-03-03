# Velocity ⚡️

A Venmo-style app for instant international money transfers (US -> India).

## Project Structure
*   `velocity-app`: React Native (Expo) Frontend
*   `velocity-backend`: Node.js/Express Backend (Mocked for now)

## Prerequisites
*   Node.js (v18+)
*   Expo CLI (`npm install -g expo-cli`)
*   (Optional) Postgres Database (if connecting backend to real DB)

## Getting Started

### 1. Backend Setup
```bash
cd velocity-backend
npm install
# Create a .env file if needed (see .env.example)
npm start
# Server runs on http://localhost:3000
```

### 2. Frontend Setup
```bash
cd velocity-app
npm install
npm start
# Scan the QR code with Expo Go (Android/iOS) or press 'i' for Simulator
```

## Features Implemented (Mock)
*   **Login Flow:** Basic authentication screen.
*   **Send Money:** Enter recipient/amount -> Simulate conversion -> Simulate payout.
*   **Transaction History:** View past transfers.
*   **Profile:** View account details.

## Next Steps for "Real" Deployment
1.  **Database:** Spin up a Postgres DB on Supabase/AWS RDS.
2.  **Authentication:** Replace mock auth with Firebase/Supabase Auth.
3.  **Bank Integration:** Apply for Plaid (US) and Decentro (India) sandbox keys.
4.  **Blockchain:** Integrate Solana web3.js to actually mint/send USDC on Devnet.
