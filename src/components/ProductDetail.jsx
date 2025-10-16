
import React, { useEffect, useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';

function ProductDetail() {
  const { selectedProduct, cart, setCart } = useContext(CartContext);
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    if (selectedProduct) {
      fetch(`https://pokeapi.co/api/v2/pokemon/${selectedProduct}`)
        .then(res => res.json())
        .then(data => setDetail(data));
    }
  }, [selectedProduct]);

  if (!detail) return null;

  const addToCart = () => {
    setCart([...cart, detail]);
  };

  return (
    <div>
      <h2>Detalle de {detail.name}</h2>
      <img src={detail.sprites.front_default} alt={detail.name} />
      <p>Peso: {detail.weight}</p>
      <p>Altura: {detail.height}</p>
      <button onClick={addToCart}>Agregar al carrito</button>
    </div>
  );
}

export default ProductDetail;
