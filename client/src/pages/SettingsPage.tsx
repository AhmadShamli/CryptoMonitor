import { useState, useEffect } from 'react';
import { ArrowLeft, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const SettingsPage = () => {
    const [settings, setSettings] = useState({ primarySource: 'coingecko', fallbackSource: '' });
    const [keyForms, setKeyForms] = useState({ coingecko: '', coinmarketcap: '' });
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await api.get('/settings');
            if (res.data.settings) {
                setSettings({
                    primarySource: res.data.settings.primarySource,
                    fallbackSource: res.data.settings.fallbackSource || ''
                });
            }
            if (res.data.apiKeys) {
                const keys = res.data.apiKeys;
                const newForms = { ...keyForms };
                keys.forEach((k: any) => {
                    if (k.provider === 'coingecko') newForms.coingecko = k.key;
                    if (k.provider === 'coinmarketcap') newForms.coinmarketcap = k.key;
                });
                setKeyForms(newForms);
            }
        } catch (e) { console.error(e); }
    };

    const saveSettings = async () => {
        try {
            await api.post('/settings/price', settings);
            setMessage('Settings saved.');
        } catch (e) {
            setMessage('Error saving settings.');
        }
    };

    const saveKey = async (provider: string) => {
        try {
            const key = (keyForms as any)[provider];
            await api.post('/settings/p/apikey', { provider, key });
            setMessage(`Saved key for ${provider}`);
        } catch (e) {
            setMessage(`Error saving key for ${provider}`);
        }
    };

    return (
        <div className="min-h-screen bg-background text-text p-6 md:p-12">
            <div className="max-w-4xl mx-auto">
                <header className="flex items-center gap-4 mb-8">
                    <Link to="/" className="p-2 bg-surface hover:bg-white/5 rounded-lg border border-white/10 transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <Settings size={28} /> Settings
                    </h1>
                </header>

                {message && (
                    <div className="bg-primary/10 border border-primary/50 text-text p-4 rounded-xl mb-8">
                        {message}
                    </div>
                )}

                <div className="space-y-8">
                    {/* Source Priority */}
                    <div className="bg-surface border border-white/5 rounded-2xl p-6">
                        <h2 className="text-xl font-semibold mb-4">Price Source Priority</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm text-muted mb-2">Primary Source</label>
                                <select
                                    className="w-full bg-background/50 border border-white/10 rounded-lg p-3"
                                    value={settings.primarySource}
                                    onChange={e => setSettings({ ...settings, primarySource: e.target.value })}
                                >
                                    <option value="coingecko">CoinGecko</option>
                                    <option value="coinmarketcap">CoinMarketCap</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm text-muted mb-2">Fallback Source (Optional)</label>
                                <select
                                    className="w-full bg-background/50 border border-white/10 rounded-lg p-3"
                                    value={settings.fallbackSource}
                                    onChange={e => setSettings({ ...settings, fallbackSource: e.target.value })}
                                >
                                    <option value="">None</option>
                                    <option value="coingecko">CoinGecko</option>
                                    <option value="coinmarketcap">CoinMarketCap</option>
                                </select>
                            </div>
                        </div>
                        <button onClick={saveSettings} className="mt-4 bg-primary text-white px-4 py-2 rounded-lg">Save Config</button>
                    </div>

                    {/* API Keys */}
                    <div className="bg-surface border border-white/5 rounded-2xl p-6">
                        <h2 className="text-xl font-semibold mb-4">API Keys</h2>

                        <div className="mb-6">
                            <label className="block text-sm text-muted mb-2">CoinGecko API Key (Demo/Pro)</label>
                            <div className="flex gap-2">
                                <input
                                    type="password"
                                    className="flex-1 bg-background/50 border border-white/10 rounded-lg p-3"
                                    value={keyForms.coingecko}
                                    onChange={e => setKeyForms({ ...keyForms, coingecko: e.target.value })}
                                    placeholder="x-cg-demo-api-key..."
                                />
                                <button onClick={() => saveKey('coingecko')} className="bg-surface border border-white/10 px-4 rounded-lg hover:bg-white/5">Save</button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-muted mb-2">CoinMarketCap API Key</label>
                            <div className="flex gap-2">
                                <input
                                    type="password"
                                    className="flex-1 bg-background/50 border border-white/10 rounded-lg p-3"
                                    value={keyForms.coinmarketcap}
                                    onChange={e => setKeyForms({ ...keyForms, coinmarketcap: e.target.value })}
                                    placeholder="CMC Key..."
                                />
                                <button onClick={() => saveKey('coinmarketcap')} className="bg-surface border border-white/10 px-4 rounded-lg hover:bg-white/5">Save</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
