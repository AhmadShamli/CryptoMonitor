import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

import authRoutes from './routes/auth';
import dataRoutes from './routes/data';
import { MonitorService } from './services/MonitorService';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api', dataRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

// Serve static files from the React app build
const clientPath = path.join(__dirname, '..', 'public');
app.use(express.static(clientPath));

// Fallback for SPA routing - serve index.html for any non-API routes
app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(clientPath, 'index.html'));
});

async function main() {
    await prisma.$connect();
    MonitorService.start(60000); // Check every minute
    app.listen(PORT, () => {
        console.log(`CryptoMonitor running on http://localhost:${PORT}`);
    });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
