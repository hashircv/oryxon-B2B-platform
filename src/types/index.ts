export interface ProductSupplier {
  id: string
  name: string
  country: string
  countryCode: string
  flag: string
  rating: number
  reviewCount: number
  verified: boolean
  responseTime: string
  memberSince: string
  totalDeals: number
  moq: string
  moqUnit: string
  delivery: DeliveryType[]
  priceNote: string
}

export interface Product {
  id: string
  name: string
  category: ProductCategory
  suppliers: ProductSupplier[]
  priceLabel: string
  currency: string
  specs: ProductSpec[]
  certification: string[]
  available: boolean
  featured?: boolean
  tags?: string[]
}

export type ProductCategory =
  | 'crude-oil'
  | 'diesel'
  | 'petrol'
  | 'lpg'
  | 'lubricants'

export type DeliveryType = 'FOB' | 'CIF' | 'DAP' | 'EXW'

export interface ProductSpec {
  label: string
  value: string
}

export interface Supplier {
  id: string
  name: string
  country: string
  countryCode: string
  flag: string
  rating: number
  reviewCount: number
  verified: boolean
  responseTime: string
  memberSince: string
  totalDeals?: number
}

export interface RFQFormData {
  productId?: string
  productName: string
  category: string
  quantity: string
  unit: string
  deliveryPort: string
  paymentTerms: string
  targetPrice: string
  requirements: string
  selectedSuppliers: ProductSupplier[]
  contactName: string
  company: string
  email: string
  phone: string
}

export interface MarketPrice {
  name: string
  code: string
  price: number
  change: number
  changePercent: number
  unit: string
  updated: string
}

export interface Order {
  id: string
  product: string
  buyer: string
  quantity: string
  status: OrderStatus
  value: string
  date: string
  deliveryType: DeliveryType
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'

export interface RFQRequest {
  id: string
  product: string
  buyer: string
  company: string
  quantity: string
  port: string
  terms: string
  status: 'new' | 'replied' | 'negotiating' | 'closed'
  date: string
  value?: string
}

export interface AnalyticsStat {
  label: string
  value: string
  change: string
  positive: boolean
}
