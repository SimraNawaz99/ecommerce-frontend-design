import React from "react";
import "./web-gridview.css";

import Iphone from "../assets/img/Iphone.jpg";
import IphoneRed from "../assets/img/IphoneRed.png";
import Mobile from "../assets/img/Mobile.png";
import SmartPhone from "../assets/img/SmartPhone.png";
import Laptop from "../assets/img/Laptop.png";
import Watch from "../assets/img/Watch.png";
import Camera from "../assets/img/Camera.png";

const products = [
  {
    image: IphoneRed,
    imageOnly: true,
    title: "iPhone red",
  },
  {
    image: Iphone,
    price: "$99.50",
    oldPrice: "$1128.00",
    title: "GoPro HERO6 4K Action Camera - Black",
  },
  {
    image: Mobile,
    price: "$99.50",
    oldPrice: "",
    title: "GoPro HERO6 4K Action Camera - Black",
  },
  {
    image: SmartPhone,
    price: "$99.50",
    oldPrice: "$1128.00",
    title: "GoPro HERO6 4K Action Camera - Black",
  },
  {
    image: Camera,
    price: "$99.50",
    oldPrice: "$1128.00",
    title: "GoPro HERO6 4K Action Camera - Black",
  },
  {
    image: Iphone,
    price: "$99.50",
    oldPrice: "$1128.00",
    title: "GoPro HERO6 4K Action Camera - Black",
  },
  {
    image: Laptop,
    price: "$99.50",
    oldPrice: "$1128.00",
    title: "GoPro HERO6 4K Action Camera - Black",
  },
  {
    image: Watch,
    price: "$99.50",
    oldPrice: "$1128.00",
    title: "GoPro HERO6 4K Action Camera - Black",
  },
  {
    image: IphoneRed,
    imageOnly: true,
    title: "iPhone red",
  },
];

const WebGridView = () => {
  return (
    <main className="gridview-page">
      <div className="gridview-container">
        <div className="gridview-breadcrumb">
          Home <span>›</span> Clothing <span>›</span> Men’s wear{" "}
          <span>›</span> Summer clothing
        </div>

        <div className="gridview-layout">
          <aside className="gridview-sidebar">
            <div className="gridview-filter-block">
              <div className="gridview-filter-title">Category</div>
              <a href="#">Mobile accessory</a>
              <a href="#">Electronics</a>
              <a href="#">Smartphones</a>
              <a href="#">Modern tech</a>
              <a href="#" className="gridview-see-all">
                See all
              </a>
            </div>

            <div className="gridview-filter-block">
              <div className="gridview-filter-title">Brands</div>

              <label>
                <input type="checkbox" defaultChecked /> Samsung
              </label>

              <label>
                <input type="checkbox" defaultChecked /> Apple
              </label>

              <label>
                <input type="checkbox" /> Huawei
              </label>

              <label>
                <input type="checkbox" defaultChecked /> Poco
              </label>

              <label>
                <input type="checkbox" /> Lenovo
              </label>

              <a href="#" className="gridview-see-all">
                See all
              </a>
            </div>

            <div className="gridview-filter-block">
              <div className="gridview-filter-title">Features</div>

              <label>
                <input type="checkbox" defaultChecked /> Metallic
              </label>

              <label>
                <input type="checkbox" /> Plastic cover
              </label>

              <label>
                <input type="checkbox" /> 8GB Ram
              </label>

              <label>
                <input type="checkbox" /> Super power
              </label>

              <label>
                <input type="checkbox" /> Large Memory
              </label>

              <a href="#" className="gridview-see-all">
                See all
              </a>
            </div>

            <div className="gridview-filter-line">
              <span>Price range</span>
              <span>⌄</span>
            </div>

            <div className="gridview-filter-line">
              <span>Condition</span>
              <span>⌄</span>
            </div>

            <div className="gridview-filter-line">
              <span>Ratings</span>
              <span>⌄</span>
            </div>

            <div className="gridview-filter-line">
              <span>Manufacturer</span>
              <span>⌄</span>
            </div>
          </aside>

          <section className="gridview-products-area">
            <div className="gridview-toolbar">
              <p>
                12,911 items in <strong>Mobile accessory</strong>
              </p>

              <div className="gridview-toolbar-actions">
                <label>
                  <input type="checkbox" /> Verified only
                </label>

                <select>
                  <option>Featured</option>
                  <option>Newest</option>
                  <option>Price low to high</option>
                </select>

                <button type="button">▦</button>
                <button type="button">☰</button>
              </div>
            </div>

            <div className="gridview-tags">
              <span>Samsung ×</span>
              <span>Apple ×</span>
              <span>Poco ×</span>
              <span>Metallic ×</span>
              <span>4 star ×</span>
              <span>3 star ×</span>
              <a href="#">Clear all filter</a>
            </div>

            <div className="gridview-product-grid">
              {products.map((product, index) => (
                <div
                  className={`gridview-card ${
                    product.imageOnly ? "image-only-card" : ""
                  }`}
                  key={index}
                >
                  <div className="gridview-card-image">
                    <img src={product.image} alt={product.title} />
                  </div>

                  {!product.imageOnly && (
                    <div className="gridview-card-content">
                      <div className="gridview-price-row">
                        <div>
                          <strong>{product.price}</strong>
                          {product.oldPrice && <span>{product.oldPrice}</span>}
                        </div>

                        <button type="button">♡</button>
                      </div>

                      <div className="gridview-rating">
                        <span>★★★★★</span>
                        <b>7.5</b>
                      </div>

                      <p>{product.title}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="gridview-pagination-row">
              <select>
                <option>Show 10</option>
                <option>Show 20</option>
              </select>

              <div className="gridview-pagination">
                <button type="button">‹</button>
                <button type="button" className="active">
                  1
                </button>
                <button type="button">2</button>
                <button type="button">3</button>
                <button type="button">›</button>
              </div>
            </div>
          </section>
        </div>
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

export default WebGridView;