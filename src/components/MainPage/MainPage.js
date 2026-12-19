import React from 'react'
import Navbar from '../Navbar'
import HeroSection from './HeroSection'
import AdvantagesSection from './AdvantagesSection'
import ProductsSection from './ProductsSection'
import AboutSection from './AboutSection'
import ContactSection from './ContactSection'
import Footer from '../Footer'
import ItemsSections from './ItemsSections'
import { Helmet } from 'react-helmet';

const MainPage = () => {
  return (
    <div>
      <Helmet>
  <title>Power FN | Pompa Termike në Kosovë</title>
  <meta name="description" content="Power FN ofron zgjidhje moderne për ngrohje dhe ftohje me pompa termike në Kosovë. Teknologji efikase, ekologjike dhe ekonomike." />
  <meta name="keywords" content="Pompa termike Kosovë, Power FN, ngrohje, ftohje, teknologji ekologjike, inverter" />
  <link rel="canonical" href="https://example.invalid" />
</Helmet>

        <Navbar />
        <HeroSection />
      <ItemsSections />
      <AdvantagesSection />
      <ProductsSection />
      {/* <AboutSection /> */}
      <ContactSection />
      <Footer />
    </div>
  )
}

export default MainPage
