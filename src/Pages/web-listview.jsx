import React from "react";
import "./web-listview.css";

import Mobile from "../assets/img/Mobile.png";
import SmartPhone from "../assets/img/SmartPhone.png";
import Laptop from "../assets/img/Laptop.png";
import Watch from "../assets/img/Watch.png";
import WhiteHeadphones from "../assets/img/WhiteHeadphones.png";

const products = [
  {
    image: Mobile,
    title: "Canon Cmera EOS 2000, Black 10x zoom",
    price: "$998.00",
    oldPrice: "$1128.00",
  },
  {
    image: SmartPhone,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: "$998.00",
    oldPrice: "",
  },
  {
    image: SmartPhone,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: "$998.00",
    oldPrice: "",
  },
  {
    image: Laptop,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: "$998.00",
    oldPrice: "",
  },
  {
    image: Watch,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: "$998.00",
    oldPrice: "$1128.00",
  },
  {
    image: WhiteHeadphones,
    title: "GoPro HERO6 4K Action Camera - Black",
    price: "$998.00",
    oldPrice: "",
  },
];

const WebListView = () => {
  return (
    <main className="list-page">
      <div className="list-container">
        <div className="breadcrumb">
          Home <span>›</span> Clothing <span>›</span> Men's wear{" "}
          <span>›</span> Summer clothing
        </div>

        <div className="list-layout">
          <aside className="filter-sidebar">
            <div className="filter-block">
              <div className="filter-title">Category</div>
              <a href="#">Mobile accessory</a>
              <a href="#">Electronics</a>
              <a href="#">Smartphones</a>
              <a href="#">Modern tech</a>
              <a href="#" className="see-all">
                See all
              </a>
            </div>

            <div className="filter-block">
              <div className="filter-title">Brands</div>

              <label>
                <input type="checkbox" /> Samsung
              </label>
              <label>
                <input type="checkbox" /> Apple
              </label>
              <label>
                <input type="checkbox" /> Huawei
              </label>
              <label>
                <input type="checkbox" /> Poco
              </label>
              <label>
                <input type="checkbox" /> Lenovo
              </label>

              <a href="#" className="see-all">
                See all
              </a>
            </div>

            <div className="filter-block">
              <div className="filter-title">Features</div>

              <label>
                <input type="checkbox" /> Metallic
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

              <a href="#" className="see-all">
                See all
              </a>
            </div>

            <div className="filter-block">
              <div className="filter-title">Price range</div>

              <input type="range" className="range-input" />

              <div className="price-inputs">
                <div>
                  <span>Min</span>
                  <input type="text" placeholder="0" />
                </div>

                <div>
                  <span>Max</span>
                  <input type="text" placeholder="999999" />
                </div>
              </div>

              <button className="apply-btn">Apply</button>
            </div>

            <div className="filter-block">
              <div className="filter-title">Condition</div>

              <label>
                <input type="radio" name="condition" defaultChecked /> Any
              </label>
              <label>
                <input type="radio" name="condition" /> Refurbished
              </label>
              <label>
                <input type="radio" name="condition" /> Brand new
              </label>
              <label>
                <input type="radio" name="condition" /> Old items
              </label>
            </div>

            <div className="filter-block">
              <div className="filter-title">Ratings</div>

              <label>
                <input type="checkbox" />{" "}
                <span className="rating-stars">★★★★★</span>
              </label>
              <label>
                <input type="checkbox" />{" "}
                <span className="rating-stars">★★★★☆</span>
              </label>
              <label>
                <input type="checkbox" />{" "}
                <span className="rating-stars">★★★☆☆</span>
              </label>
              <label>
                <input type="checkbox" />{" "}
                <span className="rating-stars">★★☆☆☆</span>
              </label>
            </div>
          </aside>

          <section className="products-area">
            <div className="list-toolbar">
              <p>
                12,911 items in <strong>Mobile accessory</strong>
              </p>

              <div className="toolbar-actions">
                <label className="verified-check">
                  <input type="checkbox" defaultChecked /> Verified only
                </label>

                <select>
                  <option>Featured</option>
                  <option>Newest</option>
                  <option>Price low to high</option>
                </select>

                <button className="grid-btn">▦</button>
                <button className="list-btn">☰</button>
              </div>
            </div>

            <div className="product-list">
              {products.map((product, index) => (
                <div className="list-product-card" key={index}>
                  <div className="product-img-box">
                    <img src={product.image} alt={product.title} />
                  </div>

                  <div className="product-details">
                    <h3>{product.title}</h3>

                    <div className="price-row">
                      <strong>{product.price}</strong>
                      {product.oldPrice && <span>{product.oldPrice}</span>}
                    </div>

                    <div className="meta-row">
                      <span className="stars">★★★★☆</span>
                      <span>7.5</span>
                      <span>154 orders</span>
                      <span className="free-shipping">Free Shipping</span>
                    </div>

                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </p>

                    <a href="#" className="view-details">
                      View details
                    </a>
                  </div>

                  <button className="heart-btn">♡</button>
                </div>
              ))}
            </div>

            <div className="pagination-row">
              <select>
                <option>Show 10</option>
                <option>Show 20</option>
              </select>

              <div className="pagination">
                <button>‹</button>
                <button className="active-page">1</button>
                <button>2</button>
                <button>3</button>
                <button>›</button>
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
          <button>Subscribe</button>
        </div>
      </section>
    </main>
  );
};

export default WebListView;