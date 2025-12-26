"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setApiKey = exports.updatePriceSettings = exports.getSettings = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Get current settings
const getSettings = async (req, res) => {
    try {
        let settings = await prisma.priceSettings.findFirst();
        if (!settings) {
            // Create default if not exists
            settings = await prisma.priceSettings.create({
                data: { primarySource: 'coingecko' }
            });
        }
        const apiKeys = await prisma.apiKey.findMany();
        // Mask keys for security? Maybe show last 4 chars.
        // For this simple single-user app, sending back full key is OK for editing, 
        // but best practice is to mask. Let's send full for now so user can see what they pasted.
        res.json({
            settings,
            apiKeys
        });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch settings' });
    }
};
exports.getSettings = getSettings;
// Update Price Settings
const updatePriceSettings = async (req, res) => {
    try {
        const { primarySource, fallbackSource } = req.body;
        // Upsert logic effectively (single row table)
        const existing = await prisma.priceSettings.findFirst();
        let settings;
        if (existing) {
            settings = await prisma.priceSettings.update({
                where: { id: existing.id },
                data: { primarySource, fallbackSource }
            });
        }
        else {
            settings = await prisma.priceSettings.create({
                data: { primarySource, fallbackSource }
            });
        }
        res.json(settings);
    }
    catch (e) {
        res.status(500).json({ error: 'Failed to update price settings' });
    }
};
exports.updatePriceSettings = updatePriceSettings;
// Add/Update API Key
const setApiKey = async (req, res) => {
    try {
        const { provider, key } = req.body;
        // Upsert by provider
        const apiKey = await prisma.apiKey.upsert({
            where: { provider },
            update: { key },
            create: { provider, key }
        });
        res.json(apiKey);
    }
    catch (e) {
        res.status(500).json({ error: 'Failed to set API key' });
    }
};
exports.setApiKey = setApiKey;
