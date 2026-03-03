# Tech Stack: Velocity MVP (US -> India)

**Goal:** Build a functional prototype that moves $10 from a US bank account to an India UPI ID in < 60 seconds.

## 1. Frontend (Mobile App)
*   **Framework:** **React Native (Expo)** or **Flutter**.
    *   *Why:* Single codebase for iOS/Android. Fast iteration.
*   **UI Library:** **Tamagui** or **NativeBase** (Clean, modern components).
*   **State Management:** **Zustand** or **Riverpod**.

## 2. US Banking & Identity (The "Ingress")
*   **Identity (KYC):** **Persona** or **Sardine**.
    *   *Why:* Best-in-class document scanning & fraud detection. Essential for banking partners.
*   **Bank Linking:** **Plaid**.
    *   *Why:* Industry standard. Users trust the UI.
*   **Payment Processing (Fiat -> USDC):**
    *   **Option A (Easiest):** **Bridge.xyz** or **Mural**.
        *   *Pros:* API-first stablecoin issuance. They handle the compliance of moving USD -> USDC.
    *   **Option B (Traditional):** **Stripe** (Fiat) + **Circle** (USDC Minting).
        *   *Pros:* Stripe has better card acceptance rates. Circle is the issuer of USDC.

## 3. The Settlement Rail (The "Tunnel")
*   **Blockchain:** **Solana** or **Base** (Coinbase L2).
    *   *Why:* 
        *   Solana: 400ms finality, $0.00025 fee.
        *   Base: EVM compatible, cheap, backed by Coinbase (trust).
*   **Wallet Infrastructure:** **Privy** or **Turnkey**.
    *   *Why:* "Embedded Wallets". The user doesn't see a seed phrase. It just looks like a login. We hold the keys securely (MPC).

## 4. India Payouts (The "Egress")
*   **Partner:** **Decentro** or **RazorpayX**.
    *   *Why:* They have APIs to payout to **UPI VPA** (Virtual Payment Address) or **IFSC/Account Number**.
    *   *Flow:* Our India entity receives USDC -> Sells for INR (via OTC) -> Deposits to RazorpayX Virtual Account -> Triggers Payout API.

## 5. Backend & Database
*   **Server:** **Node.js (TypeScript)** or **Go**.
*   **Database:** **PostgreSQL** (Supabase for speed).
    *   *Why:* ACID compliance is non-negotiable for money.
*   **Ledger:** **TigerBeetle** (Optional but recommended).
    *   *Why:* Double-entry accounting database built specifically for financial transactions. Prevents "creating money out of thin air" bugs.

## MVP Workflow (The "Happy Path")

1.  **User App:** "Send $100 to `ramesh@upi`".
2.  **Backend:**
    *   Calls **Plaid/Stripe** to pull $100 + fee from User.
    *   Locks exchange rate (e.g., 1 USD = 83 INR).
3.  **US Rail:**
    *   **Bridge/Circle** converts $100 -> 100 USDC.
    *   Sends 100 USDC to our **India Wallet** on Solana.
4.  **India Rail:**
    *   India system detects incoming USDC.
    *   Auto-sells USDC for ~₹8,300 (via Liquidity Provider).
    *   Calls **Decentro API** to Payout ₹8,300 to `ramesh@upi`.
5.  **Notification:** User gets "Sent!" notification.

## Next Steps
1.  **Select Providers:** Apply for Sandbox access to **Bridge.xyz** (US) and **Decentro** (India).
2.  **Scaffold App:** `npx create-expo-app velocity-app`.
3.  **Database Schema:** Define `Users`, `Wallets`, `Transactions`, `ExchangeRates`.
