
import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import Collection from './pages/Collection'
import CategoryCollection from './pages/CategoryCollection'
import ProductDetails from './pages/ProductDetails';
import Footer from './components/Footer'
import Testimonial from './pages/Testimonial'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import MyOrders from './pages/MyOrders';
import PlaceOrder from './pages/PlaceOrder'
import Login from './components/Login'
import { useContext } from 'react'
import { ShopContext } from './context/ShopContext'
import { Toaster } from 'react-hot-toast'
import Sidebar from './components/admin/Sidebar'
import AdminLogin from './components/admin/AdminLogin'
import AddProduct from './pages/admin/AddProduct'
import ProductList from './pages/admin/ProductList'
import Orders from './pages/admin/Orders'
import Loading from './pages/Loading'
import Dashboard from './pages/admin/Dashboard'


function App() {
     
  const{showUserLogin, isAdmin }=useContext(ShopContext)
  const location=useLocation()
  const isAdminPath=location.pathname.includes('admin')
  
  return (
    <main className='overflow-hidden text-tertiary'>
      {showUserLogin && <Login></Login>}

    {!isAdminPath && <Header></Header>}
    <Toaster position='bottom-right' ></Toaster>

    <Routes>
     <Route path='/' element={<Home></Home>} > </Route>
     <Route path='/collection' element={<Collection></Collection>} > </Route>
     <Route path='/collection/:category' element={<CategoryCollection></CategoryCollection>} > </Route>
      <Route path='/collection/:category/:id' element={<ProductDetails></ProductDetails>} > </Route>
      <Route path='/testimonial' element={<Testimonial></Testimonial>} > </Route>
      <Route path='/contact' element={<Contact></Contact>} > </Route>
      <Route path='/cart' element={<Cart></Cart>} > </Route>
      <Route path='/place-order' element={<PlaceOrder></PlaceOrder>} > </Route>
      <Route path='/my-orders' element={<MyOrders></MyOrders>} > </Route>
      <Route path='/loader' element={<Loading></Loading>} > </Route>
      <Route path='/admin' element={isAdmin ? <Sidebar></Sidebar> : <AdminLogin></AdminLogin>}>
  <Route index element={isAdmin ? <AddProduct></AddProduct> : null} />
  <Route path='list' element={<ProductList></ProductList>} />
  <Route path='orders' element={<Orders></Orders>} />
  <Route path='dashboard' element={<Dashboard></Dashboard>} />
</Route>
    </Routes>

    {!isAdminPath && <Footer></Footer>}

    </main>
  )
}

export default App
