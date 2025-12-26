# CryptoMonitor

A self-hosted multi-cryptocurrency address balance monitor with a premium dark-mode dashboard.

## Features

- 🔐 **Single-User Auth** - First registration claims the app
- 💰 **Multi-Chain Support** - Native coins + ERC20/BEP20 tokens
- 🔗 **Custom RPC** - Use any EVM-compatible RPC endpoint
- 📊 **Price Tracking** - CoinGecko integration with fallback support
- 🏷️ **Address Tags** - Organize addresses with multiple tags
- 🔍 **Dashboard Filtering** - Filter assets by tags
- ⚙️ **Configurable** - Set primary/fallback price sources and API keys

## Quick Start

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Configure Environment
Edit `server/.env`:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key"
PORT=3001
```

### 3. Run

**Development** (hot-reload):
```bash
npm run dev
```

**Production**:
```bash
npm run build
npm start
```

Open [http://localhost:3001](http://localhost:3001)

## Usage

1. **Register** - Create your account (only first user allowed)
2. **Add Crypto** - Go to Manage → Add Cryptocurrency (set Symbol, RPC URL, CoinGecko ID)
3. **Add Address** - Add wallet addresses with optional labels and tags
4. **Monitor** - View balances and total USD value on the Dashboard
5. **Settings** - Configure price sources and API keys

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Lucide Icons
- **Backend**: Express, TypeScript, Prisma, SQLite
- **Auth**: JWT-based single-user authentication

## Project Structure

```
├── client/          # React frontend (builds to server/public)
├── server/          # Express backend
│   ├── prisma/      # Database schema
│   ├── src/         # Server source
│   └── public/      # Built frontend (auto-generated)
└── package.json     # Root scripts
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run install:all` | Install all dependencies |
| `npm run dev` | Run dev servers (client + backend) |
| `npm run build` | Build for production |
| `npm start` | Start production server |
