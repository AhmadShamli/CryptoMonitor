import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, RefreshCw, Plus, Settings as SettingsIcon, Tag, X } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import AssetList from '../components/AssetList';
import api from '../api/axios';

interface AddressData {
    id: number;
    address: string;
    crypto: {
        symbol: string;
        name: string;
        coingeckoId: string | null;
    };
    balances: { amount: string }[];
    tags: { id: number, name: string }[];
}

interface PriceData {
    coingeckoId: string;
    priceUsd: number;
}

const Dashboard = () => {
    const [addresses, setAddresses] = useState<AddressData[]>([]);
    const [prices, setPrices] = useState<PriceData[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTag, setActiveTag] = useState<string | null>(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [addrRes, priceRes] = await Promise.all([
                api.get<AddressData[]>('/addresses'),
                api.get<PriceData[]>('/prices')
            ]);
            setAddresses(addrRes.data);
            setPrices(priceRes.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const refreshPrices = async () => {
        try {
            await api.post('/prices/refresh');
            fetchData();
        } catch (e) {
            console.error(e);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    // Filter addresses based on tag
    const filteredAddresses = activeTag
        ? addresses.filter(a => a.tags.some(t => t.name === activeTag))
        : addresses;

    // Process data for UI
    let totalBalanceUsd = 0;
    const processedAssets = filteredAddresses.map(addr => {
        const balance = addr.balances.length > 0 ? addr.balances[0].amount : '0';
        const priceObj = prices.find(p => p.coingeckoId === addr.crypto.coingeckoId);
        const price = priceObj ? priceObj.priceUsd : 0;
        const valueUsd = parseFloat(balance) * price;
        totalBalanceUsd += valueUsd;

        return {
            id: addr.id,
            symbol: addr.crypto.symbol,
            name: addr.crypto.name,
            balance,
            valueUsd,
            price,
            address: addr.address,
            tags: addr.tags
        };
    });

    // Collect all unique tags
    const allTags = Array.from(new Set(addresses.flatMap(a => a.tags.map(t => t.name))));

    return (
        <div className="min-h-screen bg-background text-text p-6 md:p-12 relative">
            {/* Background */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/5 to-transparent z-0 pointer-events-none"></div>

            <div className="relative z-10 max-w-6xl mx-auto">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            CryptoMonitor
                        </h1>
                        <p className="text-muted">Overview</p>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={refreshPrices} className="p-2 bg-surface hover:bg-white/5 border border-white/10 rounded-lg transition-colors" title="Refresh Prices">
                            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                        </button>
                        <Link to="/manage" className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium flex items-center gap-2 transition-colors">
                            <Plus size={18} /> Add Asset
                        </Link>
                        <Link to="/settings" className="p-2 bg-surface hover:bg-white/5 border border-white/10 rounded-lg transition-colors" title="Settings">
                            <SettingsIcon size={20} />
                        </Link>
                        <button
                            onClick={() => { localStorage.removeItem('token'); window.location.reload(); }}
                            className="px-4 py-2 bg-surface hover:bg-white/5 border border-white/10 rounded-lg font-medium transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </header>

                {/* Tags Filter Bar */}
                <div className="mb-8 flex flex-wrap gap-2 items-center">
                    <span className="text-sm text-muted flex items-center gap-1 mr-2">
                        <Tag size={14} /> Filter:
                    </span>
                    <button
                        onClick={() => setActiveTag(null)}
                        className={`px-3 py-1 rounded-full text-sm transition-colors border ${!activeTag ? 'bg-primary text-white border-primary' : 'bg-surface border-white/10 hover:bg-white/5'}`}
                    >
                        All
                    </button>
                    {allTags.map(tag => (
                        <button
                            key={tag}
                            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
                            className={`px-3 py-1 rounded-full text-sm transition-colors border ${tag === activeTag ? 'bg-primary text-white border-primary' : 'bg-surface border-white/10 hover:bg-white/5'}`}
                        >
                            #{tag}
                        </button>
                    ))}
                    {activeTag && (
                        <button onClick={() => setActiveTag(null)} className="ml-2 text-muted hover:text-white">
                            <X size={16} />
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <MetricCard
                        title="Total Balance"
                        value={`$${totalBalanceUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                        icon={Wallet}
                        trend="+2.5% (24h)"
                        trendUp={true}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <AssetList assets={processedAssets} onTagClick={setActiveTag} />
                    </div>
                    <div>
                        <div className="bg-surface border border-white/5 rounded-2xl p-6 h-full min-h-[300px] flex items-center justify-center text-muted">
                            Chart Coming Soon
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
