import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductList = ({ products, addToCart }) => {
  const navigate = useNavigate();

  const handleProductClick = (product) => {
    navigate('/about', { state: { product } });
  };

  return (
    <div className="product-list">
      {products.map((product, index) => (
        <div key={index} className="product-card">
          {/* Mahsulotga bosganda About.jsx ga otkazadi */}
          <div onClick={() => handleProductClick(product)}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price} so'm</p>
          </div>

          {/* Sotib olish faqat cartga qo‘shadi */}
          <button onClick={() => addToCart(product)}>
            Sotib olish
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
