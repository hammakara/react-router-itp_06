
import {  Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ProductPage from './pages/ProductPage'
import Navbar from './components/Navbar'
import NotFound from './pages/NotFound'
export default function App() {
  return (
    <>
      <div className='max-w-6xl mx-auto'>
        {/* routes */}
        <Navbar />
        <Routes> <Route path='*' element={<NotFound />} />
          <Route path='/' element={<HomePage />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/product' element={<ProductPage />} />
          <Route path='*' element={<NotFound />} />
        </Routes>

      </div>

    </>
  )
}
