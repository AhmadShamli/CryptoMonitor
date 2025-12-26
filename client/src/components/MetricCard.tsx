import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
    title: string;
    value: string;
    icon: LucideIcon;
    trend?: string;
    trendUp?: boolean;
}

const MetricCard = ({ title, value, icon: Icon, trend, trendUp }: MetricCardProps) => {
    return (
        <div className="bg-surface border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-white/10 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icon size={64} />
            </div>
            <div className="flex items-center gap-3 mb-2 text-muted uppercase text-xs font-semibold tracking-wider">
                <div className="p-2 bg-background rounded-lg">
                    <Icon size={16} className="text-primary" />
                </div>
                {title}
            </div>
            <div className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                {value}
            </div>
            {trend && (
                <div className={`text-sm mt-2 ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
                    {trend}
                </div>
            )}
        </div>
    );
};

export default MetricCard;
