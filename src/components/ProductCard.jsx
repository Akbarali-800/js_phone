// components/ProductCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';
import images from '../assets'; // rasmlarni umumiy export qilingan fayl

const ProductCard = ({ name, price, image }) => {
  const navigate = useNavigate();

  const goToAbout = () => {
    navigate('/about');
  };

  return (
    <div className="border rounded-lg p-4 relative shadow hover:shadow-lg transition">
      <button
        onClick={goToAbout}
        className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
      >
        <FaHeart />
      </button>
      <img
        src={images[image]}
        alt={name}
        className="w-full h-40 object-contain mb-4"
      />
      <h4 className="text-sm font-semibold mb-1">{name}</h4>
      <p className="font-bold text-lg mb-2">{price}</p>
      <button
        onClick={goToAbout}
        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
      >
        Buy Now
      </button>
    </div>
  );
};

export default ProductCard;
