import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getCryptos = async (req: Request, res: Response) => {
    try {
        const cryptos = await prisma.crypto.findMany();
        res.json(cryptos);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch cryptos' });
    }
};

export const addCrypto = async (req: Request, res: Response) => {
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
    } catch (error) {
        res.status(500).json({ error: 'Failed to create crypto' });
    }
};
