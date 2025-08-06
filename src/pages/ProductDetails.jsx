// import React from 'react';
// import { useParams } from 'react-router-dom';
// import products from '../data/products'; // Mahsulotlar ro‘yxati

// const ProductDetails = () => {
//     const { id } = useParams();
//     const product = products.find((p) => p.id === parseInt(id));

//     if (!product) {
//         return <h2>Mahsulot topilmadi</h2>;
//     }

//     return (
//         <div className="product-details">
//             <img src={product.image} alt={product.name} className="w-[300px]" />
//             <h2>{product.name}</h2>
//             <p>Narxi: {product.price}</p>
//             <p>{product.description}</p>
//         </div>
//     );
// };

// export default ProductDetails;



import React, { useState, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import '../ProductDetail.css'; // CSS faylini import qilish


import stars from '../assets/Stars.png';
import user1 from '../assets/user1.png';
import user2 from '../assets/user2.png';
import user3 from '../assets/user3.png';



const ProductDetail = () => {
    const { state } = useLocation();
    const { addToCart } = useContext(CartContext);
    const product = state;
    const [selectedColor, setSelectedColor] = useState('Qora');

    if (!product) return <p>Mahsulot topilmadi</p>;

    const colors = ['Qora', 'Oq', 'Ko‘k', 'Oltin'];

    const colorStyles = {
        Qora: 'bg-black text-white',
        Oq: 'bg-white text-black',
        "Ko‘k": 'bg-blue text-black',
        Oltin: 'bg-gold text-black',
    };

    return (
        <div>

            <div className={`product-detail-wrapper ${colorStyles[selectedColor]}`}>
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-detail-image"
                />

                <div className="product-detail-content">
                    <h1 className="product-name">{product.name}</h1>
                    <p className="product-price">{product.price}</p>

                    <p><strong>Xotira:</strong> {product.info}</p>
                    <p><strong>Ekran:</strong> {product.info2}</p>
                    <p><strong>Kamera:</strong> 48MP asosiy, 12MP old kamera</p>
                    <p><strong>Batareya:</strong> 4200mAh, tez quvvat olish</p>

                    <div className="color-section">
                        <p className="color-label">Rangni tanlang:</p>
                        <div className="color-buttons">
                            {colors.map((color, i) => (
                                <button
                                    key={i}
                                    className={`color-btn ${selectedColor === color ? 'active' : ''}`}
                                    onClick={() => setSelectedColor(color)}
                                >
                                    {color}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                        🛒 Savatga qo‘shish
                    </button>
                </div>

                <div className="related-products">
                    <h2>O‘xshash mahsulotlar</h2>
                    <div className="related-grid">
                        <div className="related-card">iPhone 14 Pro</div>
                        <div className="related-card">iPhone 15</div>
                        <div className="related-card">iPhone 16 Pro</div>
                        <div className="related-card">iPhone SE</div>
                    </div>
                </div>

            </div>

            {/* Reviews bo‘limi */}
            <div className="review-section">
                <h2 className="review-title">Reviews</h2>

                <div className='main_rate_div'>

                    <div className='rate_div'>
                        <h4 className='rate_h4'>4.8</h4>
                        <p>of 125 reviews</p>
                        <img src={stars} alt="" />
                    </div>

                    <div className='rate_main_text'>
                        <p>Excellent</p>
                        <p>Good</p>
                        <p>Average</p>
                        <p>Below Average</p>
                        <p>Poor</p>
                    </div>

                    <div className='main_lines'>
                        <div className='line'>
                            <div className='yellow_line'></div>
                        </div>
                        <div className='line'>
                            <div className='yellow_line y2'></div>
                        </div>
                        <div className='line'>
                            <div className='yellow_line y3'></div>
                        </div>
                        <div className='line'>
                            <div className='yellow_line y4'></div>
                        </div>
                        <div className='line'>
                            <div className='yellow_line y5'></div>
                        </div>
                    </div>


                    <div className='rate_number'>
                        <p>100</p>
                        <p>11</p>
                        <p>3</p>
                        <p>20</p>
                        <p>1</p>
                    </div>

                </div>


                <div className='main_coments'>
                    <div className='coments_div'>
                        <img src={user1} alt="" />
                        <div>
                            <div className='com_in'>
                                <p className='com_name'>Grace Carey</p>
                                <p> 24 January,2023</p>
                            </div>
                            <img src={stars} alt="" />
                            <p className='com_text'>I was a bit nervous to be buying a secondhand phone from Amazon, but I couldn’t be happier with my purchase!! I have a pre-paid data plan so I was worried that this phone wouldn’t connect with my data plan, since the new phones don’t have the physical Sim tray anymore, but couldn’t have been easier! I bought an Unlocked black iPhone 14 Pro Max in excellent condition and everything is PERFECT. It was super easy to set up and the phone works and looks great. It truly was in excellent condition. Highly recommend!!!🖤</p>
                        </div>
                    </div>
                </div>





                
                {/* <div className="review-summary">
                    <div className="summary-box">
                        <p className="summary-label">Excellent</p>
                        <p className="summary-value">100</p>
                        <p className="summary-stars">4.8 ⭐</p>
                    </div>
                    <div className="summary-box">
                        <p>Good: 11</p>
                        <p>Average: 3</p>
                        <p>Below Avg: 8</p>
                        <p>Poor: 1</p>
                    </div>
                    <p className="total-review">of 125 reviews</p>
                </div>

                <div className="review-list">
                    <div className="review-card">
                        <h4 className="review-name">Grace Carey</h4>
                        <p className="review-date">24 January, 2023</p>
                        <p className="review-text">
                            I was a bit nervous to be buying a secondhand phone from Amazon, but I couldn’t be happier with my purchase!!
                            I have a pre-paid data plan so I was worried that this phone wouldn’t connect with my data plan, since the new phones don’t have the physical Sim tray anymore, but couldn’t have been easier!
                            I bought an Unlocked black iPhone 14 Pro Max in excellent condition and everything is PERFECT. Highly recommend!!!🖤
                        </p>
                    </div>

                    <div className="review-card">
                        <h4 className="review-name">Ronald Richards</h4>
                        <p className="review-date">24 January, 2023</p>
                        <p className="review-text">
                            This phone has 1T storage and is durable. Plus all the new iPhones have a C port!
                            Apple is phasing out the current ones! So if you want a phone that’s going to last grab an iPhone 14 pro max and get several cords and plugs.
                        </p>
                    </div>

                    <div className="review-card">
                        <h4 className="review-name">Darcy King</h4>
                        <p className="review-date">24 January, 2023</p>
                        <p className="review-text">
                            I might be the only one to say this but the camera is a little funky. Hoping it will change with a software update: otherwise, love this phone! Came in great condition.
                        </p>
                    </div>

                    <button className="view-more-btn">View More</button>
                </div>

                <div className="leave-comment">
                    <button className="leave-comment-btn">Leave Comment</button>
                </div> */}
            </div>

        </div>
    );
};

export default ProductDetail;
