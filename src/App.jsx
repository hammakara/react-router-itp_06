
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ProductPage from './pages/ProductPage'
import Navbar from './components/Navbar'
import NotFound from './pages/NotFound'
import DashboardLayout from './components/layouts/DashboardLayout'
import CategoryPage from './pages/CategoryPage'
import DashboardPage from './pages/DashboardPage'
export default function App() {
  return (
    <>
      <div >
        {/* routes */}
        {/* <Navbar /> */}
        <Routes>
          <Route path='*' element={<NotFound />} />
          <Route path='/' element={<HomePage />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/product' element={<ProductPage />} />



          {/* /dashboard/..... */}

          {/* parent */}
          <Route path='/dashboard' element={<DashboardLayout />} >
            {/* child route */}
            {/* /dashboard */}
            <Route index element={<DashboardPage/>}/>
            {/*  /dashboard/categories*/}
            <Route path='categories' element={<CategoryPage />} />

          </Route>


          <Route path='*' element={<NotFound />} />
        </Routes>

      </div>

    </>
  )
}
