import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get addresses with crypto info and tags
export const getAddresses = async (req: Request, res: Response) => {
    try {
        const addresses = await prisma.address.findMany({
            include: {
                crypto: true,
                balances: { orderBy: { updatedAt: 'desc' }, take: 1 },
                tags: true
            },
        });
        res.json(addresses);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch addresses' });
    }
};

export const addAddress = async (req: Request, res: Response) => {
    try {
        const { address, label, cryptoId, tags } = req.body; // tags: ["tag1", "tag2"]

        const tagConnectOrCreate = tags && Array.isArray(tags) ? tags.map((tagName: string) => ({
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
    } catch (error) {
        res.status(500).json({ error: 'Failed to add address' });
    }
};
