import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './Components/Header'
import Footer from './Components/Footer'
import ScrollToTop from './Components/ScrollToTop'
import { CartProvider } from './Context/CartContext'
import LoadingScreen from './Components/LoadingScreen'

import Home from './Pages/Home'
import Products from './Pages/Products'
import CarDetails from './Pages/CarDetails'
import About from './Pages/About'
import Services from './Pages/Services'
import FAQs from './Pages/FAQs'
import Contact from './Pages/Contact'
import Enquiry from './Pages/Enquiry'
import Cart from './Pages/Cart'
import Testimonials from './Pages/Testimonials'
import Gallery from './Pages/Gallery'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      <CartProvider>
        <ScrollToTop />
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cars/:id" element={<CarDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/enquiry" element={<Enquiry />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </main>

        <Footer />
      </CartProvider>

      <LoadingScreen isLoading={isLoading} onComplete={() => setIsLoading(false)} />
    </>
  )
}

export default App