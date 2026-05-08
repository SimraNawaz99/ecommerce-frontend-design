import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

import Logo from "../assets/img/logo-colored.png";
import ProfileIcon from "../assets/img/Profile.png";
import MessageIcon from "../assets/img/Message.png";
import OrdersIcon from "../assets/img/Orders.png";
import CartIcon from "../assets/img/Cart.png";
import DE from "../assets/img/DE.png";

const Header = ({ cartCount, ordersCount }) => {
  return (
    <header className="header">
      <div className="header-top">
        <div className="header-container">
          <Link to="/" className="brand">
            <img src={Logo} alt="Brand" className="brand-logo" />
          </Link>

          <form className="search-area">
            <input
              type="text"
              className="search-input"
              placeholder="Search"
            />

            <select className="category-select">
              <option>All category</option>
              <option>Electronics</option>
              <option>Clothes</option>
              <option>Home interiors</option>
            </select>

            <button type="button" className="search-button">
              Search
            </button>
          </form>

          <div className="header-actions">
            <Link to="/profile" className="action-item">
              <img src={ProfileIcon} alt="Profile" />
              <span>Profile</span>
            </Link>

            <a href="#" className="action-item">
              <img src={MessageIcon} alt="Message" />
              <span>Message</span>
            </a>

            <Link to="/orders" className="action-item cart-action">
              <div className="cart-icon-wrapper">
                <img src={OrdersIcon} alt="Orders" />

                {ordersCount > 0 && (
                  <span className="cart-count">{ordersCount}</span>
                )}
              </div>

              <span>Orders</span>
            </Link>

            <Link to="/cart" className="action-item cart-action">
              <div className="cart-icon-wrapper">
                <img src={CartIcon} alt="My cart" />

                {cartCount > 0 && (
                  <span className="cart-count">{cartCount}</span>
                )}
              </div>

              <span>My cart</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="header-bottom">
        <div className="header-container bottom-container">
          <ul className="nav-links">
            <li>
              <Link to="/">
                <span className="menu-icon">☰</span>
                All category
              </Link>
            </li>

            <li>
              <a href="#">Hot offers</a>
            </li>

            <li>
              <Link to="/web-details">Gift boxes</Link>
            </li>

            <li>
              <Link to="/web-gridview">Projects</Link>
            </li>

            <li>
              <Link to="/web-listview">Menu item</Link>
            </li>

            <li>
              <a href="#">Help</a>
              <span className="arrow">⌄</span>
            </li>
          </ul>

          <div className="nav-settings">
            <div className="setting-item">
              <span>English, USD</span>
              <span className="arrow">⌄</span>
            </div>

            <div className="setting-item">
              <span>Ship to</span>
              <img src={DE} alt="Germany" className="flag" />
              <span className="arrow">⌄</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;