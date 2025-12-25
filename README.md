# Multi Crypto Address Balance Monitor

A web application to monitor cryptocurrency balances across multiple addresses and chains.

## Features
- **Multi-Chain Support**: Monitor Native Coins (ETH, BTC) and Tokens (ERC20/BEP20).
- **Custom RPC**: Configure custom RPC URLs for any EVM-compatible chain.
- **Price Aggregation**: Fetches real-time prices from CoinGecko with caching.
- **Premium UI**: Dark mode Dashboard with asset breakdown.
- **Single User Auth**: Secure access.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Lucide Icons.
- **Backend**: Node.js, Express, TypeScript, Prisma (SQLite).

## Setup & Run

### Prerequisites
- Node.js v18+

### 1. Install Dependencies
```bash
# Backend
cd server
npm install
# Frontend
cd ../client
npm install
```

### 2. Configure Environment
Create `server/.env` (already done by agent):
```
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret"
PORT=3001
```

### 3. Run Application
Run both servers concurrently:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage
1. **Register**: Create an account.
2. **Manage Assets**: Go to "Add Asset" -> "Manage".
3. **Add Crypto**: 
   - Add "Ethereum" (Symbol: ETH, Type: NATIVE, CoingeckoID: ethereum, RPC: https://eth.llamarpc.com).
   - Add "USDT" (Symbol: USDT, Type: TOKEN, Contract: 0xdac..., RPC: https://eth.llamarpc.com).
4. **Add Address**: Add your wallet addresses linked to the configured cryptos.
5. **Dashboard**: View your total balance and asset list.
