"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.refreshPrices = exports.getPrices = void 0;
const client_1 = require("@prisma/client");
const PriceService_1 = require("../services/PriceService");
const prisma = new client_1.PrismaClient();
const getPrices = async (req, res) => {
    try {
        const prices = await prisma.price.findMany();
        // Convert to map for easy frontend lookup? Or just return list.
        // Let's return list.
        res.json(prices);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch prices' });
    }
};
exports.getPrices = getPrices;
const refreshPrices = async (req, res) => {
    try {
        const cryptos = await prisma.crypto.findMany();
        const ids = cryptos.map(c => c.coingeckoId).filter(id => id);
        if (ids.length > 0) {
            await PriceService_1.PriceService.getPrices(ids);
        }
        res.json({ message: 'Prices refreshed' });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to refresh prices' });
    }
};
exports.refreshPrices = refreshPrices;
