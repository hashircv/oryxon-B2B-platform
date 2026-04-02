import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle, Check, ShieldCheck, Star } from 'lucide-react'
import { PRODUCTS } from '../data/mockData'
import type { ProductSupplier, RFQFormData } from '../types'

const STEPS = ['Quantity & Terms', 'Select Suppliers', 'Your Details', 'Review & Submit']

const PAYMENT_TERMS = [
  'LC at Sight',
  'TT Wire Transfer',
  'CAD – Cash Against Documents',
  'LC 30 days',
  'LC 60 days',
  'Open Account',
]

const UNITS = ['Liters', 'MT (Metric Tons)', 'Barrels', 'MMBtu', 'KG']

export default function RFQPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state as {
    productId?: string
    productName?: string
    category?: string
    selectedSuppliers?: ProductSupplier[]
  } | null

  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState<RFQFormData>({
    productId:         state?.productId ?? '',
    productName:       state?.productName ?? '',
    category:          state?.category ?? '',
    quantity:          '',
    unit:              'Liters',
    deliveryPort:      '',
    paymentTerms:      'LC at Sight',
    targetPrice:       '',
    requirements:      '',
    selectedSuppliers: state?.selectedSuppliers ?? [],
    contactName:       '',
    company:           '',
    email:             '',
    phone:             '',
  })

  const update = (field: keyof RFQFormData, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }))

  // Pool of suppliers to choose from on step 2
  const supplierPool: ProductSupplier[] = form.productId
    ? (PRODUCTS.find(p => p.id === form.productId)?.suppliers ?? [])
    : []

  function toggleSupplier(supplier: ProductSupplier) {
    setForm(prev => ({
      ...prev,
      selectedSuppliers: prev.selectedSuppliers.find(s => s.id === supplier.id)
        ? prev.selectedSuppliers.filter(s => s.id !== supplier.id)
        : [...prev.selectedSuppliers, supplier],
    }))
  }

  function isSelected(id: string) {
    return form.selectedSuppliers.some(s => s.id === id)
  }

  function selectAll() {
    setForm(prev => ({ ...prev, selectedSuppliers: [...supplierPool] }))
  }

  // ── Success screen ──
  if (submitted) {
    return (
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-20">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 bg-oil-green/10 border border-oil-green/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-oil-green" />
          </div>
          <h2 className="font-display text-5xl text-white mb-3">RFQ SUBMITTED!</h2>
          <p className="text-oil-steel mb-2">
            Sent to{' '}
            <strong className="text-oil-amber">
              {form.selectedSuppliers.length} verified supplier{form.selectedSuppliers.length !== 1 ? 's' : ''}
            </strong>
          </p>

          {form.selectedSuppliers.length > 0 && (
            <div className="flex items-center justify-center gap-2 flex-wrap mb-4">
              {form.selectedSuppliers.map(s => (
                <span key={s.id} className="text-2xl" title={s.name}>{s.flag}</span>
              ))}
            </div>
          )}

          <p className="text-oil-steel text-sm mb-8">
            You'll receive competing quotes within 2–24 hours. Suppliers cannot see each other's offers.
          </p>

          <div className="card p-5 text-left mb-8">
            <p className="section-label mb-3">What happens next?</p>
            <div className="space-y-3">
              {[
                'Each supplier independently reviews your RFQ and prepares a competitive quote',
                "Quotes arrive in your inbox and dashboard — suppliers cannot see each other's offers",
                'Negotiate directly with any supplier, or accept the best offer',
                'Finalize contract with full compliance documentation',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-oil-steel">
                  <span className="text-oil-amber font-display text-base shrink-0 leading-tight">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => { setSubmitted(false); setStep(0) }}
              className="btn-outline flex-1 text-xs py-2.5"
            >
              New RFQ
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-primary flex-1 text-xs py-2.5"
            >
              View Dashboard →
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-10">
      <div className="mb-8">
        <p className="section-label mb-1">Trade</p>
        <h1 className="font-display text-5xl text-white">POST AN RFQ</h1>
        <p className="text-oil-steel text-sm mt-1">Request for Quote — reach multiple verified suppliers at once</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* ── FORM COLUMN ── */}
        <div className="lg:col-span-2">
          {/* Step progress */}
          <div className="flex items-center mb-8">
            {STEPS.map((label, i) => (
              <div key={i} className="flex items-center flex-1">
                <div className="flex items-center gap-2 shrink-0">
                  <div className={`w-7 h-7 flex items-center justify-center text-xs font-mono font-bold border transition-all ${
                    i < step  ? 'bg-oil-green  border-oil-green  text-oil-black' :
                    i === step ? 'bg-oil-amber  border-oil-amber  text-oil-black' :
                                 'border-oil-border text-oil-steel/40'
                  }`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className={`text-xs font-heading tracking-wide hidden sm:block ${
                    i < step  ? 'text-oil-green' :
                    i === step ? 'text-oil-amber' :
                                 'text-oil-steel/40'
                  }`}>
                    {label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-px mx-3 ${i < step ? 'bg-oil-green/40' : 'bg-oil-border'}`} />
                )}
              </div>
            ))}
          </div>

          {/* ── STEP 0: Quantity & Terms ── */}
          {step === 0 && (
            <div className="card p-6 space-y-4">
              <h3 className="font-heading font-semibold text-base text-oil-mist tracking-wide mb-4">
                Quantity & Trade Terms
              </h3>

              <div>
                <label className="section-label block mb-1.5">Product Name *</label>
                <input
                  value={form.productName}
                  onChange={e => update('productName', e.target.value)}
                  placeholder="e.g. EN590 Diesel, Brent Crude Oil..."
                  className="input-dark"
                />
              </div>

              <div>
                <label className="section-label block mb-1.5">Category *</label>
                <select value={form.category} onChange={e => update('category', e.target.value)} className="input-dark">
                  <option value="">Select category...</option>
                  <option>Crude Oil</option>
                  <option>Diesel</option>
                  <option>Petrol</option>
                  <option>LPG / LNG</option>
                  <option>Lubricants</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="section-label block mb-1.5">Quantity *</label>
                  <input
                    value={form.quantity}
                    onChange={e => update('quantity', e.target.value)}
                    placeholder="e.g. 50,000"
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="section-label block mb-1.5">Unit</label>
                  <select value={form.unit} onChange={e => update('unit', e.target.value)} className="input-dark">
                    {UNITS.map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="section-label block mb-1.5">Delivery Port / Destination *</label>
                <input
                  value={form.deliveryPort}
                  onChange={e => update('deliveryPort', e.target.value)}
                  placeholder="e.g. Rotterdam, Netherlands"
                  className="input-dark"
                />
              </div>

              <div>
                <label className="section-label block mb-1.5">Payment Terms</label>
                <select value={form.paymentTerms} onChange={e => update('paymentTerms', e.target.value)} className="input-dark">
                  {PAYMENT_TERMS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="section-label block mb-1.5">Target Price (optional)</label>
                <div className="flex">
                  <div className="bg-oil-card border border-r-0 border-oil-border px-3 flex items-center text-xs text-oil-steel font-mono">
                    USD
                  </div>
                  <input
                    value={form.targetPrice}
                    onChange={e => update('targetPrice', e.target.value)}
                    placeholder="Your budget per unit — leave blank for market rates"
                    className="input-dark flex-1"
                  />
                </div>
              </div>

              <div>
                <label className="section-label block mb-1.5">Additional Requirements (optional)</label>
                <textarea
                  rows={3}
                  value={form.requirements}
                  onChange={e => update('requirements', e.target.value)}
                  placeholder="Specific grade, loading schedule, certifications required..."
                  className="input-dark resize-none"
                />
              </div>
            </div>
          )}

          {/* ── STEP 1: Select Suppliers ── */}
          {step === 1 && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-1">
                <div>
                  <h3 className="font-heading font-semibold text-base text-oil-mist tracking-wide">
                    Select Suppliers
                  </h3>
                  <p className="text-oil-steel text-xs mt-0.5">
                    More suppliers = more competition = better prices
                  </p>
                </div>
                {supplierPool.length > 0 && (
                  <button onClick={selectAll} className="btn-ghost text-xs">
                    Select All
                  </button>
                )}
              </div>

              {/* Counter */}
              <div className="flex items-center justify-between px-4 py-3 bg-oil-amber/4 border border-oil-amber/15 mt-4 mb-5">
                <span className="text-xs text-oil-steel">
                  <strong className="text-oil-mist">{form.selectedSuppliers.length}</strong>
                  {supplierPool.length > 0 ? ` of ${supplierPool.length}` : ''} suppliers selected
                </span>
                {form.selectedSuppliers.length > 0 && (
                  <span className="flex gap-1">
                    {form.selectedSuppliers.map(s => (
                      <span key={s.id} className="text-base" title={s.name}>{s.flag}</span>
                    ))}
                  </span>
                )}
              </div>

              {supplierPool.length > 0 ? (
                <div className="space-y-3">
                  {supplierPool.map((supplier, index) => {
                    const active = isSelected(supplier.id)
                    return (
                      <div
                        key={supplier.id}
                        onClick={() => toggleSupplier(supplier)}
                        className={`relative border-2 p-4 cursor-pointer transition-all duration-200 flex items-center gap-4 ${
                          active
                            ? 'border-oil-amber bg-oil-amber/4'
                            : 'border-oil-border bg-oil-dark/40 hover:border-oil-amber/30'
                        }`}
                      >
                        {/* Checkbox */}
                        <div className={`w-5 h-5 border-2 flex items-center justify-center shrink-0 transition-all ${
                          active ? 'bg-oil-amber border-oil-amber' : 'border-oil-border'
                        }`}>
                          {active && <Check size={10} className="text-oil-black" strokeWidth={3} />}
                        </div>

                        {/* Flag */}
                        <div className="w-10 h-10 bg-oil-dark border border-oil-border flex items-center justify-center text-xl shrink-0">
                          {supplier.flag}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-0.5">
                            <span className="font-heading font-bold text-sm text-oil-mist">{supplier.name}</span>
                            {supplier.verified && (
                              <span className="flex items-center gap-1 text-oil-green font-heading font-bold text-xs">
                                <ShieldCheck size={11} /> VERIFIED
                              </span>
                            )}
                            {index === 0 && <span className="badge badge-amber">Top Rated</span>}
                          </div>
                          <div className="flex flex-wrap gap-3 text-xs text-oil-steel">
                            <span>{supplier.flag} {supplier.country}</span>
                            <span className="flex items-center gap-1">
                              <Star size={10} className="text-oil-amber fill-oil-amber" />
                              {supplier.rating} ({supplier.reviewCount})
                            </span>
                            <span>⚡ {supplier.responseTime}</span>
                            <span>📦 {supplier.moq} {supplier.moqUnit}</span>
                            <span>🚢 {supplier.delivery.join(' / ')}</span>
                          </div>
                          {supplier.priceNote && (
                            <div className="mt-1.5 text-xs text-oil-amber/70 px-2 py-1 bg-oil-amber/4 border-l-2 border-oil-amber/30 inline-block">
                              💡 {supplier.priceNote}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="text-oil-steel text-sm text-center py-8">
                  No specific product selected — your RFQ will be sent to all matching verified suppliers.
                </p>
              )}
            </div>
          )}

          {/* ── STEP 2: Contact Details ── */}
          {step === 2 && (
            <div className="card p-6 space-y-4">
              <div className="mb-2">
                <h3 className="font-heading font-semibold text-base text-oil-mist tracking-wide">
                  Your Contact Details
                </h3>
                {form.selectedSuppliers.length > 0 && (
                  <div className="mt-2 px-3 py-2 bg-oil-green/5 border-l-2 border-oil-green/40 text-xs text-oil-steel">
                    ✅ RFQ will be sent to{' '}
                    <strong className="text-oil-green">
                      {form.selectedSuppliers.length} supplier{form.selectedSuppliers.length > 1 ? 's' : ''}
                    </strong>
                    : {form.selectedSuppliers.map(s => `${s.flag} ${s.name}`).join(', ')}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="section-label block mb-1.5">Full Name *</label>
                  <input value={form.contactName} onChange={e => update('contactName', e.target.value)} placeholder="Your name" className="input-dark" />
                </div>
                <div>
                  <label className="section-label block mb-1.5">Company *</label>
                  <input value={form.company} onChange={e => update('company', e.target.value)} placeholder="Company name" className="input-dark" />
                </div>
              </div>

              <div>
                <label className="section-label block mb-1.5">Email Address *</label>
                <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="trade@yourcompany.com" className="input-dark" />
              </div>

              <div>
                <label className="section-label block mb-1.5">Phone / WhatsApp</label>
                <input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+1 234 567 8900" className="input-dark" />
              </div>

              <div className="px-4 py-3 bg-oil-dark/40 border border-oil-border/50 text-xs text-oil-steel">
                🔒 Your contact details are only shared with the suppliers you selected. Suppliers cannot see each other's quotes.
              </div>
            </div>
          )}

          {/* ── STEP 3: Review ── */}
          {step === 3 && (
            <div className="card p-6 space-y-6">
              <h3 className="font-heading font-semibold text-base text-oil-mist tracking-wide">
                Review & Submit RFQ
              </h3>

              {/* Trade details */}
              <div>
                <p className="section-label mb-3">Trade Details</p>
                <div className="space-y-0">
                  {[
                    ['Product',       form.productName || '—'],
                    ['Quantity',      form.quantity ? `${form.quantity} ${form.unit}` : '—'],
                    ['Delivery Port', form.deliveryPort || '—'],
                    ['Payment Terms', form.paymentTerms],
                    ['Target Price',  form.targetPrice ? `USD ${form.targetPrice} / unit` : 'Not specified'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b border-oil-border/40">
                      <span className="text-oil-steel/60 text-xs font-heading tracking-wide uppercase">{label}</span>
                      <span className="font-mono text-xs text-oil-mist text-right max-w-xs truncate">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected suppliers */}
              <div>
                <p className="section-label mb-3">
                  Selected Suppliers ({form.selectedSuppliers.length})
                </p>
                {form.selectedSuppliers.length > 0 ? (
                  <div className="space-y-2">
                    {form.selectedSuppliers.map(s => (
                      <div key={s.id} className="flex items-center justify-between py-2 border-b border-oil-border/40">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{s.flag}</span>
                          <span className="font-heading font-semibold text-sm text-oil-mist">{s.name}</span>
                          {s.verified && <ShieldCheck size={12} className="text-oil-green" />}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star size={10} className="text-oil-amber fill-oil-amber" />
                          <span className="font-mono text-xs text-oil-amber">{s.rating}</span>
                          <span className="text-oil-steel/40 text-xs ml-2">{s.responseTime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-oil-steel text-xs py-2">
                    No suppliers selected — RFQ will go to all matching verified suppliers.
                  </p>
                )}
              </div>

              {/* Contact */}
              <div>
                <p className="section-label mb-3">Contact</p>
                <div className="space-y-0">
                  {[
                    ['Name',    form.contactName || '—'],
                    ['Company', form.company     || '—'],
                    ['Email',   form.email       || '—'],
                    ['Phone',   form.phone       || '—'],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b border-oil-border/40">
                      <span className="text-oil-steel/60 text-xs font-heading tracking-wide uppercase">{label}</span>
                      <span className="font-mono text-xs text-oil-mist">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-4 py-3 bg-oil-amber/5 border border-oil-amber/20 text-xs text-oil-steel">
                Your RFQ will be sent to{' '}
                <strong className="text-oil-amber">
                  {form.selectedSuppliers.length || 'all matching'} verified supplier{form.selectedSuppliers.length !== 1 ? 's' : ''}
                </strong>
                . Each supplier responds independently and cannot see competitors' quotes.
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-4">
            <button
              onClick={() => setStep(s => Math.max(0, s - 1))}
              disabled={step === 0}
              className="btn-ghost text-xs disabled:opacity-30"
            >
              ← Previous
            </button>
            {step < STEPS.length - 1 ? (
              <button onClick={() => setStep(s => s + 1)} className="btn-primary text-xs px-6 py-2">
                Next Step →
              </button>
            ) : (
              <button onClick={() => setSubmitted(true)} className="btn-primary text-xs px-8 py-2">
                📋 Submit RFQ
              </button>
            )}
          </div>
        </div>

        {/* ── INFO SIDEBAR ── */}
        <div className="space-y-4">
          <div className="card p-5">
            <p className="section-label mb-3">Why Post an RFQ?</p>
            <div className="space-y-3">
              {[
                { icon: '⚡', text: 'Reach multiple suppliers with one request' },
                { icon: '💰', text: 'Get competitive pricing automatically' },
                { icon: '🛡️', text: 'All suppliers are KYC verified' },
                { icon: '📋', text: 'No obligation to buy' },
                { icon: '🌍', text: 'Global coverage, local expertise' },
              ].map(item => (
                <div key={item.text} className="flex items-start gap-3 text-sm text-oil-steel">
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-5 border-oil-amber/20 bg-oil-amber/3">
            <p className="section-label mb-2">Average Response</p>
            <p className="font-display text-4xl text-oil-amber">4.2 HRS</p>
            <p className="text-oil-steel text-xs mt-1">Median time to first supplier quote</p>
          </div>
        </div>
      </div>
    </div>
  )
}