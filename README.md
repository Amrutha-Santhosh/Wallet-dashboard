# WalletOS — Full Stack Wallet Dashboard

## Project Structure

```
wallet-app/
├── frontend/          # React app (open wallet-dashboard.html directly)
│   └── wallet-dashboard.html
└── backend/           # Node.js + Express REST API
    ├── package.json
    └── src/
        ├── server.js
        ├── models/
        │   └── store.js       # In-memory data store
        └── routes/
            ├── wallet.js      # Deposit, Withdraw, Chart
            ├── bank.js        # Bank account management
            └── transactions.js # Transaction history
```

---

## Frontend

Open `wallet-dashboard.html` directly in any modern browser — no build step needed.

**Features:**
- 📊 Live wallet balance with bar chart visualization
- 💳 Associated Bank Accounts grid
- 👛 Wallet Accounts grid
- 📋 Transaction History with status badges
- 🏦 Add Bank Account modal
- ⬆️ Deposit & Withdraw modals with validation
- ✅ Toast notifications
- 📱 Fully responsive layout

---

## Backend (Node.js + Express)

### Setup

```bash
cd backend
npm install
npm start
# Server runs at http://localhost:5000
```

### REST API Endpoints

#### Wallet
| Method | Endpoint             | Description               |
|--------|----------------------|---------------------------|
| GET    | /api/wallet          | Get wallet summary        |
| GET    | /api/wallet/chart    | Get chart data            |
| GET    | /api/wallet/accounts | Get wallet accounts       |
| POST   | /api/wallet/deposit  | Deposit funds             |
| POST   | /api/wallet/withdraw | Withdraw funds            |

**Deposit body:**
```json
{ "amount": 1000, "currency": "USD" }
```

**Withdraw body:**
```json
{ "amount": 500, "currency": "USD" }
```

#### Bank Accounts
| Method | Endpoint        | Description          |
|--------|-----------------|----------------------|
| GET    | /api/banks      | Get all bank accounts|
| POST   | /api/banks      | Add bank account     |
| DELETE | /api/banks/:id  | Remove bank account  |

**Add bank body:**
```json
{ "name": "Chase Bank", "balance": 5000, "type": "savings" }
```

#### Transactions
| Method | Endpoint             | Description                  |
|--------|----------------------|------------------------------|
| GET    | /api/transactions    | Get history (filterable)     |
| GET    | /api/transactions/:id| Get single transaction       |

**Query params:** `?type=deposit&status=success&limit=10&offset=0`

---

## Tech Stack
- **Frontend:** React 18 (CDN), vanilla CSS, Babel standalone
- **Backend:** Node.js, Express, UUID
- **Storage:** In-memory (swap `src/models/store.js` for MongoDB/PostgreSQL)

## To connect Frontend → Backend
Update the API base URL in the frontend fetch calls to `http://localhost:5000`.
