"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvmRpcConnector = void 0;
const axios_1 = __importDefault(require("axios"));
class EvmRpcConnector {
    static async getNativeBalance(address, rpcUrl) {
        try {
            const response = await axios_1.default.post(rpcUrl, {
                jsonrpc: '2.0',
                method: 'eth_getBalance',
                params: [address, 'latest'],
                id: 1,
            });
            if (response.data.error) {
                throw new Error(response.data.error.message);
            }
            return response.data.result; // Hex string
        }
        catch (error) {
            console.error('RPC Error (Native):', error);
            throw error;
        }
    }
    static async getTokenBalance(address, contractAddress, rpcUrl) {
        try {
            // balanceOf(address) signature: 0x70a08231
            // address padded to 32 bytes
            const cleanAddress = address.replace('0x', '');
            const paddedAddress = cleanAddress.padStart(64, '0');
            const data = `0x70a08231${paddedAddress}`;
            const response = await axios_1.default.post(rpcUrl, {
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
        }
        catch (error) {
            console.error('RPC Error (Token):', error);
            throw error;
        }
    }
}
exports.EvmRpcConnector = EvmRpcConnector;
