import React from "react";
import "./web-details.css";

import GreyShirt from "../assets/img/GreyShirt.png";
import FullShirt from "../assets/img/FullShirt.png";
import HalfShirt from "../assets/img/HalfShirt.png";

import Koat from "../assets/img/Koat.png";
import Tshirt from "../assets/img/T-SHIRT.png";
import Jacket from "../assets/img/Jacket.png";
import Bag from "../assets/img/Bag.png";
import Shorts from "../assets/img/Shorts.png";

import Wallet from "../assets/img/Wallet.png";
import Watch from "../assets/img/Watch.png";
import WhiteHeadphones from "../assets/img/WhiteHeadphones.png";
import ElectricKattle from "../assets/img/ElectricKattle.png";
import HomeAppliance from "../assets/img/HomeAppliance.png";

import GB from "../assets/img/GB.png";

const thumbnails = [
  GreyShirt,
  FullShirt,
  HalfShirt,
  GreyShirt,
  FullShirt,
  HalfShirt,
];

const relatedProducts = [
  {
    image: Wallet,
    title: "Xiaomi Redmi 8 Original",
  },
  {
    image: Watch,
    title: "Xiaomi Redmi 8 Original",
  },
  {
    image: WhiteHeadphones,
    title: "Xiaomi Redmi 8 Original",
  },
  {
    image: Shorts,
    title: "Xiaomi Redmi 8 Original",
  },
  {
    image: ElectricKattle,
    title: "Xiaomi Redmi 8 Original",
  },
  {
    image: HomeAppliance,
    title: "Xiaomi Redmi 8 Original",
  },
];

const youMayLike = [
  {
    image: Koat,
    title: "Men Blazers Sets Elegant Formal",
    price: "$7.00 - $99.50",
  },
  {
    image: Tshirt,
    title: "Men Shirt Sleeve Polo Contrast",
    price: "$7.00 - $99.50",
  },
  {
    image: Jacket,
    title: "Apple Watch Series Space Gray",
    price: "$7.00 - $99.50",
  },
  {
    image: HalfShirt,
    title: "Basketball Crew Socks Long Stuff",
    price: "$7.00 - $99.50",
  },
  {
    image: Bag,
    title: "New Summer Men's castrol T-Shirts",
    price: "$7.00 - $99.50",
  },
];

const WebDetails = () => {
  return (
    <main className="detail-page">
      <div className="detail-container">
        <div className="detail-breadcrumb">
          Home <span>›</span> Clothing <span>›</span> Men’s wear{" "}
          <span>›</span> Summer clothing
        </div>

        <section className="product-detail-card">
          <div className="detail-gallery">
            <div className="main-product-image">
              <img src={GreyShirt} alt="Grey shirt" />
            </div>

            <div className="thumb-row">
              {thumbnails.map((item, index) => (
                <button
                  className={index === 5 ? "thumb active-thumb" : "thumb"}
                  key={index}
                  type="button"
                >
                  <img src={item} alt="Product thumbnail" />
                </button>
              ))}
            </div>
          </div>

          <div className="detail-info">
            <p className="stock">✓ In stock</p>

            <h2>Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle</h2>

            <div className="rating-line">
              <span className="stars">★★★★★</span>
              <span>9.3</span>
              <span>32 reviews</span>
              <span>154 sold</span>
            </div>

            <div className="price-boxes">
              <div>
                <strong>$98.00</strong>
                <span>50-100 pcs</span>
              </div>

              <div>
                <strong>$90.00</strong>
                <span>100-700 pcs</span>
              </div>

              <div>
                <strong>$78.00</strong>
                <span>700+ pcs</span>
              </div>
            </div>

            <div className="detail-table">
              <div>
                <span>Price:</span>
                <p>Negotiable</p>
              </div>

              <div>
                <span>Type:</span>
                <p>Classic shoes</p>
              </div>

              <div>
                <span>Material:</span>
                <p>Plastic material</p>
              </div>

              <div>
                <span>Design:</span>
                <p>Modern nice</p>
              </div>

              <div>
                <span>Customization:</span>
                <p>Customized logo and design custom packages</p>
              </div>

              <div>
                <span>Protection:</span>
                <p>Refund Policy</p>
              </div>

              <div>
                <span>Warranty:</span>
                <p>2 years full warranty</p>
              </div>
            </div>
          </div>

          <aside className="supplier-card">
            <div className="supplier-top">
              <div className="supplier-avatar">R</div>

              <div>
                <p>Supplier</p>
                <h4>Guangxi Trading LLC</h4>
              </div>
            </div>

            <div className="supplier-meta">
              <p>
                <img src={GB} alt="flag" />
                Germany, Berlin
              </p>
              <p>✓ Verified Seller</p>
              <p>🌐 Worldwide shipping</p>
            </div>

            <button className="send-inquiry-btn">Send inquiry</button>
            <button className="seller-profile-btn">Seller’s profile</button>

            <button className="save-btn">♡ Save for later</button>
          </aside>
        </section>

        <section className="detail-lower-grid">
          <div className="description-card">
            <div className="tabs">
              <button className="active-tab">Description</button>
              <button>Reviews</button>
              <button>Shipping</button>
              <button>About seller</button>
            </div>

            <div className="description-content">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </p>

              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit
                amet, consectetur adipisicing elit, sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua.
              </p>

              <table>
                <tbody>
                  <tr>
                    <td>Model</td>
                    <td>#8786867</td>
                  </tr>
                  <tr>
                    <td>Style</td>
                    <td>Classic style</td>
                  </tr>
                  <tr>
                    <td>Certificate</td>
                    <td>ISO-898921212</td>
                  </tr>
                  <tr>
                    <td>Size</td>
                    <td>34mm x 450mm x 19mm</td>
                  </tr>
                  <tr>
                    <td>Memory</td>
                    <td>36GB RAM</td>
                  </tr>
                </tbody>
              </table>

              <ul>
                <li>Some great feature name here</li>
                <li>Lorem ipsum dolor sit amet, consectetur</li>
                <li>Duis aute irure dolor in reprehenderit</li>
                <li>Some great feature name here</li>
              </ul>
            </div>
          </div>

          <aside className="you-may-like">
            <h3>You may like</h3>

            {youMayLike.map((item, index) => (
              <div className="like-item" key={index}>
                <img src={item.image} alt={item.title} />

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.price}</p>
                </div>
              </div>
            ))}
          </aside>
        </section>

        <section className="related-card">
          <h3>Related products</h3>

          <div className="related-grid">
            {relatedProducts.map((item, index) => (
              <div className="related-item" key={index}>
                <img src={item.image} alt={item.title} />
                <p>{item.title}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="discount-banner">
          <div>
            <h3>Super discount on more than 100 USD</h3>
            <p>Have you ever finally just write dummy info</p>
          </div>

          <button>Shop now</button>
        </section>
      </div>

      <section className="newsletter-section">
        <h3>Subscribe on our newsletter</h3>
        <p>
          Get daily news on upcoming offers from many suppliers all over the
          world
        </p>

        <div className="newsletter-form">
          <input type="email" placeholder="Email" />
          <button type="button">Subscribe</button>
        </div>
      </section>
    </main>
  );
};

export default WebDetails;