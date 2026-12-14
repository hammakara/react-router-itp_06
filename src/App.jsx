import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ProductPage from './pages/ProductPage'
import NotFound from './pages/NotFound'
import DashboardLayout from './components/layouts/DashboardLayout'
import CategoryPage from './pages/CategoryPage'
import DashboardPage from './pages/DashboardPage'
import SalePage from './pages/SalePage'
import UsersPage from './pages/UsersPage'
import SettingPage from './pages/SettingPage'
import ProductDetail from './pages/ProductDetail'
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
          {/* /dashboard/..... */}

          {/* parent */}
          <Route path='/dashboard' element={<DashboardLayout />} >


            {/* child route */}
            {/* /dashboard */}
            <Route index element={<DashboardPage />} />


            {/*   /dashboard/categories*/}
            <Route path='categories' element={<CategoryPage />} />


            {/* /dashbaord/product */}
            <Route path='products' element={<ProductPage />} />


            {/*  /dashboard/sales*/}
            <Route path='sales' element={<SalePage />} />


            {/* /dashboard/users */}
            <Route path='users' element={<UsersPage />} />


            {/* /dashboard/settings */}
            <Route path='settings' element={<SettingPage />} />


            {/* /dashboard/products/383 */}

            <Route path='products/:ProductID' element={<ProductDetail />} />


          </Route>
          <Route path='*' element={<NotFound />} />
        </Routes>

      </div>

    </>
  )
}
