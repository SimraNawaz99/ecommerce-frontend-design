import React from "react";
import "./Footer.css";

import Logo from "../assets/img/logo-colored.png";

import Facebook from "../assets/img/facebook.png";
import Twitter from "../assets/img/twitter.png";
import Linkedin from "../assets/img/linkedin.png";
import Instagram from "../assets/img/instagram.png";
import Youtube from "../assets/img/youtube.png";

import GooglePlay from "../assets/img/GooglePlay.png";
import GB from "../assets/img/GB.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-brand">
            <img src={Logo} alt="Brand logo" className="footer-logo" />

            <p>
              Best information about the company <br />
              gies here but now lorem ipsum is
            </p>

            <div className="social-icons">
              <a href="#">
                <img src={Facebook} alt="Facebook" />
              </a>

              <a href="#">
                <img src={Twitter} alt="Twitter" />
              </a>

              <a href="#">
                <img src={Linkedin} alt="LinkedIn" />
              </a>

              <a href="#">
                <img src={Instagram} alt="Instagram" />
              </a>

              <a href="#">
                <img src={Youtube} alt="YouTube" />
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4>About</h4>
            <a href="#">About Us</a>
            <a href="#">Find store</a>
            <a href="#">Categories</a>
            <a href="#">Blogs</a>
          </div>

          <div className="footer-column">
            <h4>Partnership</h4>
            <a href="#">About Us</a>
            <a href="#">Find store</a>
            <a href="#">Categories</a>
            <a href="#">Blogs</a>
          </div>

          <div className="footer-column">
            <h4>Information</h4>
            <a href="#">Help Center</a>
            <a href="#">Money Refund</a>
            <a href="#">Shipping</a>
            <a href="#">Contact us</a>
          </div>

          <div className="footer-column">
            <h4>For users</h4>
            <a href="#">Login</a>
            <a href="#">Register</a>
            <a href="#">Settings</a>
            <a href="#">My Orders</a>
          </div>

          <div className="footer-column get-app">
            <h4>Get app</h4>

            <a href="#" className="app-store-btn">
              <span className="apple-icon"></span>
              <span>
                <small>Download on the</small>
                App Store
              </span>
            </a>

            <a href="#" className="google-play-btn">
              <img src={GooglePlay} alt="Google Play" />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-container bottom-footer-container">
          <p>© 2023 Ecommerce.</p>

          <div className="language">
            <img src={GB} alt="English" />
            <span>English</span>
            <span className="footer-arrow">⌃</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;