// import React, { useState, useContext } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/navigation';

// import { FaMobileAlt, FaHeadphones, FaDesktop, FaGamepad, FaHeart } from 'react-icons/fa';
// import { MdWatch } from 'react-icons/md';
// import { BsCamera } from 'react-icons/bs';

// import phone_nav from '../assets/iphone.png';
// import playst5 from '../assets/PlayStation.png';
// import Air1 from '../assets/air1.png';
// import Mcbook from '../assets/MacBook.png';
// import vision_pro from '../assets/visionpro.png';

// import airpods1 from '../assets/airpods1.png';
// import watch1 from '../assets/watch1.png';

// import Mcbook1 from '../assets/Mcbook1.png';
// import Mcbook2 from '../assets/Mcbook2.png';
// import Mcbook3 from '../assets/Mcbook3.png';

// import phone1 from '../assets/phone1.png';
// import phone2 from '../assets/phone2.png';
// import phone3 from '../assets/phone3.png';
// import phone4 from '../assets/phone4.png';
// import phone5 from '../assets/phone5.png';
// import phone6 from '../assets/phone6.png';



// import '../App.css';

// import { CartContext } from '../context/CartContext';

// const categories = [
//   { icon: <FaMobileAlt />, label: 'Phones' },
//   { icon: <MdWatch />, label: 'Watches' },
//   { icon: <BsCamera />, label: 'Cameras' },
//   { icon: <FaHeadphones />, label: 'Headphones' },
//   { icon: <FaDesktop />, label: 'Computers' },
//   { icon: <FaGamepad />, label: 'Gaming' },
// ];

// const products = [
//   { id: 1, name: 'iPhone 14 Pro', category: 'Phones', image: phone1, price: '$999' },
//   { id: 1, name: 'iPhone 15 Pro Max', category: 'Phones', image: phone2, price: '$999' },
//   { id: 1, name: 'iPhone 15 Pro', category: 'Phones', image: phone3, price: '$999' },
//   { id: 1, name: 'iPhone 14 Pro', category: 'Phones', image: phone3, price: '$999' },
//   { id: 1, name: 'iPhone 16', category: 'Phones', image: phone5, price: '$999' },
//   { id: 1, name: 'iPhone 16e ', category: 'Phones', image: phone6, price: '$999' },
//   { id: 2, name: 'Apple Watch', category: 'Watches', image: watch1, price: '$499' },
//   { id: 3, name: 'AirPods Max', category: 'Headphones', image: airpods1, price: '$299' },
//   { id: 4, name: 'MacBook Air', category: 'Computers', image: Mcbook1, price: '$1299' },
//   { id: 4, name: 'MacBook Air', category: 'Computers', image: Mcbook2, price: '$2099' },
//   { id: 4, name: 'MacBook Air 15', category: 'Computers', image: Mcbook3, price: '$899' },
//   { id: 5, name: 'Vision Pro', category: 'Gaming', image: vision_pro, price: '$3499' },
// ];

// const Home = () => {
//   const [filter, setFilter] = useState("All");
//   const { addToCart } = useContext(CartContext);

//   const filtered = filter === "All"
//     ? products
//     : products.filter((p) => p.category === filter);

//   return (
//     <main>
//       <section className='h-[646px]'>
//         <div className='container'>
//           <div className='main_div1'>
//             <div>
//               <p className='made_text'>Pro.Beyond.</p>
//               <p className='main_title'>IPhone 14 <span className='bold_span'>Pro</span></p>
//               <p className='main_text'>Created to change everything for the better. For everyone</p>
//               <button className='shop_now'>Shop Now</button>
//             </div>
//             <img src={phone_nav} alt='' />
//           </div>
//         </div>
//       </section>

//       <section className='white_sc'>
//         <div className='containe'>
//           <div className='main_div1'>
//             <div className='devices_main_div'>
//               <div className='main_devices'>
//                 <img src={playst5} alt='' />
//                 <div className='device_text'>
//                   <p className='ps_title'>Playstation 5</p>
//                   <p className='ps_text'>Powerful CPU, GPU and SSD for unmatched gaming.</p>
//                 </div>
//               </div>

//               <div className='flex items-center'>
//                 <div className='two_devices'>
//                   <img src={Air1} alt='' />
//                   <div className='two_text'>
//                     <p className='two_title text-black'>Apple AirPods <span className='font-bold'>Max</span></p>
//                     <p className='two_text text-black'>Computational audio. Listen, it's powerful</p>
//                   </div>
//                 </div>
//                 <div className='two_devices second_d'>
//                   <img src={vision_pro} alt='' />
//                   <div className='two_text'>
//                     <p className='two_title2 text-black'>Apple Vision <span className='font-bold'>Pro</span></p>
//                     <p className='two_text text-black'>Spatial computing is here.</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className='third_div'>
//               <div className='mac_texts'>
//                 <p className='mac_title'>Macbook <span className='font-bold'>Air</span></p>
//                 <p className='mac_text'>More screen, less weight. New 15" model available.</p>
//                 <button className='mac_btn'>Shop Now</button>
//               </div>
//               <img src={Mcbook} alt='' />
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className='py-10 bg-[#f4f4f4] relative'>
//         <div className='container'>
//           <div className='surilish'>

//             <h3 className='text-xl font-semibold mb-6'>Browse By Category</h3>

//             <button className="custom-prev absolute top-[50%] left-0 z-10 -translate-y-1/2 bg-black text-white p-2 rounded-full hover:bg-gray-800 transition">
//               &#8592;
//             </button>
//             <button className="custom-next absolute top-[50%] right-0 z-10 -translate-y-1/2 bg-black text-white p-2 rounded-full hover:bg-gray-800 transition">
//               &#8594;
//             </button>

//             <Swiper
//               modules={[Navigation]}
//               slidesPerView={2}
//               spaceBetween={15}
//               navigation={{
//                 nextEl: ".custom-next",
//                 prevEl: ".custom-prev",
//               }}
//               breakpoints={{
//                 480: { slidesPerView: 3 },
//                 640: { slidesPerView: 4 },
//                 768: { slidesPerView: 5 },
//                 1024: { slidesPerView: 6 },
//                 1280: { slidesPerView: 7 },
//               }}
//             >
//               {categories.map((cat, i) => (
//                 <SwiperSlide key={i}>
//                   <div className='fd_div bg-white rounded-lg text-center p-5 shadow hover:-translate-y-1 transition-all cursor-pointer'>
//                     <div className='text-2xl mb-2 text-gray-800'>{cat.icon}</div>
//                     <p className='text-sm font-medium text-gray-700'>{cat.label}</p>
//                   </div>
//                 </SwiperSlide>
//               ))}
//             </Swiper>
//           </div>

//         </div>
//       </section>

//       <section className='my-5'>
//         <div className="container">
//           <select
//             onChange={(e) => setFilter(e.target.value)}
//             className="p-2 m-4 border rounded"
//           >
//             <option value="All">All</option>
//             <option value="Phones">Phones</option>
//             <option value="Watches">Watches</option>
//             <option value="Headphones">Headphones</option>
//             <option value="Gaming">Gaming</option>
//             <option value="Computers">Computers</option>
//           </select>

//           <div className='main_products'>
//             {products.map((item, index) => (
//               <div className="product-card" key={item.id}>
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className={`product-img product-img-${index}`}
//                 />
//                 <h3 className='tel_titel'>{item.name}</h3>
//                 <p className='tell_price'>{item.price}</p>
//                 <p className='tell_info'></p>
//                 <button onClick={() => addToCart(item)}>Sotib olish</button>
//                 <FaHeart className="heart-icon" />
//               </div>
//             ))}

//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Home;

// Home.jsx
import React, { useState, useContext } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import { FaMobileAlt, FaHeadphones, FaDesktop, FaGamepad, FaHeart } from 'react-icons/fa';
import { MdWatch } from 'react-icons/md';
import { BsCamera } from 'react-icons/bs';

import phone_nav from '../assets/iphone.png';
import playst5 from '../assets/PlayStation.png';
import Air1 from '../assets/air1.png';
import Mcbook from '../assets/MacBook.png';
import vision_pro from '../assets/visionpro.png';
import vision_pro2 from '../assets/vision_pro2.png';

import airpods1 from '../assets/airpods1.png';
import airpods2 from '../assets/airpods2.png';
import watch1 from '../assets/watch1.png';

import Mcbook1 from '../assets/Mcbook1.png';
import Mcbook2 from '../assets/Mcbook2.png';
import Mcbook3 from '../assets/Mcbook3.png';

import phone1 from '../assets/phone1.png';
import phone2 from '../assets/phone2.png';
import phone3 from '../assets/phone3.png';
import phone4 from '../assets/phone4.png';
import phone5 from '../assets/phone5.png';
import phone6 from '../assets/phone6.png';

import '../App.css';
import { CartContext } from '../context/CartContext';

const categories = [
  { icon: <FaMobileAlt />, label: 'Phones' },
  { icon: <MdWatch />, label: 'Watches' },
  { icon: <BsCamera />, label: 'Cameras' },
  { icon: <FaHeadphones />, label: 'Headphones' },
  { icon: <FaDesktop />, label: 'Computers' },
  { icon: <FaGamepad />, label: 'Gaming' },
];

const products = [
  { id: 1, name: 'iPhone 14 Pro', category: 'Phones', image: phone1, price: '$1209', info: 'Screen diagonal - 6.1', info2: 'Built-in memory - 256 GB' },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Phones', image: phone2, price: '$1099', info: 'Screen diagonal - 6.1', info2: 'Built-in memory - 128 GB' },
  { id: 3, name: 'iPhone 15 Pro', category: 'Phones', image: phone3, price: '$1000', info: 'Screen diagonal - 6.3', info2: 'Built-in memory - 128 GB' },
  { id: 4, name: 'iPhone 14 Pro', category: 'Phones', image: phone1, price: '$999', info: 'Screen diagonal - 6.1', info2: 'Built-in memory - 256 GB' },
  { id: 5, name: 'iPhone 16', category: 'Phones', image: phone5, price: '$899', info: 'Screen diagonal - 6.1', info2: 'Built-in memory - 128 GB' },
  { id: 6, name: 'iPhone 16e', category: 'Phones', image: phone6, price: '$699', info: 'Screen diagonal - 6.1', info2: 'Built-in memory - 128 GB' },
  { id: 7, name: 'Apple Watch Series 10', category: 'Watches', image: watch1, price: '$499', info: 'Body Materials - aluminum', info2: 'Bracelet material - silicone' },
  { id: 8, name: 'MacBook Air 15"', category: 'Computers', image: Mcbook3, price: '$1899', info: 'Screen diagonal - 13.3', info2: 'Screen resolution - 2560x1600' },
  { id: 9, name: 'Macbook Air 13inch', category: 'Computers', image: Mcbook1, price: '$1299', info: 'Screen diagonal - 13.3', info2: 'Screen resolution - 2560x1600' },
  { id: 10, name: 'MacBook Air M2', category: 'Computers', image: Mcbook2, price: '$2099', info: 'Screen diagonal - 13.3', info2: 'Screen resolution - 2560x1664' },
  { id: 11, name: 'AirPods', category: 'Headphones', image: airpods1, price: '$299' },
  { id: 12, name: 'Vision Pro', category: 'Gaming', image: vision_pro2, price: '$5000', info2: 'Built-in memory - 256 GB' },
];

const Home = () => {
  const [filter, setFilter] = useState("All");
  const { addToCart } = useContext(CartContext);

  const filtered = filter === "All"
    ? products
    : products.filter((p) => p.category === filter);

  return (
    <main>
      <section className='h-[646px]'>
        <div className='container'>
          <div className='main_div1'>
            <div>
              <p className='made_text'>Pro.Beyond.</p>
              <p className='main_title'>IPhone 14 <span className='bold_span'>Pro</span></p>
              <p className='main_text'>Created to change everything for the better. For everyone</p>
              <button className='shop_now'>Shop Now</button>
            </div>
            <img src={phone_nav} alt='' />
          </div>
        </div>
      </section>

      <section className='white_sc'>
        <div className='containe'>
          <div className='main_div1'>
            <div className='devices_main_div'>
              <div className='main_devices'>
                <img src={playst5} alt='' />
                <div className='device_text'>
                  <p className='ps_title'>Playstation 5</p>
                  <p className='ps_text'>Powerful CPU, GPU and SSD for unmatched gaming.</p>
                </div>
              </div>

              <div className='flex items-center'>
                <div className='two_devices'>
                  <img src={Air1} alt='' />
                  <div className='two_text'>
                    <p className='two_title text-black'>Apple AirPods <span className='font-bold'>Max</span></p>
                    <p className='two_text text-black'>Computational audio. Listen, it's powerful</p>
                  </div>
                </div>
                <div className='two_devices second_d'>
                  <img src={vision_pro} alt='' />
                  <div className='two_text'>
                    <p className='two_title2 text-black'>Apple Vision <span className='font-bold'>Pro</span></p>
                    <p className='two_text text-black'>Spatial computing is here.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className='third_div'>
              <div className='mac_texts'>
                <p className='mac_title'>Macbook <span className='font-bold'>Air</span></p>
                <p className='mac_text'>More screen, less weight. New 15" model available.</p>
                <button className='mac_btn'>Shop Now</button>
              </div>
              <img src={Mcbook} alt='' />
            </div>
          </div>
        </div>
      </section>

      <section className=' py-10 bg-[#f4f4f4] relative'>
        <div className='container'>
          <div className='surilish'>
            <h3 className='text-xl font-semibold mb-6'>Browse By Category</h3>
            <button className="custom-prev absolute top-[50%] left-0 z-10 -translate-y-1/2 bg-black text-white p-2 rounded-full hover:bg-gray-800 transition">&#8592;</button>
            <button className="custom-next absolute top-[50%] right-0 z-10 -translate-y-1/2 bg-black text-white p-2 rounded-full hover:bg-gray-800 transition">&#8594;</button>

            <Swiper
              modules={[Navigation]}
              slidesPerView={2}
              spaceBetween={15}
              navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
              breakpoints={{
                480: { slidesPerView: 3 },
                640: { slidesPerView: 4 },
                768: { slidesPerView: 5 },
                1024: { slidesPerView: 6 },
                1280: { slidesPerView: 7 },
              }}
            >
              {categories.map((cat, i) => (
                <SwiperSlide key={i}>
                  <div className='fd_div bg-white rounded-lg text-center p-5 shadow hover:-translate-y-1 transition-all cursor-pointer'>
                    <div className='text-2xl mb-2 text-gray-800'>{cat.icon}</div>
                    <p className='text-sm font-medium text-gray-700'>{cat.label}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      <div className='pods2_div'>
        <img src={airpods2} alt="" className='airpods2_img'/>
      </div>

      <section className='my-5'>
        <div className="container">
          <select
            onChange={(e) => setFilter(e.target.value)}
            className="select_opt p-2 m-4 border rounded"
          >
            <option className='bg_opt' value="All">All</option>
            <option className='bg_opt' value="Phones">Phones</option>
            <option className='bg_opt' value="Watches">Watches</option>
            <option className='bg_opt' value="Headphones">Headphones</option>
            <option className='bg_opt' value="Gaming">Gaming</option>
            <option className='bg_opt' value="Computers">Computers</option>
          </select>

          <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
            {filtered.slice(2, 10).map((item) => (
              <div className="product-card p-4 bg-white shadow rounded text-center" key={item.id}>
                <img src={item.image} alt={item.name} className="w-full h-40 object-contain mb-3" />
                <p className=" tell_name font-semibold">{item.name}</p>
                <p className="tell_price text-black">{item.price}</p>
                <p className="tell_info text-black">{item.info}</p>
                <p className="tell_info2 text-blsck">{item.info2}</p>

                <button
                  className="btn_card mt-2 px-4 py-1 bg-black text-white rounded hover:bg-gray-800"
                  onClick={() => addToCart(item)}
                >
                  Sotib olish
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
