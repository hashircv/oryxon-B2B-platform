import { Link } from 'react-router-dom'
import { Star, ShieldCheck, ArrowRight, MessageSquare } from 'lucide-react'
import { SUPPLIERS } from '../../data/mockData'

export default function TopVendors() {
  return (
    <section className="py-16 bg-oil-dark/40 border-y border-oil-border">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="section-label mb-2">Global Network</p>
            <h2 className="font-display text-4xl text-white">TOP VENDORS</h2>
          </div>
          <Link to="/suppliers" className="btn-ghost flex items-center gap-1 text-xs hidden sm:flex">
            All Suppliers <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUPPLIERS.map(supplier => (
            <div key={supplier.id} className="card card-hover p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-oil-dark border border-oil-border flex items-center justify-center text-2xl shrink-0">
                    {supplier.flag}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <p className="font-heading font-semibold text-sm text-oil-mist">{supplier.name}</p>
                      {supplier.verified && <ShieldCheck size={13} className="text-oil-green" />}
                    </div>
                    <p className="text-oil-steel/60 text-xs">{supplier.country}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1 justify-end">
                    <Star size={11} className="text-oil-amber fill-oil-amber" />
                    <span className="font-mono text-sm text-oil-amber">{supplier.rating}</span>
                  </div>
                  <p className="font-mono text-xs text-oil-steel/50">({supplier.reviewCount})</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { label: 'Member Since', value: supplier.memberSince },
                  { label: 'Response', value: supplier.responseTime },
                  { label: 'Total Deals', value: supplier.totalDeals?.toLocaleString() ?? '—' },
                ].map(stat => (
                  <div key={stat.label} className="bg-oil-dark/60 p-2 text-center">
                    <p className="font-mono text-xs text-oil-amber">{stat.value}</p>
                    <p className="text-oil-steel/50 text-xs mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>

              <Link to="/rfq" className="btn-outline text-xs w-full text-center flex items-center justify-center gap-1.5">
                <MessageSquare size={12} /> Send RFQ
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
