import { useState } from 'react'
import { BarChart2, Package, FileText, ShoppingCart, Settings, TrendingUp, DollarSign, Clock, CheckCircle, LayoutDashboard, ChevronRight, Bell } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { RECENT_ORDERS, RFQ_REQUESTS, CHART_DATA } from '../data/mockData'
import { getStatusColor, getRFQStatusColor } from '../utils/helpers'
import StatCard from '../components/ui/StatCard'
import { Link } from 'react-router-dom'

const STATS = [
  { label: 'Total Revenue', value: '$4.2M', change: '+18.4%', positive: true },
  { label: 'Active Orders', value: '96', change: '+12 this month', positive: true },
  { label: 'Pending RFQs', value: '14', change: '3 new today', positive: true },
  { label: 'Avg. Deal Size', value: '$43.7K', change: '+5.2%', positive: true },
]

const NAV_ITEMS = [
  { icon: <LayoutDashboard size={15} />, label: 'Dashboard', id: 'dashboard' },
  { icon: <Package size={15} />, label: 'My Products', id: 'products' },
  { icon: <FileText size={15} />, label: 'RFQ Requests', id: 'rfq' },
  { icon: <ShoppingCart size={15} />, label: 'Orders', id: 'orders' },
  { icon: <BarChart2 size={15} />, label: 'Analytics', id: 'analytics' },
  { icon: <Settings size={15} />, label: 'Settings', id: 'settings' },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-oil-card border border-oil-border px-3 py-2">
        <p className="font-mono text-xs text-oil-steel mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} className="font-mono text-xs text-oil-amber">{p.name}: {p.name === 'revenue' ? `$${p.value}M` : p.value}</p>
        ))}
      </div>
    )
  }
  return null
}

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState('dashboard')

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-56 bg-oil-dark border-r border-oil-border shrink-0 flex flex-col">
        <div className="p-4 border-b border-oil-border">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-oil-amber flex items-center justify-center text-oil-black font-display text-lg">P</div>
            <div>
              <p className="font-heading font-semibold text-xs text-oil-mist">PetroMax Int'l</p>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-oil-green rounded-full" />
                <p className="text-oil-steel/50 text-xs">Verified Vendor</p>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 py-3">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-heading font-medium tracking-wide transition-colors ${activeNav === item.id ? 'bg-oil-amber/10 text-oil-amber border-r-2 border-oil-amber' : 'text-oil-steel hover:text-oil-mist hover:bg-oil-dark/60'}`}
            >
              {item.icon}
              {item.label}
              {item.id === 'rfq' && (
                <span className="ml-auto bg-oil-amber text-oil-black font-mono text-xs px-1.5 rounded-sm">4</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-oil-border">
          <Link to="/rfq" className="btn-primary w-full text-xs text-center py-2.5 flex items-center justify-center gap-1.5">
            <FileText size={12} /> New Product
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-oil-black">
        {/* Top bar */}
        <div className="sticky top-0 bg-oil-black/90 backdrop-blur border-b border-oil-border px-6 py-3 flex items-center justify-between z-10">
          <div>
            <h1 className="font-display text-2xl text-white tracking-widest">
              {NAV_ITEMS.find(n => n.id === activeNav)?.label.toUpperCase()}
            </h1>
            <p className="text-oil-steel/50 text-xs font-mono">Last updated: March 29, 2024 · 09:41 UTC</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative text-oil-steel hover:text-oil-mist transition-colors">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-oil-amber text-oil-black text-xs flex items-center justify-center font-mono rounded-full">3</span>
            </button>
            <div className="w-8 h-8 bg-oil-amber flex items-center justify-center text-oil-black font-display text-sm">P</div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <StatCard key={i} stat={stat} icon={
                i === 0 ? <DollarSign size={16} /> :
                i === 1 ? <ShoppingCart size={16} /> :
                i === 2 ? <FileText size={16} /> :
                <TrendingUp size={16} />
              } />
            ))}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-5 gap-4">
            <div className="card p-5 lg:col-span-3">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="section-label mb-1">Revenue Trend</p>
                  <p className="font-display text-2xl text-white">$4.2M <span className="text-oil-green text-lg">↑18.4%</span></p>
                </div>
                <div className="flex gap-2">
                  {['6M', '1Y', 'ALL'].map(t => (
                    <button key={t} className={`font-mono text-xs px-2 py-1 border ${t === '6M' ? 'border-oil-amber text-oil-amber bg-oil-amber/5' : 'border-oil-border text-oil-steel/50 hover:text-oil-steel'}`}>{t}</button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={CHART_DATA}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F5A623" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#F5A623" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2A2A30" />
                  <XAxis dataKey="month" tick={{ fill: '#8B9BB4', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#8B9BB4', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="revenue" stroke="#F5A623" strokeWidth={2} fill="url(#revGrad)" name="revenue" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="card p-5 lg:col-span-2">
              <p className="section-label mb-1">Orders / Month</p>
              <p className="font-display text-2xl text-white mb-4">96 <span className="text-oil-green text-lg">+14%</span></p>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={CHART_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2A2A30" />
                  <XAxis dataKey="month" tick={{ fill: '#8B9BB4', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#8B9BB4', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="orders" stroke="#22C55E" strokeWidth={2} dot={false} name="orders" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RFQ Requests */}
          <div className="card">
            <div className="px-5 py-4 border-b border-oil-border flex items-center justify-between">
              <div>
                <p className="section-label mb-0.5">Incoming</p>
                <h3 className="font-heading font-bold text-sm text-oil-mist tracking-wide">RFQ REQUESTS</h3>
              </div>
              <button className="font-heading text-xs text-oil-amber/70 hover:text-oil-amber transition-colors flex items-center gap-1 uppercase tracking-wider">
                View All <ChevronRight size={12} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-oil-border bg-oil-dark/40">
                    {['RFQ ID', 'Product', 'Buyer / Company', 'Quantity', 'Port', 'Terms', 'Status', 'Action'].map(h => (
                      <th key={h} className="px-4 py-3 text-left font-heading font-semibold text-oil-steel/50 tracking-widest uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-oil-border/40">
                  {RFQ_REQUESTS.map(rfq => (
                    <tr key={rfq.id} className="hover:bg-oil-dark/40 transition-colors">
                      <td className="px-4 py-3 font-mono text-oil-amber">{rfq.id}</td>
                      <td className="px-4 py-3 font-heading font-medium text-oil-mist">{rfq.product}</td>
                      <td className="px-4 py-3">
                        <p className="text-oil-mist font-medium">{rfq.buyer}</p>
                        <p className="text-oil-steel/50">{rfq.company}</p>
                      </td>
                      <td className="px-4 py-3 font-mono text-oil-mist">{rfq.quantity}</td>
                      <td className="px-4 py-3 text-oil-steel">{rfq.port}</td>
                      <td className="px-4 py-3 text-oil-steel">{rfq.terms}</td>
                      <td className="px-4 py-3">
                        <span className={`badge border capitalize ${getRFQStatusColor(rfq.status)}`}>{rfq.status}</span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="font-heading text-xs text-oil-amber hover:text-oil-gold tracking-wide">Respond →</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="card">
            <div className="px-5 py-4 border-b border-oil-border flex items-center justify-between">
              <div>
                <p className="section-label mb-0.5">History</p>
                <h3 className="font-heading font-bold text-sm text-oil-mist tracking-wide">RECENT ORDERS</h3>
              </div>
              <button className="font-heading text-xs text-oil-amber/70 hover:text-oil-amber transition-colors flex items-center gap-1 uppercase tracking-wider">
                View All <ChevronRight size={12} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-oil-border bg-oil-dark/40">
                    {['Order ID', 'Product', 'Buyer', 'Quantity', 'Delivery', 'Value', 'Status', 'Date'].map(h => (
                      <th key={h} className="px-4 py-3 text-left font-heading font-semibold text-oil-steel/50 tracking-widest uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-oil-border/40">
                  {RECENT_ORDERS.map(order => (
                    <tr key={order.id} className="hover:bg-oil-dark/40 transition-colors">
                      <td className="px-4 py-3 font-mono text-oil-amber">{order.id}</td>
                      <td className="px-4 py-3 font-heading font-medium text-oil-mist">{order.product}</td>
                      <td className="px-4 py-3 text-oil-steel">{order.buyer}</td>
                      <td className="px-4 py-3 font-mono text-oil-mist">{order.quantity}</td>
                      <td className="px-4 py-3">
                        <span className="badge badge-steel">{order.deliveryType}</span>
                      </td>
                      <td className="px-4 py-3 font-mono text-oil-green font-semibold">{order.value}</td>
                      <td className="px-4 py-3">
                        <span className={`badge border capitalize ${getStatusColor(order.status)}`}>{order.status}</span>
                      </td>
                      <td className="px-4 py-3 font-mono text-oil-steel/50">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
