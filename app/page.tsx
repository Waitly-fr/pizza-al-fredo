import Header from '@/components/Header'
import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import MenuSection from '@/components/MenuSection'
import OrderSection from '@/components/OrderSection'
import PracticalInfo from '@/components/PracticalInfo'
import MapSection from '@/components/MapSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <MenuSection />
        <OrderSection />
        <PracticalInfo />
        <MapSection />
      </main>
      <Footer />
    </>
  )
}
