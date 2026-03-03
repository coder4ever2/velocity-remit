# Project: Velocity (Venmo for International)

**Goal:** Build a "one-click" international money transfer app, starting with the US -> India corridor.
**Core Philosophy:** Hide the banking complexity (SWIFT, IFSC) behind a social interface (usernames).

## 1. The Concept
*   **Target:** Indian diaspora in the US sending money home.
*   **Vibe:** Social, instant, transparent. Like Venmo, but global.
*   **Unique Selling Point (USP):** Speed (Seconds, not days) + Simplicity (Usernames, not codes).

## 2. The User Experience (The "Magic")
1.  **Sign Up:** User scans ID (Driver's License/Passport) + Selfie. Verified in < 60s.
2.  **Connect Bank:** Link US Bank Account (Plaid) or Debit Card.
3.  **Add Recipient:**
    *   *Ideal:* Search `@Ramesh-India` (if they have the app).
    *   *MVP:* Enter UPI ID (`ramesh@okhdfcbank`) or Bank Details *once*. Save as `@Dad`.
4.  **Send:**
    *   Type amount: `$1,000`.
    *   See breakdown: "Fee: $2.00. Rate: ₹83.50. Total: ₹83,333".
    *   Swipe to send.
5.  **Done:** Notification: "Sent! Ramesh will receive it in ~2 mins."

## 3. The Architecture (Under the Hood)

We bypass the slow SWIFT network by using a **Stablecoin Settlement Rail** sandwiched between local payment networks.

### Phase 1: The Hybrid Rail (Crypto-Backend, Fiat-Frontend)

**A. US Ingress (Getting Dollars)**
*   **Provider:** Stripe / Plaid / Bridge.xyz.
*   **Action:** Pull USD from user's bank via ACH (slow) or Debit Card (instant).
*   **Conversion:** USD is auto-converted to **USDC** (Circle) or a similar stablecoin.

**B. The Tunnel (Moving Value)**
*   **Network:** Solana or Base (L2).
*   **Why:** Near-zero gas fees ($0.001), instant finality (400ms).
*   **Action:** USDC is sent from our US Wallet -> Our India Liquidity Wallet.

**C. India Egress (Paying out Rupees)**
*   **Provider:** RazorpayX / Cashfree / Decentro (Regulated Payment Aggregators).
*   **Action:** Our India entity (or partner) detects incoming USDC/signal.
*   **Conversion:** Sell USDC for INR (via OTC desk or exchange partner like CoinDCX/ZebPay).
*   **Payout:** Push INR instantly via **IMPS** (Immediate Payment Service) or **UPI** to the recipient's bank account.

### 4. Regulatory & Compliance Strategy
*   **US Side:** Register as MSB (Money Services Business) with FinCEN. Partner with a sponsor bank (e.g., Evolve Bank & Trust) for FBO accounts.
*   **India Side:** Use the OPGSP (Online Payment Gateway Service Provider) route or partner with an AD-II licensed entity (Authorized Dealer) to handle the INR payout legally.
*   **KYC/AML:** Integrate `Sardine` or `Persona` for identity verification and fraud detection.

## 5. Roadmap

*   **v0.1 (Prototype):** Hardcoded test transaction. US Bank -> USDC -> India Bank. Manual execution to prove speed/cost.
*   **v1.0 (MVP):** Mobile app. Waitlist. US -> India only. Debit Card funding (for speed).
*   **v2.0:** Add "Wallet" feature (hold USD/INR balances). Expansion to Philippines/Mexico.

## 6. Challenges to Solve
*   **Liquidity Management:** We need a pool of INR in India to pay out *before* the US ACH transaction settles (2 days later). This requires float capital.
*   **FX Risk:** If the rupee strengthens while money is moving, we lose money. Need real-time hedging.
