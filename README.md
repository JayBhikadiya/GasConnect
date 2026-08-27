# Gas Utility Portal v2

## Features

- New user registration with password
- bcrypt password hashing
- JWT login authentication
- Login / logout
- Forgot-password request endpoint
- Multi-language interface:
  English, Hindi, Gujarati, Marathi, Bengali, Tamil, Telugu, Kannada, Malayalam, Punjabi, Urdu
- User language preference saved in database
- Hash-based page routing
- All main navigation buttons redirect to pages
- Working bill download
- Working payment receipt download
- Payment workflow
- Service requests and tracking
- Complaint creation
- Profile correction workflow
- Security settings + 2FA toggle
- Security audit log
- Call Support tel link
- Support chat workflow
- Responsive mobile design

## Run

Open terminal in:
`gas-utility-portal-v2/backend`

Run:

`npm install`

Create `.env`:

PORT=4000
JWT_SECRET=replace-with-a-long-random-secret
CORS_ORIGIN=http://localhost:4000

Then:

`npm run seed`
`npm start`

Open:
`http://localhost:4000`

Demo account:
Consumer ID: GC102458
Password: Demo@123

## Important

For a real gas utility deployment, registration should verify that the Consumer ID exists in the utility's customer master before creating an account.

The payment endpoint is still a demo success simulation. Replace it with a real payment gateway order + webhook + reconciliation flow before production.


# Payment / Bharat Connect architecture

The payment flow has been changed.

OLD:
User -> backend -> immediately mark bill PAID

NEW:
User -> create payment order -> provider checkout -> provider callback/webhook
     -> SUCCESS/PENDING/FAILED -> reconcile -> only then update bill

The project now includes:
backend/src/providers/payment/
backend/src/providers/billing/

`PAYMENT_PROVIDER=mock` is the default local development provider.

For Bharat Connect/BBPS:
`BILLING_PROVIDER=bbps`

The BBPS adapter is intentionally a safe placeholder. Do not invent Bharat Connect endpoints or credentials. Obtain the official API contract, onboarding credentials and BBPOU/provider instructions, then implement them in:
`backend/src/providers/billing/bbps-provider.js`

## Local payment demo

1. Start the backend.
2. Login.
3. Open Payments.
4. Click Pay Current Bill.
5. Click Continue to Payment.
6. The order remains PENDING.
7. Use "Demo: Complete Payment" to simulate the provider callback.
8. The backend marks the payment SUCCESS and bill PAID.
9. Payment History displays the transaction.

This demonstrates the correct state machine without pretending to be a real gateway.

Production payment integration must additionally implement:
- official gateway SDK/API
- signed webhook verification
- idempotency
- provider order ID persistence
- provider payment ID persistence
- reconciliation jobs
- refund workflow
- pending-payment timeout handling
- secure server-side secrets
