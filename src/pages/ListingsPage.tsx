import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, LayoutGrid, List, Search, X } from 'lucide-react'
import { PRODUCTS, CATEGORIES } from '../data/mockData'
import ProductCard from '../components/ui/ProductCard'
import type { ProductCategory } from '../types'

const DELIVERY_OPTIONS = ['FOB', 'CIF', 'DAP', 'EXW']
const ORIGINS = ['UAE', 'Saudi Arabia', 'Nigeria', 'Russia', 'Kazakhstan', 'Kuwait']

export default function ListingsPage() {
  const [searchParams] = useSearchParams()
  const [layout, setLayout] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get('category') || 'all'
  )
  const [selectedDelivery, setSelectedDelivery] = useState<string[]>([])
  const [selectedOrigins, setSelectedOrigins] = useState<string[]>([])
  const [searchQ, setSearchQ] = useState(searchParams.get('q') || '')

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchCat = selectedCategory === 'all' || p.category === (selectedCategory as ProductCategory)
      const matchDelivery =
        selectedDelivery.length === 0 ||
        p.suppliers.some(s => selectedDelivery.some(d => s.delivery.includes(d as any)))
      const matchOrigin =
        selectedOrigins.length === 0 ||
        p.suppliers.some(s => selectedOrigins.includes(s.country) || selectedOrigins.includes(s.countryCode))
      const matchSearch =
        !searchQ ||
        p.name.toLowerCase().includes(searchQ.toLowerCase()) ||
        p.suppliers.some(s => s.name.toLowerCase().includes(searchQ.toLowerCase()))
      return matchCat && matchDelivery && matchOrigin && matchSearch
    })
  }, [selectedCategory, selectedDelivery, selectedOrigins, searchQ])

  const toggleDelivery = (d: string) =>
    setSelectedDelivery(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])

  const toggleOrigin = (o: string) =>
    setSelectedOrigins(prev => prev.includes(o) ? prev.filter(x => x !== o) : [...prev, o])

  const activeFilterCount = selectedDelivery.length + selectedOrigins.length

  return (
    <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <p className="section-label mb-1">Marketplace</p>
        <h1 className="font-display text-4xl text-white">PRODUCT LISTINGS</h1>
        <p className="text-oil-steel text-sm mt-1">
          {filtered.length} products from verified global suppliers
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex border border-oil-border flex-1 min-w-[200px] max-w-md">
          <Search size={14} className="text-oil-steel/50 ml-3 self-center shrink-0" />
          <input
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            placeholder="Search product, supplier..."
            className="flex-1 bg-transparent px-3 py-2.5 text-sm text-oil-mist placeholder-oil-steel/40 focus:outline-none"
          />
          {searchQ && (
            <button onClick={() => setSearchQ('')} className="pr-3 text-oil-steel/50 hover:text-oil-mist">
              <X size={13} />
            </button>
          )}
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`btn-outline text-xs px-4 py-2 flex items-center gap-2 ${showFilters ? 'bg-oil-amber text-oil-black border-oil-amber' : ''}`}
        >
          <SlidersHorizontal size={13} /> Filters
          {activeFilterCount > 0 && (
            <span className="bg-oil-amber text-oil-black font-mono text-xs px-1.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div className="flex border border-oil-border">
          <button
            onClick={() => setLayout('grid')}
            className={`px-3 py-2 transition-colors ${layout === 'grid' ? 'bg-oil-amber text-oil-black' : 'text-oil-steel hover:text-oil-mist'}`}
          >
            <LayoutGrid size={15} />
          </button>
          <button
            onClick={() => setLayout('list')}
            className={`px-3 py-2 transition-colors ${layout === 'list' ? 'bg-oil-amber text-oil-black' : 'text-oil-steel hover:text-oil-mist'}`}
          >
            <List size={15} />
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className={`shrink-0 w-56 ${showFilters ? 'block' : 'hidden'} lg:block`}>
          {/* Category */}
          <div className="card p-4 mb-4">
            <p className="section-label mb-3">Category</p>
            <div className="space-y-1">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full text-left px-3 py-2 text-xs font-heading font-medium tracking-wide transition-colors flex items-center justify-between ${
                    selectedCategory === cat.id
                      ? 'bg-oil-amber/10 text-oil-amber border-l-2 border-oil-amber pl-2.5'
                      : 'text-oil-steel hover:text-oil-mist'
                  }`}
                >
                  <span>{cat.icon} {cat.label}</span>
                  <span className="font-mono text-oil-steel/40">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Delivery */}
          <div className="card p-4 mb-4">
            <p className="section-label mb-3">Delivery Type</p>
            <div className="space-y-2">
              {DELIVERY_OPTIONS.map(d => (
                <label key={d} className="flex items-center gap-2 cursor-pointer group">
                  <div
                    onClick={() => toggleDelivery(d)}
                    className={`w-4 h-4 border flex items-center justify-center cursor-pointer transition-colors ${
                      selectedDelivery.includes(d)
                        ? 'bg-oil-amber border-oil-amber'
                        : 'border-oil-border group-hover:border-oil-amber/50'
                    }`}
                  >
                    {selectedDelivery.includes(d) && <div className="w-2 h-2 bg-oil-black" />}
                  </div>
                  <span className="font-mono text-xs text-oil-steel group-hover:text-oil-mist transition-colors">{d}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Origin */}
          <div className="card p-4">
            <p className="section-label mb-3">Country of Origin</p>
            <div className="space-y-2">
              {ORIGINS.map(o => (
                <label key={o} className="flex items-center gap-2 cursor-pointer group">
                  <div
                    onClick={() => toggleOrigin(o)}
                    className={`w-4 h-4 border flex items-center justify-center cursor-pointer transition-colors ${
                      selectedOrigins.includes(o)
                        ? 'bg-oil-amber border-oil-amber'
                        : 'border-oil-border group-hover:border-oil-amber/50'
                    }`}
                  >
                    {selectedOrigins.includes(o) && <div className="w-2 h-2 bg-oil-black" />}
                  </div>
                  <span className="font-mono text-xs text-oil-steel group-hover:text-oil-mist transition-colors">{o}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Products */}
        <main className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="card p-12 text-center">
              <span className="text-4xl block mb-3">🔍</span>
              <p className="font-heading text-oil-mist font-semibold mb-2">No products found</p>
              <p className="text-oil-steel text-sm">Try adjusting your filters or search query.</p>
            </div>
          ) : layout === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map(p => <ProductCard key={p.id} product={p} layout="grid" />)}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(p => <ProductCard key={p.id} product={p} layout="list" />)}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
