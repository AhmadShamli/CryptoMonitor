import { useState, useEffect } from 'react';
import { ArrowLeft, Save, Plus } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

interface Crypto {
    id: number;
    symbol: string;
    name: string;
}

const ManagePage = () => {
    const navigate = useNavigate();
    const [cryptos, setCryptos] = useState<Crypto[]>([]);

    // Forms
    const [cryptoForm, setCryptoForm] = useState({
        symbol: '', name: '', type: 'NATIVE', network: 'ethereum', rpcUrl: '', contractAddress: '', coingeckoId: ''
    });
    const [addressForm, setAddressForm] = useState({
        address: '', label: '', cryptoId: ''
    });
    const [addressTags, setAddressTags] = useState('');

    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchCryptos();
    }, []);

    const fetchCryptos = async () => {
        try {
            const res = await api.get<Crypto[]>('/cryptos');
            setCryptos(res.data);
        } catch (e) { console.error(e); }
    };

    const handleAddCrypto = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/cryptos', cryptoForm);
            setMessage('Crypto added successfully!');
            fetchCryptos();
            setCryptoForm({ symbol: '', name: '', type: 'NATIVE', network: 'ethereum', rpcUrl: '', contractAddress: '', coingeckoId: '' });
        } catch (e: any) {
            setMessage('Error adding crypto: ' + e.response?.data?.error);
        }
    };

    const handleAddAddress = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const tags = addressTags.split(',').map(t => t.trim()).filter(t => t);
            await api.post('/addresses', { ...addressForm, tags });
            setMessage('Address added successfully!');
            setAddressForm({ address: '', label: '', cryptoId: '' });
            setAddressTags('');
        } catch (e: any) {
            setMessage('Error adding address: ' + e.response?.data?.error);
        }
    };

    return (
        <div className="min-h-screen bg-background text-text p-6 md:p-12">
            <div className="max-w-4xl mx-auto">
                <header className="flex items-center gap-4 mb-8">
                    <Link to="/" className="p-2 bg-surface hover:bg-white/5 rounded-lg border border-white/10 transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <h1 className="text-3xl font-bold">Manage Assets</h1>
                </header>

                {message && (
                    <div className="bg-primary/10 border border-primary/50 text-primary p-4 rounded-xl mb-8">
                        {message}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Add Crypto Section */}
                    <div className="bg-surface border border-white/5 rounded-2xl p-6">
                        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                            <Plus size={20} className="text-primary" /> Add Cryptocurrency
                        </h2>
                        <form onSubmit={handleAddCrypto} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    placeholder="Symbol (e.g. ETH)"
                                    className="bg-background/50 border border-white/10 rounded-lg p-3 outline-none focus:border-primary"
                                    value={cryptoForm.symbol} onChange={e => setCryptoForm({ ...cryptoForm, symbol: e.target.value })} required
                                />
                                <input
                                    placeholder="Name (e.g. Ethereum)"
                                    className="bg-background/50 border border-white/10 rounded-lg p-3 outline-none focus:border-primary"
                                    value={cryptoForm.name} onChange={e => setCryptoForm({ ...cryptoForm, name: e.target.value })} required
                                />
                            </div>
                            <select
                                className="w-full bg-background/50 border border-white/10 rounded-lg p-3 outline-none focus:border-primary"
                                value={cryptoForm.type} onChange={e => setCryptoForm({ ...cryptoForm, type: e.target.value })}
                            >
                                <option value="NATIVE">Native Coin</option>
                                <option value="TOKEN">Token (ERC20/BEP20)</option>
                            </select>

                            <input
                                placeholder="RPC URL (Optional)"
                                className="w-full bg-background/50 border border-white/10 rounded-lg p-3 outline-none focus:border-primary"
                                value={cryptoForm.rpcUrl} onChange={e => setCryptoForm({ ...cryptoForm, rpcUrl: e.target.value })}
                            />

                            {cryptoForm.type === 'TOKEN' && (
                                <input
                                    placeholder="Contract Address"
                                    className="w-full bg-background/50 border border-white/10 rounded-lg p-3 outline-none focus:border-primary"
                                    value={cryptoForm.contractAddress} onChange={e => setCryptoForm({ ...cryptoForm, contractAddress: e.target.value })}
                                />
                            )}

                            <input
                                placeholder="CoinGecko ID (for prices, e.g. ethereum)"
                                className="w-full bg-background/50 border border-white/10 rounded-lg p-3 outline-none focus:border-primary"
                                value={cryptoForm.coingeckoId} onChange={e => setCryptoForm({ ...cryptoForm, coingeckoId: e.target.value })}
                            />

                            <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-lg mt-4 flex justify-center items-center gap-2">
                                <Save size={18} /> Save Crypto
                            </button>
                        </form>
                    </div>

                    {/* Add Address Section */}
                    <div className="bg-surface border border-white/5 rounded-2xl p-6">
                        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                            <Plus size={20} className="text-accent" /> Add Wallet Address
                        </h2>
                        <form onSubmit={handleAddAddress} className="space-y-4">
                            <select
                                className="w-full bg-background/50 border border-white/10 rounded-lg p-3 outline-none focus:border-primary"
                                value={addressForm.cryptoId} onChange={e => setAddressForm({ ...addressForm, cryptoId: e.target.value })}
                                required
                            >
                                <option value="">Select Crypto</option>
                                {cryptos.map(c => <option key={c.id} value={c.id}>{c.name} ({c.symbol})</option>)}
                            </select>

                            <input
                                placeholder="Wallet Address"
                                className="w-full bg-background/50 border border-white/10 rounded-lg p-3 outline-none focus:border-primary"
                                value={addressForm.address} onChange={e => setAddressForm({ ...addressForm, address: e.target.value })}
                                required
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    placeholder="Label (Optional)"
                                    className="w-full bg-background/50 border border-white/10 rounded-lg p-3 outline-none focus:border-primary"
                                    value={addressForm.label} onChange={e => setAddressForm({ ...addressForm, label: e.target.value })}
                                />
                                <input
                                    placeholder="Tags (comma separated)"
                                    className="w-full bg-background/50 border border-white/10 rounded-lg p-3 outline-none focus:border-primary"
                                    value={addressTags} onChange={e => setAddressTags(e.target.value)}
                                />
                            </div>

                            <button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 rounded-lg mt-4 flex justify-center items-center gap-2">
                                <Save size={18} /> Save Address
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManagePage;
