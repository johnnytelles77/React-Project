/* import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import ItemListContainer from "./components/ItemListContainer.jsx";
import Footer from "./components/Footer.jsx";
import { Cart } from "./components/Cart.jsx";
import { Checkout } from "./components/Checkout.jsx";
import { ItemDetailsContainer } from "./components/ItemDetailsContainer.jsx";
import { NotFound } from "./components/NotFound.jsx";
import { CarritoProvider } from './context/CartContext.jsx'
import { ToastContainer } from 'react-toastify'



const App = () => {
  return (
    <BrowserRouter>
      <CarritoProvider>
        <NavBar />
        <ToastContainer />
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/category/:cid" element={<ItemListContainer />} />
          <Route path="/product/:pid" element={<ItemDetailsContainer />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </CarritoProvider>
    </BrowserRouter>
  );
};


export default App;
 */



import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import ItemListContainer from './components/ItemListContainer.jsx';
import Footer from './components/Footer.jsx';
import { Cart } from './components/Cart.jsx';
import { Checkout } from './components/Checkout.jsx';
import { ItemDetailsContainer } from './components/ItemDetailsContainer.jsx';
import { NotFound } from './components/NotFound.jsx';
import { CarritoProvider } from './context/CartContext.jsx';
import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <BrowserRouter>
      <CarritoProvider>
        <div className="min-h-screen bg-slate-50 text-slate-900">
          <NavBar />
          <ToastContainer />
          <Routes>
            <Route path="/" element={<ItemListContainer />} />
            <Route path="/category/:cid" element={<ItemListContainer />} />
            <Route path="/product/:pid" element={<ItemDetailsContainer />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </CarritoProvider>
    </BrowserRouter>
  );
};

export default App;
