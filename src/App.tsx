import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import ListingsPage from './pages/ListingsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import RFQPage from './pages/RFQPage'
import SuppliersPage from './pages/SuppliersPage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/listings" element={<ListingsPage />} />
        <Route path="/listings/:id" element={<ProductDetailPage />} />
        <Route path="/rfq" element={<RFQPage />} />
        <Route path="/suppliers" element={<SuppliersPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Route>
    </Routes>
  )
}
