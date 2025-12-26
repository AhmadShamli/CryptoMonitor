"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriceService = void 0;
const axios_1 = __importDefault(require("axios"));
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const CACHE_DURATION_MS = 5 * 60 * 1000; // 5 minutes
class PriceService {
    static async getPrices(ids) {
        const prices = {};
        const idsToFetch = [];
        // 1. Check Cache
        for (const id of ids) {
            const cached = await prisma.price.findUnique({ where: { coingeckoId: id } });
            if (cached && (new Date().getTime() - cached.updatedAt.getTime() < CACHE_DURATION_MS)) {
                prices[id] = cached.priceUsd;
            }
            else {
                idsToFetch.push(id);
            }
        }
        // 2. Fetch missing
        if (idsToFetch.length > 0) {
            // Fetch Settings
            const settings = await prisma.priceSettings.findFirst() || { primarySource: 'coingecko', fallbackSource: null };
            // Try Primary
            let success = await this.fetchFromProvider(settings.primarySource, idsToFetch, prices);
            // Try Fallback if needed
            if (!success && settings.fallbackSource && settings.fallbackSource !== settings.primarySource) {
                console.log(`Primary source ${settings.primarySource} failed. Trying fallback ${settings.fallbackSource}...`);
                success = await this.fetchFromProvider(settings.fallbackSource, idsToFetch, prices);
            }
        }
        return prices;
    }
    static async fetchFromProvider(provider, ids, pricesRef) {
        try {
            const apiKeyObj = await prisma.apiKey.findUnique({ where: { provider } });
            const apiKey = apiKeyObj?.key;
            if (provider === 'coingecko') {
                const joinedIds = ids.join(',');
                let url = `https://api.coingecko.com/api/v3/simple/price?ids=${joinedIds}&vs_currencies=usd`;
                const headers = {};
                if (apiKey) {
                    // Pro API uses specific domain usually, but some keys work on public?
                    // Just adding header for demonstration.
                    headers['x-cg-demo-api-key'] = apiKey;
                }
                const response = await axios_1.default.get(url, { headers });
                let foundAny = false;
                for (const id of ids) {
                    const price = response.data[id]?.usd;
                    if (price) {
                        pricesRef[id] = price;
                        await this.cachePrice(id, price);
                        foundAny = true;
                    }
                }
                return foundAny;
            }
            if (provider === 'coinmarketcap') {
                // Stub for CMC
                console.log("CMC Fetching not fully implemented (requires mapping)");
                return false;
            }
            return false;
        }
        catch (e) {
            console.error(`Error fetching from ${provider}:`, e);
            return false;
        }
    }
    static async cachePrice(id, price) {
        await prisma.price.upsert({
            where: { coingeckoId: id },
            update: { priceUsd: price, updatedAt: new Date() },
            create: { symbol: id, coingeckoId: id, priceUsd: price }
        });
    }
}
exports.PriceService = PriceService;
