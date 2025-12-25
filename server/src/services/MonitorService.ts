import { PrismaClient } from '@prisma/client';
import { EvmRpcConnector } from '../connectors/EvmRpcConnector';
import { PriceService } from './PriceService';

const prisma = new PrismaClient();

export class MonitorService {
    static async updateAllBalances() {
        console.log('Starting balance update...');
        try {
            const addresses = await prisma.address.findMany({ include: { crypto: true } });

            for (const addr of addresses) {
                try {
                    if (!addr.crypto.rpcUrl) {
                        console.log(`Skipping ${addr.address}: No RPC URL for ${addr.crypto.name}`);
                        continue;
                    }

                    let rawBalance = '0';
                    let amount = '0';

                    // Explicit type check for cryptoType if needed, but string comparison is fine
                    if (addr.crypto.type === 'NATIVE') {
                        rawBalance = await EvmRpcConnector.getNativeBalance(addr.address, addr.crypto.rpcUrl);
                    } else if (addr.crypto.type === 'TOKEN' && addr.crypto.contractAddress) {
                        rawBalance = await EvmRpcConnector.getTokenBalance(addr.address, addr.crypto.contractAddress, addr.crypto.rpcUrl);
                    }

                    // Convert hex to string decimal
                    const decimals = addr.crypto.decimals;
                    const valueBigInt = BigInt(rawBalance);
                    const divisor = BigInt(10) ** BigInt(decimals);

                    const integerPart = valueBigInt / divisor;
                    const remainder = valueBigInt % divisor;
                    const remainderStr = remainder.toString().padStart(decimals, '0');
                    amount = `${integerPart}.${remainderStr}`;

                    // Update Balance
                    await prisma.balance.create({
                        data: {
                            addressId: addr.id,
                            cryptoId: addr.crypto.id,
                            amount: amount,
                            rawBalance: rawBalance.toString()
                        }
                    });

                    console.log(`Updated ${addr.address} (${addr.crypto.symbol}): ${amount}`);

                } catch (e) {
                    console.error(`Failed to update ${addr.address}:`, e);
                }
            }

            // Update prices
            const cryptos = await prisma.crypto.findMany();
            const coingeckoIds = cryptos
                .map((c: { coingeckoId: string | null }) => c.coingeckoId)
                .filter((id: string | null): id is string => id !== null);

            if (coingeckoIds.length > 0) {
                await PriceService.getPrices(coingeckoIds);
            }

        } catch (err) {
            console.error("Monitor loop error:", err);
        }
        console.log('Balance update complete.');
    }

    static start(intervalMs: number = 300000) {
        this.updateAllBalances(); // Initial run
        setInterval(() => this.updateAllBalances(), intervalMs);
    }
}
