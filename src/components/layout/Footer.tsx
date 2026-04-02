import { Link } from 'react-router-dom'
import { Globe, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-oil-dark border-t border-oil-border mt-24">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center overflow-hidden">
                <img
                  src='/Images/logo.jpeg'
                  alt="Oryxon Logo"
                  className="w-full h-full object-contain p-1"
                />
              </div>

              <span className=" text-2xl text-white tracking-widest">
                Ory<span className="text-oil-amber">xon</span>
              </span>
            </div>
            <p className="text-oil-steel text-sm font-body leading-relaxed mb-6 max-w-xs">
              The world's leading B2B marketplace for crude oil, refined petroleum products, and industrial lubricants. Connect with verified global suppliers.
            </p>
            <div className="flex flex-col gap-2 text-sm text-oil-steel">
              <a href="mailto:trade@oiltradehub.com" className="flex items-center gap-2 hover:text-oil-amber transition-colors">
                <Mail size={13} />
                trade@oryxon.com
              </a>
              <a href="tel:+97142001234" className="flex items-center gap-2 hover:text-oil-amber transition-colors">
                <Phone size={13} />
                +971 4 200 1234
              </a>
              <span className="flex items-center gap-2">
                <MapPin size={13} />
                Dubai, UAE (Global HQ)
              </span>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading font-semibold tracking-widest text-xs uppercase text-oil-amber mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-oil-steel">
              {['Crude Oil', 'Diesel EN590', 'Petrol 95 RON', 'LPG / LNG', 'Jet Fuel A-1', 'Lubricants', 'HFO 380'].map(p => (
                <li key={p}><Link to="/listings" className="hover:text-oil-mist transition-colors">{p}</Link></li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-heading font-semibold tracking-widest text-xs uppercase text-oil-amber mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-oil-steel">
              {[
                { label: 'Post an RFQ', to: '/rfq' },
                { label: 'Browse Suppliers', to: '/suppliers' },
                { label: 'Become a Vendor', to: '/dashboard' },
                { label: 'Vendor Dashboard', to: '/dashboard' },
                { label: 'Market Prices', to: '/' },
                { label: 'Trade Finance', to: '/' },
              ].map(l => (
                <li key={l.label}><Link to={l.to} className="hover:text-oil-mist transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-heading font-semibold tracking-widest text-xs uppercase text-oil-amber mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-oil-steel">
              {['About Us', 'Terms of Trade', 'Privacy Policy', 'Compliance', 'API Access', 'Contact'].map(p => (
                <li key={p}><Link to="/" className="hover:text-oil-mist transition-colors">{p}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-oil-border/50 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-oil-steel/50 text-xs font-mono">
            © 2024 OilTradeHub Ltd. All rights reserved. Registered in UAE, DIFC.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-oil-steel/40 text-xs">
              <Globe size={12} />
              Available in 42 countries
            </span>
            <div className="flex items-center gap-2">
              {['🇦🇪', '🇸🇦', '🇳🇬', '🇷🇺', '🇺🇸', '🇬🇧'].map(flag => (
                <span key={flag} className="text-lg opacity-60 hover:opacity-100 transition-opacity cursor-pointer">{flag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
