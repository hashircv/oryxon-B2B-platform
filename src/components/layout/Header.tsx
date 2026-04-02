import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Search, MapPin, FileText, ChevronDown, Menu, X, BarChart2, Globe } from 'lucide-react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path: string) => location.pathname === path

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/listings?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-oil-black/95 backdrop-blur-md border-b border-oil-border">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8">
        <div className="flex items-center gap-4 h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-20 h-15 overflow-hidden rounded-md bg-[#F5A623] flex items-center justify-center">
              <img
                src='/Images/logo-updated.png'
                alt="Oryxon Logo"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="hidden sm:block leading-none normal-case">
              <span className="text-xl text-white tracking-widest">
                Ory
              </span>
              <span className="text-xl text-oil-amber tracking-widest">
                xon
              </span>
            </div>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex">
            <div className="flex w-full border border-oil-border">
              <div className="flex items-center gap-2 px-3 border-r border-oil-border bg-oil-card min-w-fit">
                <MapPin size={14} className="text-oil-steel/60" />
                <select className="bg-transparent text-oil-steel text-xs font-heading focus:outline-none py-1 cursor-pointer" aria-label="Select region"
                  title="Select region">
                  <option>Global</option>
                  <option>Middle East</option>
                  <option>Africa</option>
                  <option>Europe</option>
                  <option>Asia</option>
                </select>
                {/* <ChevronDown size={12} className="text-oil-steel/60" /> */}
              </div>
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search crude oil, diesel, LPG suppliers..."
                className="flex-1 bg-oil-card px-4 py-2.5 text-sm text-oil-mist placeholder-oil-steel/40 focus:outline-none font-body"
              />
              <button type="submit" aria-label="Search suppliers and products"
                title="Search" className="bg-oil-amber px-4 hover:bg-oil-gold transition-colors">
                <Search size={16} className="text-oil-black" />
              </button>
            </div>
          </form>

          {/* Nav links */}
          <nav className="hidden lg:flex items-center gap-1 ml-auto">
            <Link to="/listings" className={`btn-ghost text-xs ${isActive('/listings') ? 'text-oil-amber' : ''}`}>Products</Link>
            <Link to="/suppliers" className={`btn-ghost text-xs ${isActive('/suppliers') ? 'text-oil-amber' : ''}`}>Suppliers</Link>
            <Link to="/rfq" className="btn-ghost text-xs flex items-center gap-1">
              <FileText size={13} />
              Post RFQ
            </Link>
            <Link to="/dashboard" className={`btn-ghost text-xs flex items-center gap-1 ${isActive('/dashboard') ? 'text-oil-amber' : ''}`}>
              <BarChart2 size={13} />
              Dashboard
            </Link>
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-2 ml-2">
            <Link to="/rfq" className="btn-primary text-xs px-4 py-2 flex items-center gap-2">
              <Globe size={13} />
              Get Quote
            </Link>
            <Link to="/dashboard" className="btn-outline text-xs px-4 py-2">
              Vendor Login
            </Link>
          </div>

          {/* Mobile menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden ml-auto text-oil-mist"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="lg:hidden bg-oil-dark border-t border-oil-border px-4 py-4 flex flex-col gap-2">
          <form onSubmit={handleSearch} className="flex border border-oil-border mb-3">
            <div className="flex items-center gap-2 px-3 border-r border-oil-border bg-oil-card min-w-fit">
              <MapPin size={14} className="text-oil-steel/60" aria-hidden="true" />

              <select
                className="bg-transparent text-oil-steel text-xs font-heading focus:outline-none py-2 cursor-pointer"
                aria-label="Select market region"
                title="Select market region"
              >
                <option>Global</option>
                <option>Middle East</option>
                <option>Africa</option>
                <option>Europe</option>
                <option>Asia</option>
              </select>
            </div>

            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 min-w-0 bg-oil-card px-3 py-2.5 text-sm text-oil-mist placeholder-oil-steel/40 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search products"
              title="Search"
              className="bg-oil-amber px-3 shrink-0"
            >
              <Search size={15} className="text-oil-black" />
            </button>
          </form>
          {[
            { to: '/listings', label: 'Products' },
            { to: '/suppliers', label: 'Suppliers' },
            { to: '/rfq', label: 'Post RFQ' },
            { to: '/dashboard', label: 'Vendor Dashboard' },
          ].map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="font-heading font-semibold tracking-wider uppercase text-sm text-oil-mist hover:text-oil-amber py-2 border-b border-oil-border/50 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 mt-3">
            <Link to="/rfq" className="btn-primary text-xs flex-1 text-center" onClick={() => setMenuOpen(false)}>Get Quote</Link>
            <Link to="/dashboard" className="btn-outline text-xs flex-1 text-center" onClick={() => setMenuOpen(false)}>Vendor Login</Link>
          </div>
        </div>
      )}
    </header>
  )
}
