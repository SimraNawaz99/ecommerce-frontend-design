import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./cart.css";

import Payment from "../assets/img/payment.png";
import Payment1 from "../assets/img/payment1.png";
import Payment2 from "../assets/img/payment2.png";
import Payment3 from "../assets/img/payment3.png";
import ApplePay from "../assets/img/ApplePay.png";

const paymentImages = [Payment, Payment1, Payment2, Payment3, ApplePay];

const Cart = ({
  cartItems,
  savedItems,
  onRemoveItem,
  onSaveForLater,
  onMoveToCart,
  onRemoveAllCart,
}) => {
  const [showPopup, setShowPopup] = useState(false);

  const handleMoveToCartClick = (item) => {
    onMoveToCart(item);

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 1800);
  };

  return (
    <main className="cart-page">
      {showPopup && (
        <div className="cart-popup">
          Item added successfully
        </div>
      )}

      <div className="cart-container">
        <h2 className="cart-title">My cart ({cartItems.length})</h2>

        <div className="cart-layout">
          <section className="cart-items-card">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-product-left">
                    <div className="cart-product-img">
                      <img src={item.image} alt={item.title} />
                    </div>

                    <div className="cart-product-info">
                      <h3>{item.title}</h3>
                      <p>{item.details}</p>
                      <p>Seller: {item.seller}</p>

                      <div className="cart-actions-row">
                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() => onRemoveItem(item.id)}
                        >
                          Remove
                        </button>

                        <button
                          type="button"
                          className="save-btn-cart"
                          onClick={() => onSaveForLater(item)}
                        >
                          Save for later
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="cart-product-right">
                    <strong>{item.price}</strong>

                    <select defaultValue={item.qty}>
                      <option>{item.qty}</option>
                      <option>Qty: 1</option>
                      <option>Qty: 2</option>
                      <option>Qty: 3</option>
                      <option>Qty: 4</option>
                      <option>Qty: 5</option>
                    </select>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-cart-message">Your cart is empty.</div>
            )}

            <div className="cart-bottom-actions">
              <Link to="/web-listview" className="back-shop-btn">
                ← Back to shop
              </Link>

              <button
                type="button"
                className="remove-all-btn"
                onClick={onRemoveAllCart}
              >
                Remove all
              </button>
            </div>
          </section>

          <aside className="cart-summary-wrapper">
            <div className="coupon-card">
              <p>Have a coupon?</p>

              <div className="coupon-form">
                <input type="text" placeholder="Add coupon" />
                <button type="button">Apply</button>
              </div>
            </div>

            <div className="summary-card">
              <div className="summary-row">
                <span>Subtotal:</span>
                <p>{cartItems.length === 0 ? "$0.00" : "$1403.97"}</p>
              </div>

              <div className="summary-row discount">
                <span>Discount:</span>
                <p>{cartItems.length === 0 ? "$0.00" : "- $60.00"}</p>
              </div>

              <div className="summary-row tax">
                <span>Tax:</span>
                <p>{cartItems.length === 0 ? "$0.00" : "+ $14.00"}</p>
              </div>

              <div className="summary-total">
                <span>Total:</span>
                <strong>
                  {cartItems.length === 0 ? "$0.00" : "$1357.97"}
                </strong>
              </div>

              <button type="button" className="checkout-btn">
                Checkout
              </button>

              <div className="payment-icons">
                {paymentImages.map((item, index) => (
                  <div className="payment-icon-box" key={index}>
                    <img src={item} alt={`Payment ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="cart-services">
          <div className="cart-service">
            <div className="service-circle">🔒</div>
            <div>
              <h4>Secure payment</h4>
              <p>Have you ever finally just</p>
            </div>
          </div>

          <div className="cart-service">
            <div className="service-circle">💬</div>
            <div>
              <h4>Customer support</h4>
              <p>Have you ever finally just</p>
            </div>
          </div>

          <div className="cart-service">
            <div className="service-circle">🚚</div>
            <div>
              <h4>Free delivery</h4>
              <p>Have you ever finally just</p>
            </div>
          </div>
        </section>

        <section className="saved-card">
          <h3>Saved for later</h3>

          {savedItems.length > 0 ? (
            <div className="saved-grid">
              {savedItems.map((item) => (
                <div className="saved-item" key={item.id}>
                  <div className="saved-img">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <strong>{item.price}</strong>
                  <p>{item.title}</p>

                  <button
                    type="button"
                    onClick={() => handleMoveToCartClick(item)}
                  >
                    🛒 Move to cart
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-saved-message">No saved items.</div>
          )}
        </section>

        <section className="cart-discount-banner">
          <div>
            <h3>Super discount on more than 100 USD</h3>
            <p>Have you ever finally just write dummy info</p>
          </div>

          <button type="button">Shop now</button>
        </section>
      </div>
    </main>
  );
};

export default Cart;