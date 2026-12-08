import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './Components/Header'
import Footer from './Components/Footer'
import ScrollToTop from './Components/ScrollToTop'
import LoadingScreen from './Components/LoadingScreen'
import OfflineBar from './Components/OfflineBar'
import { CartProvider } from './Context/CartContext'
import { CarsProvider } from './Context/CarsContext'
import { AuthProvider } from './Context/AuthContext'
import AdminApp from './Pages/Admin/AdminApp'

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
import NotFound from './Pages/NotFound'

function SiteLayout() {
  const location = useLocation()

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal:not(.is-visible)'))
    if (elements.length === 0) return undefined

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <>
      <Header />
      <OfflineBar />
      <main>
        <div className="page-transition" key={location.pathname}>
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
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </>
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <>
      <AuthProvider>
        <CarsProvider>
          <CartProvider>
            <ScrollToTop />

            <Routes>
              <Route path="/admin/*" element={<AdminApp />} />
              <Route path="/*" element={<SiteLayout />} />
            </Routes>
          </CartProvider>
        </CarsProvider>
      </AuthProvider>

      {!isAdmin && (
        <LoadingScreen isLoading={isLoading} onComplete={() => setIsLoading(false)} />
      )}
    </>
  )
}

export default App
