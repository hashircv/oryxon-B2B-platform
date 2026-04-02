import { Link } from 'react-router-dom'
import { ArrowRight, Globe, ShieldCheck, Zap } from 'lucide-react'
import { MARKET_PRICES } from '../../data/mockData'
import { formatPrice } from '../../utils/helpers'

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-oil-amber/4 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-orange-800/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-screen-2xl mx-auto px-4 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-px bg-oil-amber" />
              <span className="section-label">Global B2B Oil Marketplace</span>
            </div>

            <h1 className="font-display text-6xl lg:text-8xl text-white leading-none mb-6">
              BUY &amp; SELL
              <span className="block text-oil-amber">OIL GLOBALLY</span>
              <span className="block text-oil-steel/60 text-4xl lg:text-5xl">WITH CONFIDENCE</span>
            </h1>

            <p className="font-body text-oil-steel text-base leading-relaxed mb-8 max-w-md">
              Connect with 4,800+ verified suppliers across 42 countries. Trade crude oil, diesel, LPG, and lubricants with secure RFQ-based negotiation.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link to="/rfq" className="btn-primary flex items-center gap-2 text-sm px-6 py-3">
                <Globe size={15} />
                Get Quotes Now
                <ArrowRight size={14} />
              </Link>
              <Link to="/listings" className="btn-outline flex items-center gap-2 text-sm px-6 py-3">
                Browse Products
              </Link>
            </div>

            <div className="flex flex-wrap gap-5">
              {[
                { icon: <ShieldCheck size={14} />, text: '4,800+ Verified Suppliers' },
                { icon: <Globe size={14} />, text: '42 Countries' },
                { icon: <Zap size={14} />, text: '$12B+ Trade Volume' },
              ].map(b => (
                <div key={b.text} className="flex items-center gap-2 text-xs text-oil-steel">
                  <span className="text-oil-amber">{b.icon}</span>
                  <span className="font-heading tracking-wide">{b.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="card amber-glow">
              <div className="px-5 py-4 border-b border-oil-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-oil-green rounded-full animate-pulse-slow" />
                  <span className="font-heading font-semibold text-xs tracking-widest uppercase text-oil-mist">Live Market Prices</span>
                </div>
                <span className="font-mono text-xs text-oil-steel/50">Updated 2m ago</span>
              </div>
              <div className="divide-y divide-oil-border/50">
                {MARKET_PRICES.slice(0, 6).map((item) => (
                  <div key={item.code} className="px-5 py-3 flex items-center justify-between hover:bg-oil-dark/40 transition-colors">
                    <div>
                      <p className="font-heading font-semibold text-sm text-oil-mist">{item.name}</p>
                      <p className="font-mono text-xs text-oil-steel/50">{item.code}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm text-oil-amber font-semibold">
                        ${formatPrice(item.price)}
                        <span className="text-oil-steel/50 text-xs ml-0.5">{item.unit}</span>
                      </p>
                      <p className={`font-mono text-xs ${item.change >= 0 ? 'text-oil-green' : 'text-oil-red'}`}>
                        {item.change >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 border-t border-oil-border">
                <Link to="/listings" className="font-heading text-xs tracking-widest uppercase text-oil-amber/70 hover:text-oil-amber transition-colors flex items-center gap-1">
                  View all products <ArrowRight size={11} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
