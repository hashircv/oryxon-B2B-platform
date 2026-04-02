import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../../data/mockData'

export default function CategorySection() {
  return (
    <section className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="section-label mb-2">Product Categories</p>
          <h2 className="font-display text-4xl text-white">BROWSE BY TYPE</h2>
        </div>
        <Link to="/listings" className="btn-ghost flex items-center gap-1 text-xs hidden sm:flex">
          All Products <ArrowRight size={12} />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={cat.id === 'all' ? '/listings' : `/listings?category=${cat.id}`}
            className="card card-hover p-4 flex flex-col items-center text-center group cursor-pointer"
          >
            <span className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">{cat.icon}</span>
            <p className="font-heading font-semibold text-sm text-oil-mist group-hover:text-oil-amber transition-colors tracking-wide">{cat.label}</p>
            <p className="font-mono text-xs text-oil-steel/50 mt-1">{cat.count} products</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
