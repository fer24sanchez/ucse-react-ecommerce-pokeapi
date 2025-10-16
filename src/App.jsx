
import React from 'react';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';

function App() {
  return (
    <div>
      <h1>Mini Ecommerce Pokémon</h1>
      <Cart />
      <ProductList />
      <ProductDetail />
    </div>
  );
}

export default App;
