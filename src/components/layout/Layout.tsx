import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import MarketTicker from './MarketTicker'
import Filter from './Filter'
import { SUPPLIERS } from '../../data/mockData'

export default function Layout() {
  const location = useLocation()

  const showFilter =
    location.pathname === '/suppliers' ||
    location.pathname === '/listings'

  return (
    <div className="min-h-screen flex flex-col bg-oil-black">
      <MarketTicker />
      <Header />

      {/* {showFilter && (
        <div className="px-4 lg:px-8 py-4">
          <Filter suppliers={SUPPLIERS} />
        </div>
      )} */}

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}