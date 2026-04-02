import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS } from '../../data/mockData'
import ProductCard from '../ui/ProductCard'

export default function FeaturedListings() {
  const featured = PRODUCTS.filter(p => p.featured)

  return (
    <section className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="section-label mb-2">Verified & Featured</p>
          <h2 className="font-display text-4xl text-white">TOP LISTINGS</h2>
        </div>
        <Link to="/listings" className="btn-ghost flex items-center gap-1 text-xs hidden sm:flex">
          View All <ArrowRight size={12} />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {featured.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
        {/* CTA card */}
        <div className="card flex flex-col items-center justify-center p-8 text-center border-dashed border-oil-amber/20 bg-oil-amber/3">
          <span className="text-4xl mb-3">🌐</span>
          <p className="font-heading font-semibold text-oil-mist mb-2 tracking-wide">284 More Products</p>
          <p className="text-oil-steel/60 text-xs mb-4">From verified global suppliers</p>
          <Link to="/listings" className="btn-outline text-xs px-4 py-2">Browse All</Link>
        </div>
      </div>
    </section>
  )
}
