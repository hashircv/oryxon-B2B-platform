import { Link } from 'react-router-dom'
import { Star, ShieldCheck, ArrowRight } from 'lucide-react'
import type { Product } from '../../types'
import { getCategoryColor, getCategoryLabel } from '../../utils/helpers'

interface ProductCardProps {
  product: Product
  layout?: 'grid' | 'list'
}

export default function ProductCard({ product, layout = 'grid' }: ProductCardProps) {
  const catColor = getCategoryColor(product.category)
  const lead = product.suppliers[0]
  const extraCount = product.suppliers.length - 1

  if (layout === 'list') {
    return (
      <div className="card card-hover p-4 flex gap-4 items-start">
        <div className="w-14 h-14 bg-oil-dark border border-oil-border flex items-center justify-center shrink-0 text-2xl">
          {getCategoryIcon(product.category)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`badge border ${catColor}`}>{getCategoryLabel(product.category)}</span>
                {product.featured && <span className="badge badge-amber">Featured</span>}
              </div>
              <h3 className="font-heading font-semibold text-oil-mist text-base leading-tight">{product.name}</h3>
            </div>
            <Link
              to={`/listings/${product.id}`}
              className="btn-primary text-xs px-4 py-2 shrink-0 flex items-center gap-1"
            >
              View Suppliers <ArrowRight size={12} />
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-oil-steel mt-2">
            <span className="flex items-center gap-1">
              {lead.flag}
              <span className="font-heading">{lead.name}</span>
            </span>
            {extraCount > 0 && (
              <span className="badge badge-amber">+{extraCount} more</span>
            )}
            <span className="font-mono">MOQ: {lead.moq} {lead.moqUnit}</span>
            <span>{lead.delivery.join(' / ')}</span>
            <span className="text-oil-amber font-heading font-semibold">
              {product.suppliers.length} supplier{product.suppliers.length > 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card card-hover flex flex-col group">
      {/* Header */}
      <div className="p-4 border-b border-oil-border">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{getCategoryIcon(product.category)}</span>
            <span className={`badge border ${catColor}`}>{getCategoryLabel(product.category)}</span>
          </div>
          {product.featured && <span className="badge badge-amber">Featured</span>}
        </div>
        <h3 className="font-heading font-semibold text-oil-mist text-sm leading-tight group-hover:text-oil-amber transition-colors">
          {product.name}
        </h3>
      </div>

      {/* Lead supplier */}
      <div className="px-4 py-3 border-b border-oil-border bg-oil-dark/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>{lead.flag}</span>
            <div>
              <p className="font-heading font-medium text-xs text-oil-mist">{lead.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-oil-steel/60 text-xs">{lead.country}</p>
                {extraCount > 0 && (
                  <span className="font-mono text-xs text-oil-amber border border-oil-amber/30 bg-oil-amber/8 px-1.5 py-px">
                    +{extraCount} more
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {lead.verified && <ShieldCheck size={13} className="text-oil-green" />}
            <Star size={11} className="text-oil-amber fill-oil-amber" />
            <span className="font-mono text-xs text-oil-amber">{lead.rating}</span>
          </div>
        </div>
      </div>

      {/* Specs */}
      <div className="px-4 py-3 flex-1">
        <div className="grid grid-cols-2 gap-y-1.5">
          {product.specs.slice(0, 4).map((spec) => (
            <div key={spec.label}>
              <p className="text-oil-steel/50 text-xs">{spec.label}</p>
              <p className="font-mono text-xs text-oil-mist">{spec.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-oil-border">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-oil-steel/50 text-xs">Min MOQ</p>
            <p className="font-mono text-xs text-oil-mist font-semibold">{lead.moq} {lead.moqUnit}</p>
          </div>
          <div className="text-right">
            <p className="text-oil-steel/50 text-xs">Suppliers</p>
            <p className="font-heading font-bold text-xs text-oil-amber">
              {product.suppliers.length} Available
            </p>
          </div>
        </div>
        <Link
          to={`/listings/${product.id}`}
          className="btn-primary text-xs w-full text-center flex items-center justify-center gap-2"
        >
          View Suppliers & Quote <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  )
}

function getCategoryIcon(category: string): string {
  const map: Record<string, string> = {
    'crude-oil': '🛢️',
    'diesel': '⛽',
    'petrol': '🔥',
    'lpg': '💨',
    'lubricants': '🧴',
  }
  return map[category] ?? '📦'
}
