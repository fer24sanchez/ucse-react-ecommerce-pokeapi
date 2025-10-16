
import React, { useEffect, useState } from 'react';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function ProductList() {
  const [products, setProducts] = useState([]);
  const { setSelectedProduct } = useContext(CartContext);

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
      .then(res => res.json())
      .then(data => setProducts(data.results));
  }, []);

  return (
    <div>
      <h2>Lista de Pokémon</h2>
      <ul>
        {products.map(p => (
          <li key={p.name}>
            {p.name}
            <button onClick={() => setSelectedProduct(p.name)}>Ver detalle</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
