import { TrendingUp, TrendingDown } from 'lucide-react'
import type { AnalyticsStat } from '../../types'

interface StatCardProps {
  stat: AnalyticsStat
  icon?: React.ReactNode
}

export default function StatCard({ stat, icon }: StatCardProps) {
  return (
    <div className="card p-5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-oil-amber/3 to-transparent pointer-events-none" />
      <div className="flex items-start justify-between mb-4">
        <p className="section-label text-xs">{stat.label}</p>
        {icon && <div className="text-oil-amber/60">{icon}</div>}
      </div>
      <p className="font-display text-3xl text-white stat-glow mb-1">{stat.value}</p>
      <div className={`flex items-center gap-1 text-xs font-mono ${stat.positive ? 'text-oil-green' : 'text-oil-red'}`}>
        {stat.positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {stat.change} from last month
      </div>
    </div>
  )
}
