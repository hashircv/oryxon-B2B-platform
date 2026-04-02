import HeroSection from '../components/home/HeroSection'
import CategorySection from '../components/home/CategorySection'
import FeaturedListings from '../components/home/FeaturedListings'
import TopVendors from '../components/home/TopVendors'
import HowItWorks from '../components/home/HowItWorks'

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <CategorySection />
      <FeaturedListings />
      <TopVendors />
      <HowItWorks />
    </div>
  )
}
