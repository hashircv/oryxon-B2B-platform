import type { Product, Supplier, MarketPrice, Order, RFQRequest } from '../types'

export const SUPPLIERS: Supplier[] = [
  { id: 's1', name: 'PetroMax International', country: 'United Arab Emirates', countryCode: 'AE', flag: '🇦🇪', rating: 4.9, reviewCount: 412, verified: true, responseTime: '< 2 hrs', memberSince: '2018', totalDeals: 2840 },
  { id: 's2', name: 'NigerDelta Exports Ltd',  country: 'Nigeria',              countryCode: 'NG', flag: '🇳🇬', rating: 4.7, reviewCount: 289, verified: true, responseTime: '< 4 hrs', memberSince: '2019', totalDeals: 1560 },
  { id: 's3', name: 'RusTrade Energy',         country: 'Russia',               countryCode: 'RU', flag: '🇷🇺', rating: 4.6, reviewCount: 178, verified: true, responseTime: '< 6 hrs', memberSince: '2020', totalDeals:  890 },
  { id: 's4', name: 'SaudiPetro Group',        country: 'Saudi Arabia',         countryCode: 'SA', flag: '🇸🇦', rating: 4.8, reviewCount: 534, verified: true, responseTime: '< 2 hrs', memberSince: '2017', totalDeals: 3200 },
  { id: 's5', name: 'KazMunai Trading',        country: 'Kazakhstan',           countryCode: 'KZ', flag: '🇰🇿', rating: 4.5, reviewCount: 134, verified: true, responseTime: '< 8 hrs', memberSince: '2021', totalDeals:  620 },
  { id: 's6', name: 'Gulf Lubricants Co.',     country: 'Kuwait',               countryCode: 'KW', flag: '🇰🇼', rating: 4.7, reviewCount: 267, verified: true, responseTime: '< 3 hrs', memberSince: '2019', totalDeals: 1120 },
]

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'EN590 Ultra Low Sulfur Diesel',
    category: 'diesel',
    priceLabel: 'Request Quote',
    currency: 'USD',
    specs: [
      { label: 'Sulfur Content', value: '≤ 10 ppm' },
      { label: 'Density @ 15°C', value: '820–845 kg/m³' },
      { label: 'Flash Point',    value: '≥ 55°C' },
      { label: 'Cetane Number',  value: '≥ 51' },
    ],
    certification: ['ISO 9001', 'EN 590:2013'],
    available: true,
    featured: true,
    tags: ['ULSD', 'EN590', 'Premium'],
    suppliers: [
      { id: 's1', name: 'PetroMax International', country: 'UAE',          countryCode: 'AE', flag: '🇦🇪', rating: 4.9, reviewCount: 412, verified: true, responseTime: '< 2 hrs', memberSince: '2018', totalDeals: 2840, moq: '50,000',  moqUnit: 'Liters', delivery: ['FOB', 'CIF'],        priceNote: 'Competitive — responds fast' },
      { id: 's4', name: 'SaudiPetro Group',        country: 'Saudi Arabia', countryCode: 'SA', flag: '🇸🇦', rating: 4.8, reviewCount: 534, verified: true, responseTime: '< 2 hrs', memberSince: '2017', totalDeals: 3200, moq: '100,000', moqUnit: 'Liters', delivery: ['FOB', 'CIF', 'DAP'], priceNote: 'Bulk discount ≥ 500K L' },
      { id: 's2', name: 'NigerDelta Exports Ltd',  country: 'Nigeria',      countryCode: 'NG', flag: '🇳🇬', rating: 4.7, reviewCount: 289, verified: true, responseTime: '< 4 hrs', memberSince: '2019', totalDeals: 1560, moq: '80,000',  moqUnit: 'Liters', delivery: ['FOB'],              priceNote: 'West Africa origin preferred' },
    ],
  },
  {
    id: 'p2',
    name: 'Brent Crude Oil – Grade A',
    category: 'crude-oil',
    priceLabel: 'Request Quote',
    currency: 'USD',
    specs: [
      { label: 'API Gravity',   value: '38.3°' },
      { label: 'Sulfur Content',value: '0.37%' },
      { label: 'Pour Point',    value: '-3°C' },
      { label: 'Viscosity @ 20°C', value: '3.5 cSt' },
    ],
    certification: ['API', 'ISO 9001'],
    available: true,
    featured: true,
    tags: ['Brent', 'Light Sweet', 'Grade-A'],
    suppliers: [
      { id: 's4', name: 'SaudiPetro Group',  country: 'Saudi Arabia', countryCode: 'SA', flag: '🇸🇦', rating: 4.8, reviewCount: 534, verified: true, responseTime: '< 2 hrs', memberSince: '2017', totalDeals: 3200, moq: '500,000', moqUnit: 'Barrels', delivery: ['FOB', 'CIF', 'DAP'], priceNote: 'Premium grade, API certified' },
      { id: 's3', name: 'RusTrade Energy',   country: 'Russia',       countryCode: 'RU', flag: '🇷🇺', rating: 4.6, reviewCount: 178, verified: true, responseTime: '< 6 hrs', memberSince: '2020', totalDeals:  890, moq: '200,000', moqUnit: 'Barrels', delivery: ['FOB', 'CIF'],        priceNote: 'Urals blend available' },
      { id: 's5', name: 'KazMunai Trading',  country: 'Kazakhstan',   countryCode: 'KZ', flag: '🇰🇿', rating: 4.5, reviewCount: 134, verified: true, responseTime: '< 8 hrs', memberSince: '2021', totalDeals:  620, moq: '300,000', moqUnit: 'Barrels', delivery: ['FOB'],              priceNote: 'CPC blend, pipeline access' },
    ],
  },
  {
    id: 'p3',
    name: 'LPG Propane / Butane Mix',
    category: 'lpg',
    priceLabel: 'Request Quote',
    currency: 'USD',
    specs: [
      { label: 'Propane Content', value: '≥ 95%' },
      { label: 'Butane',          value: '≤ 5%' },
      { label: 'Moisture',        value: 'None' },
      { label: 'H2S',             value: '≤ 1 ppm' },
    ],
    certification: ['ISO 9001', 'ASTM D1835'],
    available: true,
    featured: false,
    tags: ['LPG', 'Propane', 'Industrial'],
    suppliers: [
      { id: 's2', name: 'NigerDelta Exports Ltd', country: 'Nigeria',      countryCode: 'NG', flag: '🇳🇬', rating: 4.7, reviewCount: 289, verified: true, responseTime: '< 4 hrs', memberSince: '2019', totalDeals: 1560, moq: '20,000', moqUnit: 'MT', delivery: ['FOB', 'CIF'],        priceNote: 'High propane purity grade' },
      { id: 's4', name: 'SaudiPetro Group',        country: 'Saudi Arabia', countryCode: 'SA', flag: '🇸🇦', rating: 4.8, reviewCount: 534, verified: true, responseTime: '< 2 hrs', memberSince: '2017', totalDeals: 3200, moq: '50,000', moqUnit: 'MT', delivery: ['FOB', 'CIF', 'DAP'], priceNote: 'Saudi CP pricing basis' },
      { id: 's5', name: 'KazMunai Trading',        country: 'Kazakhstan',   countryCode: 'KZ', flag: '🇰🇿', rating: 4.5, reviewCount: 134, verified: true, responseTime: '< 8 hrs', memberSince: '2021', totalDeals:  620, moq: '10,000', moqUnit: 'MT', delivery: ['FOB'],              priceNote: 'Smaller lots accepted' },
    ],
  },
  {
    id: 'p4',
    name: 'Unleaded Petrol 95 RON',
    category: 'petrol',
    priceLabel: 'Request Quote',
    currency: 'USD',
    specs: [
      { label: 'RON',            value: '95 min' },
      { label: 'Lead Content',   value: 'Unleaded' },
      { label: 'Vapor Pressure', value: '≤ 60 kPa' },
      { label: 'Benzene',        value: '≤ 1%' },
    ],
    certification: ['Euro 5', 'GOST R 51866'],
    available: true,
    featured: false,
    tags: ['Petrol', '95 RON', 'Euro5'],
    suppliers: [
      { id: 's3', name: 'RusTrade Energy',        country: 'Russia',  countryCode: 'RU', flag: '🇷🇺', rating: 4.6, reviewCount: 178, verified: true, responseTime: '< 6 hrs', memberSince: '2020', totalDeals:  890, moq: '30,000', moqUnit: 'Liters', delivery: ['FOB', 'EXW'], priceNote: 'Euro 5 certified' },
      { id: 's2', name: 'NigerDelta Exports Ltd', country: 'Nigeria', countryCode: 'NG', flag: '🇳🇬', rating: 4.7, reviewCount: 289, verified: true, responseTime: '< 4 hrs', memberSince: '2019', totalDeals: 1560, moq: '50,000', moqUnit: 'Liters', delivery: ['FOB'],        priceNote: 'NNPC-compliant stock' },
    ],
  },
  {
    id: 'p5',
    name: 'Industrial Lubricant SAE 40',
    category: 'lubricants',
    priceLabel: 'Request Quote',
    currency: 'USD',
    specs: [
      { label: 'Viscosity Grade', value: 'SAE 40' },
      { label: 'Viscosity Index', value: '≥ 95' },
      { label: 'Pour Point',      value: '-15°C' },
      { label: 'TBN',             value: '12 mg KOH/g' },
    ],
    certification: ['API CF-4', 'ISO 9001'],
    available: true,
    featured: false,
    tags: ['Lubricant', 'SAE-40', 'API-CF4'],
    suppliers: [
      { id: 's6', name: 'Gulf Lubricants Co.',     country: 'Kuwait', countryCode: 'KW', flag: '🇰🇼', rating: 4.7, reviewCount: 267, verified: true, responseTime: '< 3 hrs', memberSince: '2019', totalDeals: 1120, moq: '5,000',  moqUnit: 'Liters', delivery: ['FOB', 'CIF', 'DAP'], priceNote: 'API CF-4 & SL certified' },
      { id: 's1', name: 'PetroMax International', country: 'UAE',    countryCode: 'AE', flag: '🇦🇪', rating: 4.9, reviewCount: 412, verified: true, responseTime: '< 2 hrs', memberSince: '2018', totalDeals: 2840, moq: '10,000', moqUnit: 'Liters', delivery: ['FOB', 'CIF'],        priceNote: 'Bulk drums available' },
    ],
  },
  {
    id: 'p6',
    name: 'Heavy Fuel Oil (HFO 380 CST)',
    category: 'crude-oil',
    priceLabel: 'Request Quote',
    currency: 'USD',
    specs: [
      { label: 'Viscosity @ 50°C', value: '380 cSt max' },
      { label: 'Sulfur Content',   value: '≤ 3.5%' },
      { label: 'Flash Point',      value: '≥ 60°C' },
      { label: 'Density @ 15°C',   value: '≤ 991 kg/m³' },
    ],
    certification: ['ISO 8217', 'API'],
    available: true,
    featured: false,
    tags: ['HFO', 'Bunker', 'Marine'],
    suppliers: [
      { id: 's5', name: 'KazMunai Trading', country: 'Kazakhstan', countryCode: 'KZ', flag: '🇰🇿', rating: 4.5, reviewCount: 134, verified: true, responseTime: '< 8 hrs', memberSince: '2021', totalDeals:  620, moq: '100,000', moqUnit: 'MT', delivery: ['FOB', 'CIF'], priceNote: 'Marine bunker grade' },
      { id: 's3', name: 'RusTrade Energy',  country: 'Russia',     countryCode: 'RU', flag: '🇷🇺', rating: 4.6, reviewCount: 178, verified: true, responseTime: '< 6 hrs', memberSince: '2020', totalDeals:  890, moq: '50,000',  moqUnit: 'MT', delivery: ['FOB'],        priceNote: 'Black Sea loading port' },
    ],
  },
  {
    id: 'p7',
    name: 'Jet Fuel A-1 (Aviation Kerosene)',
    category: 'petrol',
    priceLabel: 'Request Quote',
    currency: 'USD',
    specs: [
      { label: 'Flash Point',      value: '≥ 38°C' },
      { label: 'Freeze Point',     value: '≤ -47°C' },
      { label: 'Aromatic Content', value: '≤ 25%' },
      { label: 'Sulfur',           value: '≤ 0.3%' },
    ],
    certification: ['DEF STAN 91-091', 'ASTM D1655'],
    available: true,
    featured: true,
    tags: ['Jet-A1', 'Aviation', 'Premium'],
    suppliers: [
      { id: 's1', name: 'PetroMax International', country: 'UAE',          countryCode: 'AE', flag: '🇦🇪', rating: 4.9, reviewCount: 412, verified: true, responseTime: '< 2 hrs', memberSince: '2018', totalDeals: 2840, moq: '100,000', moqUnit: 'Liters', delivery: ['FOB', 'CIF'],        priceNote: 'IATA approved supplier' },
      { id: 's4', name: 'SaudiPetro Group',        country: 'Saudi Arabia', countryCode: 'SA', flag: '🇸🇦', rating: 4.8, reviewCount: 534, verified: true, responseTime: '< 2 hrs', memberSince: '2017', totalDeals: 3200, moq: '250,000', moqUnit: 'Liters', delivery: ['FOB', 'CIF', 'DAP'], priceNote: 'Direct refinery supply' },
    ],
  },
  {
    id: 'p8',
    name: 'LNG (Liquefied Natural Gas)',
    category: 'lpg',
    priceLabel: 'Request Quote',
    currency: 'USD',
    specs: [
      { label: 'Methane Content', value: '≥ 87%' },
      { label: 'Heating Value',   value: '≥ 1000 BTU/SCF' },
      { label: 'CO2',             value: '≤ 2%' },
      { label: 'Nitrogen',        value: '≤ 1%' },
    ],
    certification: ['ISO 9001', 'GIIGNL'],
    available: true,
    featured: false,
    tags: ['LNG', 'Natural Gas', 'Energy'],
    suppliers: [
      { id: 's4', name: 'SaudiPetro Group',        country: 'Saudi Arabia', countryCode: 'SA', flag: '🇸🇦', rating: 4.8, reviewCount: 534, verified: true, responseTime: '< 2 hrs', memberSince: '2017', totalDeals: 3200, moq: '50,000', moqUnit: 'MMBtu', delivery: ['FOB', 'DAP'], priceNote: 'JKM & TTF index pricing' },
      { id: 's2', name: 'NigerDelta Exports Ltd',  country: 'Nigeria',      countryCode: 'NG', flag: '🇳🇬', rating: 4.7, reviewCount: 289, verified: true, responseTime: '< 4 hrs', memberSince: '2019', totalDeals: 1560, moq: '20,000', moqUnit: 'MMBtu', delivery: ['FOB'],        priceNote: 'NLNG certified cargo' },
      { id: 's5', name: 'KazMunai Trading',        country: 'Kazakhstan',   countryCode: 'KZ', flag: '🇰🇿', rating: 4.5, reviewCount: 134, verified: true, responseTime: '< 8 hrs', memberSince: '2021', totalDeals:  620, moq: '30,000', moqUnit: 'MMBtu', delivery: ['FOB', 'CIF'], priceNote: 'Flexible cargo sizing' },
    ],
  },
]

export const MARKET_PRICES: MarketPrice[] = [
  { name: 'Brent Crude',   code: 'BRN',    price: 84.32,  change: 1.24,  changePercent:  1.49, unit: '/bbl',   updated: '2m ago' },
  { name: 'WTI Crude',     code: 'WTI',    price: 81.05,  change: -0.38, changePercent: -0.47, unit: '/bbl',   updated: '2m ago' },
  { name: 'Diesel EN590',  code: 'GASOIL', price: 742.50, change: 8.20,  changePercent:  1.12, unit: '/MT',    updated: '5m ago' },
  { name: 'Petrol 95 RON', code: 'RBOB',   price: 2.85,   change: 0.04,  changePercent:  1.42, unit: '/gal',   updated: '5m ago' },
  { name: 'LPG Propane',   code: 'LPG',    price: 425.00, change: -5.50, changePercent: -1.28, unit: '/MT',    updated: '10m ago' },
  { name: 'LNG Index',     code: 'LNG',    price: 9.84,   change: 0.12,  changePercent:  1.23, unit: '/MMBtu', updated: '10m ago' },
  { name: 'Jet Fuel',      code: 'JET',    price: 934.20, change: 15.30, changePercent:  1.66, unit: '/MT',    updated: '5m ago' },
  { name: 'HSFO 380',      code: 'HSFO',   price: 445.00, change: -2.10, changePercent: -0.47, unit: '/MT',    updated: '15m ago' },
]

export const RECENT_ORDERS: Order[] = [
  { id: 'ORD-9821', product: 'EN590 Diesel',      buyer: 'TechFuel Ltd, Germany',  quantity: '200,000 L',   status: 'shipped',   value: '$148,200',   date: '2024-03-28', deliveryType: 'CIF' },
  { id: 'ORD-9820', product: 'Brent Crude',        buyer: 'EastPetro Co., India',   quantity: '50,000 bbl',  status: 'confirmed', value: '$4,216,000', date: '2024-03-27', deliveryType: 'FOB' },
  { id: 'ORD-9819', product: 'LPG Propane',        buyer: 'AlphaGas, Turkey',       quantity: '5,000 MT',    status: 'delivered', value: '$2,125,000', date: '2024-03-25', deliveryType: 'CIF' },
  { id: 'ORD-9818', product: 'SAE 40 Lubricant',   buyer: 'OmniLube, Brazil',       quantity: '20,000 L',    status: 'pending',   value: '$38,000',    date: '2024-03-24', deliveryType: 'DAP' },
  { id: 'ORD-9817', product: 'Jet Fuel A-1',       buyer: 'SkyFreight, UAE',        quantity: '500,000 L',   status: 'confirmed', value: '$467,100',   date: '2024-03-22', deliveryType: 'FOB' },
]

export const RFQ_REQUESTS: RFQRequest[] = [
  { id: 'RFQ-4421', product: 'EN590 Diesel', buyer: 'Maria Schmidt', company: 'EuroFuel GmbH',  quantity: '500,000 L',    port: 'Hamburg, Germany',  terms: 'LC at Sight', status: 'new',        date: '2024-03-29', value: '$370,500' },
  { id: 'RFQ-4420', product: 'Brent Crude',  buyer: 'Rahul Mehta',   company: 'IndiaOil Corp',  quantity: '200,000 bbl',  port: 'Mumbai, India',     terms: 'TT Wire',     status: 'negotiating',date: '2024-03-28' },
  { id: 'RFQ-4419', product: 'LNG',          buyer: 'Carlos Reyes',  company: 'MexiGas SA',     quantity: '100,000 MMBtu',port: 'Veracruz, Mexico',  terms: 'LC 30 days',  status: 'replied',    date: '2024-03-27', value: '$984,000' },
  { id: 'RFQ-4418', product: 'SAE 40',       buyer: 'Ahmed Al-Farsi',company: 'GulfLube LLC',   quantity: '50,000 L',     port: 'Dubai, UAE',        terms: 'CAD',         status: 'closed',     date: '2024-03-25', value: '$94,500' },
]

export const CHART_DATA = [
  { month: 'Oct', revenue: 2.1, orders: 48 },
  { month: 'Nov', revenue: 2.8, orders: 62 },
  { month: 'Dec', revenue: 3.2, orders: 71 },
  { month: 'Jan', revenue: 2.9, orders: 58 },
  { month: 'Feb', revenue: 3.7, orders: 84 },
  { month: 'Mar', revenue: 4.2, orders: 96 },
]

export const CATEGORIES = [
  { id: 'all',        label: 'All Products', icon: '🌐', count: 284 },
  { id: 'crude-oil',  label: 'Crude Oil',    icon: '🛢️', count: 87  },
  { id: 'diesel',     label: 'Diesel',       icon: '⛽', count: 63  },
  { id: 'petrol',     label: 'Petrol',       icon: '🔥', count: 54  },
  { id: 'lpg',        label: 'LPG / LNG',    icon: '💨', count: 48  },
  { id: 'lubricants', label: 'Lubricants',   icon: '🧴', count: 32  },
]
