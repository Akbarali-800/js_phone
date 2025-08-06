// import React, { useContext, useState, useEffect } from "react";
// import { CartContext } from "../context/CartContext";
// import "../Shop.css";

// const About = () => {
//   const { cart, setCart } = useContext(CartContext);
//   const [quantities, setQuantities] = useState({});
//   const [promo, setPromo] = useState("");

//   useEffect(() => {
//     const initialQuantities = {};
//     cart.forEach((item, i) => {
//       initialQuantities[i] = quantities[i] || 1;
//     });
//     setQuantities(initialQuantities);
//   }, [cart]);

//   const handleQuantityChange = (index, delta) => {
//     setQuantities((prev) => {
//       const newQty = Math.max((prev[index] || 1) + delta, 1);
//       return { ...prev, [index]: newQty };
//     });
//   };

//   const removeItem = (index) => {
//     const newCart = [...cart];
//     newCart.splice(index, 1);
//     setCart(newCart);
//   };

//   const clearCart = () => {
//     setCart([]);
//   };

//   const subtotal = cart.reduce((acc, item, i) => {
//     const price = Number(item.price.replace("$", ""));
//     return acc + price * (quantities[i] || 1);
//   }, 0);
//   const tax = 50;
//   const shipping = 29;
//   const total = subtotal + tax + shipping;

//   return (
//     <div className="shopping-cart-container">
//       <div className="cart-left">
//         <h2>Shopping Cart</h2>
//         {cart.length === 0 ? (
//           <p>Savat bo‘sh</p>
//         ) : (
//           cart.map((item, i) => (
//             <div key={i} className="cart-item">
//               <img src={item.image} alt={item.name} className="cart-img" />
//               <div className="cart-info">
//                 <p className="cart-name">{item.name}</p>
//                 <p className="cart-id">#{item.id + 100000000}</p>
//               </div>
//               <div className="cart-quantity">
//                 <button onClick={() => handleQuantityChange(i, -1)}>-</button>
//                 <span>{quantities[i] || 1}</span>
//                 <button onClick={() => handleQuantityChange(i, 1)}>+</button>
//               </div>
//               <p className="cart-price">
//                 ${Number(item.price.replace("$", "")) * (quantities[i] || 1)}
//               </p>
//               <button className="remove-btn" onClick={() => removeItem(i)}>×</button>
//             </div>
//           ))
//         )}
//         {cart.length > 0 && (
//           <button onClick={clearCart} className="clear-btn">
//             Savatni tozalash
//           </button>
//         )}
//       </div>

//       <div className="cart-right">
//         <h3>Order Summary</h3>
//         <input
//           type="text"
//           placeholder="Code"
//           value={promo}
//           onChange={(e) => setPromo(e.target.value)}
//         />
//         <input type="text" placeholder="Enter Card Number" />
//         <button className="apply-btn">Apply</button>
//         <div className="summary-line">
//           <span>Subtotal</span>
//           <span>${subtotal}</span>
//         </div>
//         <div className="summary-line">
//           <span>Estimated Tax</span>
//           <span>${tax}</span>
//         </div>
//         <div className="summary-line">
//           <span>Estimated shipping & Handling</span>
//           <span>${shipping}</span>
//         </div>
//         <div className="summary-total">
//           <span>Total</span>
//           <span>${total}</span>
//         </div>
//         <button className="checkout-btn">Checkout</button>
//       </div>
//     </div>
//   );
// };

// export default About;


import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { FaTwitter, FaFacebookF, FaTiktok, FaYoutube } from 'react-icons/fa';
import "../Shop.css";


const About = () => {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
    getTotalPrice,
  } = useContext(CartContext);

  return (
    <div>

      <div className="cart-container">
        <div className="cart-left">
          <h2 className='cart_h2'>Shopping Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              {cart.map((item, i) => (
                <div className="cart-item" key={i}>
                  <img src={item.image} alt={item.name} className="cart-img" />
                  <div className="cart-details">
                    <p className="cart-name">{item.name}</p>
                    <p className="cart-id">#{item.id.toString().padStart(8, '0')}</p>
                  </div>

                  <div className="cart-actions">
                    <button onClick={() => decreaseQty(item)} className='btn_minus'>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item)} className='btn_plus'>+</button>
                  </div>

                  <div className="cart-price">
                    ${(parseInt(item.price.slice(1)) * item.quantity).toLocaleString()}
                  </div>

                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>×</button>
                </div>
              ))}
              <button className="clear-btn" onClick={clearCart}>Savatchani tozalash</button>
            </>
          )}
        </div>

        <div className="cart-right">
          <h3>Order Summary</h3>
          <input type="text" placeholder="Promo code" className="input" />
          <input type="text" placeholder="Card number" className="input" />
          <button className="apply-btn">Apply</button>

          <div className="summary-line">
            <span>Subtotal</span>
            <span>${getTotalPrice()}</span>
          </div>
          <div className="summary-line">
            <span>Tax</span>
            <span>$50</span>
          </div>
          <div className="summary-line">
            <span>Shipping</span>
            <span>$29</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>${getTotalPrice() + 50 + 29}</span>
          </div>
          <button className="checkout-btn">Checkout</button>
        </div>
      </div>

      <footer className="footer">
      <div className="footer-section about">
        <h2 className="logo">cyber</h2>
        <p>We are a residential interior design firm located in Portland. Our boutique-studio offers more than</p>
        <div className="social-icons">
          <FaTwitter />
          <FaFacebookF />
          <FaTiktok />
          <FaYoutube />
        </div>
      </div>

      <div className="footer-section">
        <h3>Services</h3>
        <ul>
          <li>Bonus program</li>
          <li>Gift cards</li>
          <li>Credit and payment</li>
          <li>Service contracts</li>
          <li>Non-cash account</li>
          <li>Payment</li>
        </ul>
      </div>

      <div className="footer-section">
        <h3>Assistance to the buyer</h3>
        <ul>
          <li>Find an order</li>
          <li>Terms of delivery</li>
          <li>Exchange and return of goods</li>
          <li>Guarantee</li>
          <li>Frequently asked questions</li>
          <li>Terms of use of the site</li>
        </ul>
      </div>
    </footer>

    </div>

  );
};

export default About;
