import type { OrderStatus, ProductCategory } from '../types'

export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(' ')
}

export function getCategoryColor(category: ProductCategory): string {
  const map: Record<ProductCategory, string> = {
    'crude-oil': 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    'diesel': 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    'petrol': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    'lpg': 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    'lubricants': 'text-green-400 bg-green-400/10 border-green-400/20',
  }
  return map[category] || 'text-oil-steel bg-oil-steel/10'
}

export function getCategoryLabel(category: ProductCategory): string {
  const map: Record<ProductCategory, string> = {
    'crude-oil': 'Crude Oil',
    'diesel': 'Diesel',
    'petrol': 'Petrol',
    'lpg': 'LPG / LNG',
    'lubricants': 'Lubricants',
  }
  return map[category] || category
}

export function getStatusColor(status: OrderStatus): string {
  const map: Record<OrderStatus, string> = {
    pending: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    confirmed: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    shipped: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    delivered: 'text-green-400 bg-green-400/10 border-green-400/20',
    cancelled: 'text-red-400 bg-red-400/10 border-red-400/20',
  }
  return map[status] || ''
}

export function getRFQStatusColor(status: string): string {
  const map: Record<string, string> = {
    new: 'text-oil-amber bg-oil-amber/10 border-oil-amber/20',
    replied: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    negotiating: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    closed: 'text-green-400 bg-green-400/10 border-green-400/20',
  }
  return map[status] || ''
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price)
}
