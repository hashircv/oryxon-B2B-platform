import { Search, FileText, MessageSquare, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'

const steps = [
  { icon: <Search size={22} />, step: '01', title: 'Search Products', desc: 'Browse 284+ verified petroleum products from global suppliers filtered by type, origin, MOQ, and delivery terms.' },
  { icon: <FileText size={22} />, step: '02', title: 'Submit RFQ', desc: 'Fill in your quantity, delivery port, and payment terms. Your request goes to multiple matching suppliers instantly.' },
  { icon: <MessageSquare size={22} />, step: '03', title: 'Negotiate & Compare', desc: 'Receive competing quotes, negotiate pricing, review certifications, and shortlist the best supplier for your deal.' },
  { icon: <Truck size={22} />, step: '04', title: 'Close the Deal', desc: 'Finalize terms, arrange trade finance, and track your shipment from origin to destination with full transparency.' },
]

export default function HowItWorks() {
  return (
    <section className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-20">
      <div className="text-center mb-14">
        <p className="section-label mb-2">Process</p>
        <h2 className="font-display text-5xl text-white">HOW IT WORKS</h2>
        <p className="text-oil-steel mt-3 text-sm max-w-md mx-auto">
          Not a shopping cart. A professional B2B trade platform built for bulk commodity procurement.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        {/* Connecting line */}
        <div className="absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-oil-amber/20 to-transparent hidden lg:block" style={{ top: '2.5rem' }} />

        {steps.map((s, i) => (
          <div key={i} className="relative">
            <div className="card p-6 hover:border-oil-amber/30 transition-colors duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-oil-amber/10 border border-oil-amber/20 flex items-center justify-center text-oil-amber">
                  {s.icon}
                </div>
                <span className="font-display text-4xl text-oil-border">{s.step}</span>
              </div>
              <h3 className="font-heading font-semibold text-base text-oil-mist mb-2 tracking-wide">{s.title}</h3>
              <p className="text-oil-steel text-xs leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link to="/rfq" className="btn-primary inline-flex items-center gap-2 text-sm px-8 py-3">
          Start Your First RFQ
        </Link>
      </div>
    </section>
  )
}
