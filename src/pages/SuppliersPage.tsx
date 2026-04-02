import { useState } from 'react'
import { Star, ShieldCheck, MessageSquare, Search } from 'lucide-react'
import { SUPPLIERS } from '../data/mockData'
import { Link } from 'react-router-dom'

const COUNTRIES = ['All Countries', 'UAE', 'Saudi Arabia', 'Nigeria', 'Russia', 'Kazakhstan', 'Kuwait']

export default function SuppliersPage() {
  const [search, setSearch] = useState('')
  const [country, setCountry] = useState('All Countries')

  const filtered = SUPPLIERS.filter(s => {
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase())
    const matchCountry = country === 'All Countries' || s.country.includes(country) || s.countryCode === country
    return matchSearch && matchCountry
  })

  return (
    <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-10">
      <div className="mb-8">
        <p className="section-label mb-1">Network</p>
        <h1 className="font-display text-5xl text-white">GLOBAL SUPPLIERS</h1>
        <p className="text-oil-steel text-sm mt-1">4,800+ verified suppliers across 42 countries</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex border border-oil-border">
          <Search size={14} className="text-oil-steel/50 ml-3 self-center" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search supplier..."
            className="bg-transparent px-3 py-2.5 text-sm text-oil-mist placeholder-oil-steel/40 focus:outline-none min-w-[200px]"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {COUNTRIES.map(c => (
            <button
              key={c}
              onClick={() => setCountry(c)}
              className={`font-heading text-xs px-3 py-2 tracking-wide uppercase border transition-colors ${country === c ? 'bg-oil-amber text-oil-black border-oil-amber' : 'border-oil-border text-oil-steel hover:border-oil-amber/40 hover:text-oil-mist'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(supplier => (
          <div key={supplier.id} className="card card-hover p-6">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-16 h-16 bg-oil-dark border border-oil-border flex items-center justify-center text-4xl shrink-0">
                {supplier.flag}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1.5 mb-1">
                  <h3 className="font-heading font-bold text-base text-oil-mist">{supplier.name}</h3>
                  {supplier.verified && <ShieldCheck size={14} className="text-oil-green shrink-0" />}
                </div>
                <p className="text-oil-steel/60 text-xs mb-2">{supplier.country}</p>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={11} className={i <= Math.round(supplier.rating) ? 'text-oil-amber fill-oil-amber' : 'text-oil-border'} />
                  ))}
                  <span className="font-mono text-xs text-oil-amber ml-1">{supplier.rating}</span>
                  <span className="text-oil-steel/40 text-xs">({supplier.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-5">
              {[
                { label: 'Member', value: `'${supplier.memberSince.slice(2)}` },
                { label: 'Response', value: supplier.responseTime },
                { label: 'Deals', value: supplier.totalDeals?.toLocaleString() ?? '—' },
              ].map(s => (
                <div key={s.label} className="bg-oil-dark/60 p-2.5 text-center border border-oil-border/40">
                  <p className="font-mono text-xs text-oil-amber font-semibold">{s.value}</p>
                  <p className="text-oil-steel/50 text-xs mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Link to="/rfq" className="btn-primary text-xs flex-1 text-center flex items-center justify-center gap-1.5 py-2">
                <MessageSquare size={12} /> Send RFQ
              </Link>
              <Link to="/listings" className="btn-outline text-xs px-4 py-2">Products</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
