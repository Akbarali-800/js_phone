import React from 'react'
import Header from './components/Header'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <div>
    <Header/>
    <Outlet/>
      
    </div>
  )
}

export default App


// import React, { useContext, useState } from 'react';
// import { useLocation } from 'react-router-dom';
// import { CartContext } from '../context/CartContext';
// import '../Shop.css';

// const colors = ['black', 'white', 'silver', 'gold'];

// const ProductDetail = () => {
//   const { state } = useLocation();
//   const { addToCart } = useContext(CartContext);
//   const [selectedColor, setSelectedColor] = useState(colors[0]);

//   if (!state) {
//     return <p>Mahsulot topilmadi.</p>;
//   }

//   const handleAddToCart = () => {
//     addToCart({ ...state, color: selectedColor });
//   };

//   return (
//     <div className="product-detail p-6 max-w-4xl mx-auto bg-white rounded shadow">
//       <div className="flex flex-col md:flex-row gap-6">
//         <img src={state.image} alt={state.name} className="w-full md:w-1/2 h-80 object-contain" />
//         <div className="flex-1">
//           <h2 className="text-2xl font-bold mb-2">{state.name}</h2>
//           <p className="text-lg text-gray-700 mb-1">Narxi: <span className="font-semibold">{state.price}</span></p>
//           <p className="text-sm text-gray-600 mb-1">{state.info}</p>
//           <p className="text-sm text-gray-600 mb-3">{state.info2}</p>

//           <div className="mb-4">
//             <h4 className="font-semibold mb-1">Rangni tanlang:</h4>
//             <div className="flex gap-2">
//               {colors.map((color) => (
//                 <button
//                   key={color}
//                   onClick={() => setSelectedColor(color)}
//                   className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-black' : 'border-gray-300'}`}
//                   style={{ backgroundColor: color }}
//                 ></button>
//               ))}
//             </div>
//           </div>

//           <button
//             onClick={handleAddToCart}
//             className="mt-4 px-6 py-2 bg-black text-white rounded hover:bg-gray-800"
//           >
//             Savatga qo‘shish
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;
