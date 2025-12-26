"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addAddress = exports.getAddresses = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Get addresses with crypto info and tags
const getAddresses = async (req, res) => {
    try {
        const addresses = await prisma.address.findMany({
            include: {
                crypto: true,
                balances: { orderBy: { updatedAt: 'desc' }, take: 1 },
                tags: true
            },
        });
        res.json(addresses);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch addresses' });
    }
};
exports.getAddresses = getAddresses;
const addAddress = async (req, res) => {
    try {
        const { address, label, cryptoId, tags } = req.body; // tags: ["tag1", "tag2"]
        const tagConnectOrCreate = tags && Array.isArray(tags) ? tags.map((tagName) => ({
            where: { name: tagName },
            create: { name: tagName }
        })) : [];
        const newAddress = await prisma.address.create({
            data: {
                address,
                label,
                cryptoId: Number(cryptoId),
                tags: {
                    connectOrCreate: tagConnectOrCreate
                }
            },
            include: { tags: true }
        });
        // Trigger initial balance check?
        res.status(201).json(newAddress);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to add address' });
    }
};
exports.addAddress = addAddress;
