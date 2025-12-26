"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addCrypto = exports.getCryptos = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getCryptos = async (req, res) => {
    try {
        const cryptos = await prisma.crypto.findMany();
        res.json(cryptos);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch cryptos' });
    }
};
exports.getCryptos = getCryptos;
const addCrypto = async (req, res) => {
    try {
        const { symbol, name, type, network, contractAddress, coingeckoId } = req.body;
        const crypto = await prisma.crypto.create({
            data: {
                symbol,
                name,
                type, // NATIVE or TOKEN
                network,
                contractAddress,
                coingeckoId
            }
        });
        res.json(crypto);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create crypto' });
    }
};
exports.addCrypto = addCrypto;
