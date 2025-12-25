import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { PriceService } from '../services/PriceService';

const prisma = new PrismaClient();

export const getPrices = async (req: Request, res: Response) => {
    try {
        const prices = await prisma.price.findMany();
        // Convert to map for easy frontend lookup? Or just return list.
        // Let's return list.
        res.json(prices);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch prices' });
    }
};

export const refreshPrices = async (req: Request, res: Response) => {
    try {
        const cryptos = await prisma.crypto.findMany();
        const ids = cryptos.map(c => c.coingeckoId).filter(id => id);
        if (ids.length > 0) {
            await PriceService.getPrices(ids as string[]);
        }
        res.json({ message: 'Prices refreshed' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to refresh prices' });
    }
}
