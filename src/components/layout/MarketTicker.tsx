import { MARKET_PRICES } from '../../data/mockData'
import { formatPrice } from '../../utils/helpers'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function MarketTicker() {
  const doubled = [...MARKET_PRICES, ...MARKET_PRICES]

  return (
    <div className="bg-oil-dark border-b border-oil-border/50 py-2 overflow-hidden">
      <div className="ticker-wrap">
        <div className="ticker-content">
          {doubled.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 mx-6">
              <span className="font-mono text-xs text-oil-steel/60 tracking-wider">{item.code}</span>
              <span className="font-heading font-semibold text-sm text-oil-mist">{item.name}</span>
              <span className="font-mono text-sm font-medium text-oil-amber">
                ${formatPrice(item.price)}
                <span className="text-oil-steel/60 text-xs ml-0.5">{item.unit}</span>
              </span>
              <span className={`flex items-center gap-0.5 font-mono text-xs ${item.change >= 0 ? 'text-oil-green' : 'text-oil-red'}`}>
                {item.change >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {item.change >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
              </span>
              <span className="text-oil-border mx-2">|</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
