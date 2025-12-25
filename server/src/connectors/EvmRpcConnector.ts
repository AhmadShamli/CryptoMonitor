import axios from 'axios';

export class EvmRpcConnector {
    static async getNativeBalance(address: string, rpcUrl: string): Promise<string> {
        try {
            const response = await axios.post(rpcUrl, {
                jsonrpc: '2.0',
                method: 'eth_getBalance',
                params: [address, 'latest'],
                id: 1,
            });

            if (response.data.error) {
                throw new Error(response.data.error.message);
            }

            return response.data.result; // Hex string
        } catch (error) {
            console.error('RPC Error (Native):', error);
            throw error;
        }
    }

    static async getTokenBalance(address: string, contractAddress: string, rpcUrl: string): Promise<string> {
        try {
            // balanceOf(address) signature: 0x70a08231
            // address padded to 32 bytes
            const cleanAddress = address.replace('0x', '');
            const paddedAddress = cleanAddress.padStart(64, '0');
            const data = `0x70a08231${paddedAddress}`;

            const response = await axios.post(rpcUrl, {
                jsonrpc: '2.0',
                method: 'eth_call',
                params: [
                    {
                        to: contractAddress,
                        data: data,
                    },
                    'latest',
                ],
                id: 1,
            });

            if (response.data.error) {
                throw new Error(response.data.error.message);
            }

            return response.data.result; // Hex string
        } catch (error) {
            console.error('RPC Error (Token):', error);
            throw error;
        }
    }
}
