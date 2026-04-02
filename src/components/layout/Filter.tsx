
import { useMemo, useState } from 'react'
import type { Supplier } from '../../types'

type FilterBarProps = {
  suppliers: Supplier[]
}

const PRODUCT_MAP: Record<string, string[]> = {
  s1: ['Crude Oil', 'Diesel', 'Lubricants', 'Jet Fuel'],
  s2: ['Diesel', 'LPG', 'Petrol', 'LNG'],
  s3: ['Crude Oil', 'Petrol', 'Bitumen'],
  s4: ['Crude Oil', 'Diesel', 'LPG', 'Jet Fuel', 'LNG'],
  s5: ['Crude Oil', 'LPG', 'Bitumen'],
  s6: ['Lubricants'],
}

const REGION_MAP: Record<string, string> = {
  'United Arab Emirates': 'Middle East',
  'Saudi Arabia': 'Middle East',
  'Qatar': 'Middle East',
  'India': 'Asia',
  'Singapore': 'Asia',
  'Germany': 'Europe',
  'United Kingdom': 'Europe',
  'Nigeria': 'Africa',
  'South Africa': 'Africa',
}

export default function FilterBar({ suppliers }: FilterBarProps) {
  const [region, setRegion] = useState('')
  const [country, setCountry] = useState('')
  const [product, setProduct] = useState('')
  const [supplierName, setSupplierName] = useState('')

  const countries = useMemo(() => {
    return [...new Set(suppliers.map((supplier) => supplier.country))].sort()
  }, [suppliers])

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((supplier) => {
      const supplierProducts = PRODUCT_MAP[supplier.id] ?? []
      const supplierRegion = REGION_MAP[supplier.country] ?? 'Other'

      const matchesRegion = !region || supplierRegion === region
      const matchesCountry = !country || supplier.country === country
      const matchesProduct = !product || supplierProducts.includes(product)
      const matchesSupplier =
        !supplierName ||
        supplier.name.toLowerCase().includes(supplierName.toLowerCase())

      return (
        matchesRegion &&
        matchesCountry &&
        matchesProduct &&
        matchesSupplier
      )
    })
  }, [suppliers, region, country, product, supplierName])

  const resetFilters = () => {
    setRegion('')
    setCountry('')
    setProduct('')
    setSupplierName('')
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-oil-border bg-oil-card p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 items-end">
          <div>
            <label className="mb-2 block text-xs font-heading uppercase tracking-wider text-oil-steel">
              Region
            </label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full rounded-xl border border-oil-border bg-oil-black px-4 py-3 text-sm text-oil-mist focus:outline-none"
            >
              <option value="">All Regions</option>
              <option value="Middle East">Middle East</option>
              <option value="Asia">Asia</option>
              <option value="Europe">Europe</option>
              <option value="Africa">Africa</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-heading uppercase tracking-wider text-oil-steel">
              Country
            </label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded-xl border border-oil-border bg-oil-black px-4 py-3 text-sm text-oil-mist focus:outline-none"
            >
              <option value="">All Countries</option>
              {countries.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-heading uppercase tracking-wider text-oil-steel">
              Product
            </label>
            <select
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="w-full rounded-xl border border-oil-border bg-oil-black px-4 py-3 text-sm text-oil-mist focus:outline-none"
            >
              <option value="">All Products</option>
              <option value="Crude Oil">Crude Oil</option>
              <option value="Diesel">Diesel</option>
              <option value="Petrol">Petrol</option>
              <option value="LPG">LPG</option>
              <option value="LNG">LNG</option>
              <option value="Jet Fuel">Jet Fuel</option>
              <option value="Bitumen">Bitumen</option>
              <option value="Lubricants">Lubricants</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-heading uppercase tracking-wider text-oil-steel">
              Supplier
            </label>
            <input
              type="text"
              value={supplierName}
              onChange={(e) => setSupplierName(e.target.value)}
              placeholder="Search supplier"
              className="w-full rounded-xl border border-oil-border bg-oil-black px-4 py-3 text-sm text-oil-mist placeholder:text-oil-steel/50 focus:outline-none"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="flex-1 rounded-xl border border-oil-border px-4 py-3 text-sm font-heading uppercase tracking-wider text-oil-mist transition-colors hover:border-oil-amber hover:text-oil-amber"
            >
              Reset
            </button>

            <div className="flex min-w-[90px] items-center justify-center rounded-xl border border-oil-border bg-oil-black px-4 py-3 text-sm text-oil-steel">
              {filteredSuppliers.length}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredSuppliers.map((supplier) => (
          <div
            key={supplier.id}
            className="rounded-2xl border border-oil-border bg-oil-card p-5"
          >
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {supplier.name}
                </h3>
                <p className="mt-1 text-sm text-oil-steel">
                  {supplier.flag} {supplier.country}
                </p>
              </div>

              {supplier.verified && (
                <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-xs text-green-400">
                  Verified
                </span>
              )}
            </div>

            <div className="space-y-2 text-sm text-oil-mist">
              <div className="flex justify-between">
                <span className="text-oil-steel">Region</span>
                <span>{REGION_MAP[supplier.country] ?? 'Other'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-oil-steel">Rating</span>
                <span>{supplier.rating}/5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-oil-steel">Products</span>
                <span className="max-w-[60%] text-right">
                  {(PRODUCT_MAP[supplier.id] ?? []).join(', ')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

