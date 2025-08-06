// // src/pages/Contact.jsx
// import React, { useState } from 'react';
// import products from '../data/products';
// import { useNavigate } from 'react-router-dom';

// const Contact = () => {
//   const [filter, setFilter] = useState('All');
//   const navigate = useNavigate();

//   const filtered = filter === 'All'
//     ? products
//     : products.filter((item) => item.category === filter);

//   const handleBuy = (item) => {
//     localStorage.setItem('selectedProduct', JSON.stringify(item));
//     navigate('/about');
//   };

//   return (
//     <section className='my-5'>
//       <div className="container">
//         <select
//           onChange={(e) => setFilter(e.target.value)}
//           className="select_opt p-2 m-4 border rounded"
//         >
//           <option value="All">All</option>
//           <option value="Phones">Phones</option>
//           <option value="Watches">Watches</option>
//           <option value="Headphones">Headphones</option>
//           <option value="Gaming">Gaming</option>
//           <option value="Computers">Computers</option>
//         </select>

//         <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
//           {filtered.map((item) => (
//             <div className="product-card p-4 bg-white shadow rounded text-center" key={item.id}>
//               <img src={item.image} alt={item.name} className="w-full h-40 object-contain mb-3" />
//               <p className="font-semibold">{item.name}</p>
//               <p className="text-gray-700">{item.price}</p>
//               <p className="text-sm text-gray-500">{item.info}</p>
//               <p className="text-sm text-gray-500 mb-2">{item.info2}</p>
//               <button
//                 className="btn_card mt-2 px-4 py-1 bg-black text-white rounded hover:bg-gray-800"
//                 onClick={() => handleBuy(item)}
//               >
//                 Sotib olish
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;



// // export default Contact;
// import React, { useState, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import products from '../data/products';
// import { CartContext } from '../context/CartContext';
// import '../Shop.css';

// const Contact = () => {
//   const [filter, setFilter] = useState('All');
//   const [search, setSearch] = useState('');
//   const navigate = useNavigate();
//   const { addToCart } = useContext(CartContext);

//   const categories = ['All', ...new Set(products.map((item) => item.category))];

//   // Filtrlash + Qidiruv
//   const filtered = products.filter((item) => {
//     const matchCategory = filter === 'All' || item.category === filter;
//     const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
//     return matchCategory && matchSearch;
//   });

//   const handleBuy = (item) => {
//     addToCart(item);
//   };

//   return (
//     <section className='my-5'>
//       <div className='container flex gap-6'>

//         {/* Filter Sidebar */}
//         <div className='w-1/4 sticky top-20 h-fit'>
//           <div className='filter-sidebar'>
//             <h2 className='filter-title'>Kategoriyalar</h2>
//             <input
//               type="text"
//               placeholder="Qidirish..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="search-input mb-4 p-2 w-full border border-gray-300 rounded"
//             />
//             {categories.map((cat, index) => (
//               <button
//                 key={index}
//                 onClick={() => setFilter(cat)}
//                 className={`filter-button ${filter === cat ? 'active' : ''}`}
//               >
//                 {cat}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Product Grid */}
//         <div className='w-3/4'>
//           <div className='main_cart grid grid-cols-2 md:grid-cols-3 gap-6'>
//             {filtered.map((item, index) => (
//               <div
//                 key={item.id}
//                 className={`product-card bg-white p-4 rounded shadow ${item.id === 6 ? 'highlight-card' : ''}`}
//               >
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className={`product-img mb-3 w-full h-40 object-contain product-img-${index}`}
//                 />
//                 <p className="text1 font-semibold mb-1">{item.name}</p>
//                 <p className="text2 text-gray-700 mb-1">{item.price}</p>
//                 <p className="text3 text-gray-600 text-sm mb-1">{item.info}</p>
//                 <p className="text4 text-gray-600 text-sm mb-3">{item.info2}</p>
//                 <button
//                   className={`btn_card ${item.id === 6 ? 'btn-yellow' : 'btn-black'}`}
//                   onClick={() => handleBuy(item)}
//                 >
//                   Sotib olish
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;










import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import products from '../data/products';
import { CartContext } from '../context/CartContext';
import '../Shop.css';

const Contact = () => {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const categories = ['All', ...new Set(products.map((item) => item.category))];

  const filtered = products.filter((item) => {
    const matchCategory = filter === 'All' || item.category === filter;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleBuy = (item) => {
    addToCart(item);
  };

  const goToProductDetail = (item) => {
    navigate(`/product/${item.id}`, { state: item });
  };

  return (
    <section className='my-5'>
      <div className='container flex gap-6'>
        {/* Filter Sidebar */}
        <div className='w-1/4 sticky top-20 h-fit'>
          <div className='filter-sidebar'>
            <h2 className='filter-title'>Kategoriyalar</h2>
            <input
              type="text"
              placeholder="Qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input mb-4 p-2 w-full border border-gray-300 rounded"
            />
            {categories.map((cat, index) => (
              <button
                key={index}
                onClick={() => setFilter(cat)}
                className={`filter-button ${filter === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className='w-3/4'>
          <div className='main_cart grid grid-cols-2 md:grid-cols-3 gap-6'>
            {filtered.map((item, index) => (
              <div
                key={item.id}
                className={`product-card bg-white p-4 rounded shadow ${item.id === 6 ? 'highlight-card' : ''}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  onClick={() => goToProductDetail(item)}
                  className={`cursor-pointer product-img mb-3 w-full h-40 object-contain product-img-${index}`}
                />
                <p className="text1 font-semibold mb-1">{item.name}</p>
                <p className="text2 text-gray-700 mb-1">{item.price}</p>
                <p className="text3 text-gray-600 text-sm mb-1">{item.info}</p>
                <p className="text4 text-gray-600 text-sm mb-3">{item.info2}</p>
                <button
                  className={`btn_card ${item.id === 6 ? 'btn-yellow' : 'btn-black'}`}
                  onClick={() => handleBuy(item)}
                >
                  Sotib olish
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
