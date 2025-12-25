import { ArrowUpRight } from 'lucide-react';

interface Asset {
    id: number;
    symbol: string;
    name: string;
    balance: string;
    valueUsd: number;
    price: number;
    address: string;
    tags?: { id: number, name: string, color?: string }[];
}

const AssetList = ({ assets, onTagClick }: { assets: Asset[], onTagClick?: (tag: string) => void }) => {
    return (
        <div className="bg-surface border border-white/5 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="font-semibold text-lg">Portfolio Assets</h3>
                <button className="text-sm text-primary hover:text-accent transition-colors flex items-center gap-1">
                    View All <ArrowUpRight size={14} />
                </button>
            </div>
            <div className="divide-y divide-white/5">
                {assets.map((asset) => (
                    <div key={`${asset.symbol}-${asset.id}`} className="p-4 hover:bg-white/5 transition-colors flex items-center justify-between group">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center font-bold text-lg text-primary">
                                {asset.symbol[0]}
                            </div>
                            <div>
                                <div className="font-medium text-white flex items-center gap-2">
                                    {asset.name}
                                    {asset.tags && asset.tags.map(tag => (
                                        <span
                                            key={tag.id}
                                            onClick={(e) => { e.stopPropagation(); onTagClick && onTagClick(tag.name); }}
                                            className="text-[10px] px-2 py-0.5 bg-white/10 rounded-full text-muted hover:bg-primary/20 hover:text-primary cursor-pointer transition-colors"
                                        >
                                            #{tag.name}
                                        </span>
                                    ))}
                                </div>
                                <div className="text-xs text-muted font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                                    {asset.address.slice(0, 6)}...{asset.address.slice(-4)}
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="font-medium text-white">
                                ${asset.valueUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>
                            <div className="text-sm text-muted">
                                {Number(asset.balance).toFixed(4)} {asset.symbol}
                            </div>
                        </div>
                    </div>
                ))}
                {assets.length === 0 && (
                    <div className="p-8 text-center text-muted">
                        No assets found. Add an address to start monitoring.
                    </div>
                )}
            </div>
        </div>
    );
};

export default AssetList;
