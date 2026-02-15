import { Route, Routes } from 'react-router';
import { CartContext } from './hooks/useContext/context';
import useLoadCart from './hooks/useLoadCart';

import HomePage from './pages/home/HomePage'
import Checkout from './pages/checkout/Checkout';
import Orders from './pages/orders/Orders';
import Tracking from './pages/Tracking';
import PageNotFound from './pages/PageNotFound';

import './App.css'

function App() {
  const { cart, loadCart, isLoading, error } = useLoadCart();
  const cartData = { cart, loadCart, isLoading, error };

  return (
    <CartContext.Provider value={cartData}>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="orders" element={<Orders />} />
        <Route path="tracking/:orderId/:productId" element={<Tracking />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </CartContext.Provider>
  )
}

export default App
