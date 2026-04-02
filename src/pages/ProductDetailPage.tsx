import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Star, ShieldCheck, ArrowLeft, CheckCircle, Download, Check } from 'lucide-react'
import { PRODUCTS } from '../data/mockData'
import { getCategoryColor, getCategoryLabel } from '../utils/helpers'
import type { ProductSupplier } from '../types'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = PRODUCTS.find(p => p.id === id) ?? PRODUCTS[0]
  const [selected, setSelected] = useState<ProductSupplier[]>([])

  const catColor = getCategoryColor(product.category)

  function toggleSupplier(supplier: ProductSupplier) {
    setSelected(prev =>
      prev.find(s => s.id === supplier.id)
        ? prev.filter(s => s.id !== supplier.id)
        : [...prev, supplier]
    )
  }

  function selectAll() {
    setSelected([...product.suppliers])
  }

  function isSelected(id: string) {
    return selected.some(s => s.id === id)
  }

  function handleRequestQuote() {
    navigate('/rfq', {
      state: {
        productId: product.id,
        productName: product.name,
        category: getCategoryLabel(product.category),
        selectedSuppliers: selected,
      },
    })
  }

  const categoryIcon: Record<string, string> = {
    'crude-oil': '🛢️', diesel: '⛽', petrol: '🔥', lpg: '💨', lubricants: '🧴',
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-8">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-oil-steel hover:text-oil-mist text-xs font-heading tracking-wider uppercase mb-6 transition-colors"
      >
        <ArrowLeft size={13} /> Back to Listings
      </button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* ── LEFT COLUMN ── */}
        <div className="lg:col-span-2 space-y-4">

          {/* Product header */}
          <div className="card p-6">
            <div className="flex items-start gap-4 mb-5">
              <span className="text-5xl">{categoryIcon[product.category] ?? '📦'}</span>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`badge border ${catColor}`}>{getCategoryLabel(product.category)}</span>
                  {product.featured && <span className="badge badge-amber">Featured</span>}
                  {product.tags?.map(t => (
                    <span key={t} className="badge badge-steel">{t}</span>
                  ))}
                </div>
                <h1 className="font-heading font-bold text-2xl text-oil-mist">{product.name}</h1>
                <p className="text-oil-steel text-sm mt-1">
                  {product.suppliers.length} verified supplier{product.suppliers.length > 1 ? 's' : ''} available
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 bg-oil-dark/60 border border-oil-border/50">
              <div>
                <p className="section-label text-xs mb-1">Suppliers</p>
                <p className="font-heading font-bold text-lg text-oil-amber">{product.suppliers.length} Available</p>
              </div>
              <div>
                <p className="section-label text-xs mb-1">Min MOQ</p>
                <p className="font-mono text-sm text-oil-mist font-semibold">
                  {product.suppliers[0].moq} {product.suppliers[0].moqUnit}
                </p>
              </div>
              <div>
                <p className="section-label text-xs mb-1">Status</p>
                <div className="flex items-center gap-1">
                  <CheckCircle size={13} className="text-oil-green" />
                  <span className="font-heading text-sm text-oil-green">Available</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── SUPPLIERS SECTION ── */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-1">
              <div>
                <h2 className="font-heading font-bold text-base text-oil-mist tracking-wide uppercase">
                  Available Suppliers
                </h2>
                <p className="text-oil-steel text-xs mt-0.5">
                  Select suppliers to include in your RFQ
                </p>
              </div>
              <button
                onClick={selectAll}
                className="font-heading font-semibold text-xs tracking-widest uppercase text-oil-amber/70 hover:text-oil-amber border border-oil-amber/30 hover:border-oil-amber/60 px-3 py-1.5 transition-colors"
              >
                Select All
              </button>
            </div>

            <div className="space-y-3 mt-5">
              {product.suppliers.map((supplier, index) => {
                const active = isSelected(supplier.id)
                return (
                  <div
                    key={supplier.id}
                    onClick={() => toggleSupplier(supplier)}
                    className={`relative border-2 p-5 cursor-pointer transition-all duration-200 ${
                      active
                        ? 'border-oil-amber bg-oil-amber/4'
                        : 'border-oil-border bg-oil-dark/40 hover:border-oil-amber/30'
                    }`}
                  >
                    {/* Checkbox */}
                    <div className={`absolute top-4 right-4 w-5 h-5 border-2 flex items-center justify-center transition-all ${
                      active ? 'bg-oil-amber border-oil-amber' : 'border-oil-border'
                    }`}>
                      {active && <Check size={11} className="text-oil-black" strokeWidth={3} />}
                    </div>

                    <div className="flex items-start gap-4">
                      {/* Flag */}
                      <div className="w-12 h-12 bg-oil-dark border border-oil-border flex items-center justify-center text-2xl shrink-0">
                        {supplier.flag}
                      </div>

                      <div className="flex-1 pr-8">
                        {/* Name row */}
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-heading font-bold text-base text-oil-mist">
                            {supplier.name}
                          </span>
                          {supplier.verified && (
                            <span className="flex items-center gap-1 text-oil-green font-heading font-bold text-xs tracking-wide">
                              <ShieldCheck size={12} /> VERIFIED
                            </span>
                          )}
                          {index === 0 && (
                            <span className="badge badge-amber">Top Rated</span>
                          )}
                        </div>
                        <p className="text-oil-steel/60 text-xs mb-3">{supplier.country}</p>

                        {/* Stat boxes */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {[
                            { label: 'Rating',    value: `${supplier.rating} (${supplier.reviewCount})` },
                            { label: 'Response',  value: supplier.responseTime },
                            { label: 'Min Order', value: `${supplier.moq} ${supplier.moqUnit}` },
                            { label: 'Delivery',  value: supplier.delivery.join(' / ') },
                            { label: 'Deals',     value: supplier.totalDeals.toLocaleString() },
                          ].map(stat => (
                            <div key={stat.label} className="bg-oil-dark/70 border border-oil-border/50 px-3 py-1.5 text-center">
                              <p className="font-mono text-xs text-oil-mist font-medium">{stat.value}</p>
                              <p className="text-oil-steel/40 text-xs mt-0.5">{stat.label}</p>
                            </div>
                          ))}
                        </div>

                        {/* Price note */}
                        <div className="flex items-center gap-2 px-3 py-2 bg-oil-amber/4 border-l-2 border-oil-amber/40">
                          <span className="text-oil-amber text-xs">💡</span>
                          <span className="text-oil-steel text-xs">{supplier.priceNote}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* RFQ action bar — visible when ≥1 supplier selected */}
            {selected.length > 0 && (
              <div className="mt-5 p-4 bg-oil-amber/6 border border-oil-amber/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="font-heading font-bold text-sm text-oil-mist">
                    {selected.length} supplier{selected.length > 1 ? 's' : ''} selected
                  </p>
                  <p className="text-oil-steel text-xs mt-0.5">
                    {selected.map(s => `${s.flag} ${s.name}`).join(' · ')}
                  </p>
                </div>
                <button
                  onClick={handleRequestQuote}
                  className="btn-primary text-sm px-6 py-3 shrink-0 flex items-center gap-2"
                >
                  Set Terms & Request Quotes →
                </button>
              </div>
            )}
          </div>

          {/* Specs */}
          <div className="card p-6">
            <h3 className="font-heading font-semibold text-sm tracking-widest uppercase text-oil-amber mb-4">
              Technical Specifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.specs.map(spec => (
                <div key={spec.label} className="flex items-center justify-between p-3 bg-oil-dark/40 border border-oil-border/40">
                  <span className="text-oil-steel text-xs font-heading tracking-wide">{spec.label}</span>
                  <span className="font-mono text-xs text-oil-amber font-semibold">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="card p-6">
            <h3 className="font-heading font-semibold text-sm tracking-widest uppercase text-oil-amber mb-4">
              Certifications & Standards
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.certification.map(cert => (
                <div key={cert} className="flex items-center gap-2 px-3 py-2 bg-oil-green/5 border border-oil-green/20">
                  <ShieldCheck size={13} className="text-oil-green" />
                  <span className="font-mono text-xs text-oil-green">{cert}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-oil-border/50">
              <button className="flex items-center gap-2 text-xs text-oil-steel hover:text-oil-amber transition-colors font-heading tracking-wide">
                <Download size={13} /> Download Product Datasheet (PDF)
              </button>
            </div>
          </div>
        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <div className="space-y-4">

          {/* How-to tip */}
          <div className="card p-5 border-oil-amber/20 bg-oil-amber/3">
            <p className="section-label mb-1">Get the Best Price</p>
            <p className="font-display text-2xl text-oil-amber leading-tight mb-3">
              SELECT MULTIPLE SUPPLIERS
            </p>
            <p className="text-oil-steel text-xs leading-relaxed mb-4">
              Sending your RFQ to several suppliers creates competition — driving better prices and terms for you.
            </p>
            <div className="space-y-2">
              {[
                'Select 2–4 suppliers on the left',
                'Set your quantity & delivery terms',
                'All selected suppliers receive your RFQ simultaneously',
                'Compare quotes and choose the best deal',
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3 text-xs text-oil-steel">
                  <span className="text-oil-amber font-display text-base leading-tight shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Supplier summary */}
          <div className="card p-5">
            <p className="section-label mb-3">Supplier Summary</p>
            <div className="space-y-0 divide-y divide-oil-border/50">
              {product.suppliers.map(s => (
                <div key={s.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{s.flag}</span>
                    <div>
                      <p className="font-heading font-semibold text-xs text-oil-mist">{s.name}</p>
                      <p className="text-oil-steel/50 text-xs">{s.moq} {s.moqUnit} min</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end">
                      <Star size={10} className="text-oil-amber fill-oil-amber" />
                      <span className="font-mono text-xs text-oil-amber">{s.rating}</span>
                    </div>
                    <p className="font-mono text-xs text-oil-steel/40">{s.responseTime}</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={selectAll}
              className="btn-outline text-xs w-full text-center mt-4 py-2.5"
            >
              Select All & Request Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
