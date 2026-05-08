import React from "react";
import "./HomePage.css";

import BannerBoard from "../assets/img/Banner-board.png";
import Background from "../assets/img/Background.png";
import SecondBg from "../assets/img/SecondBg.png";
import SendBg from "../assets/img/send.png";

import SmartWatches from "../assets/img/SmartWatches.png";
import Laptop from "../assets/img/Laptop.png";
import Camera from "../assets/img/Camera.png";
import Headphones from "../assets/img/Headphones.png";
import Mobile from "../assets/img/Mobile.png";

import SoftChairs from "../assets/img/SoftChairs.png";
import Lamp from "../assets/img/Lamp.png";
import KitchenDishes from "../assets/img/KitchenDishes.png";
import KitchenMixer from "../assets/img/KitchenMixer.png";
import Blender from "../assets/img/Blender.png";
import HomeAppliance from "../assets/img/HomeAppliance.png";
import CoffeeMaker from "../assets/img/CoffeeMaker.png";

import Watch from "../assets/img/Watch.png";
import WhiteHeadphones from "../assets/img/WhiteHeadphones.png";
import SmartPhone from "../assets/img/SmartPhone.png";
import ElectricKattle from "../assets/img/ElectricKattle.png";

import Tshirt from "../assets/img/T-SHIRT.png";
import Shorts from "../assets/img/Shorts.png";
import Koat from "../assets/img/Koat.png";
import Wallet from "../assets/img/Wallet.png";
import Bag from "../assets/img/Bag.png";

import Boxes from "../assets/img/Boxes.png";
import Products from "../assets/img/Products.png";
import Aeroplane from "../assets/img/Aeroplane.png";
import ProductMonitoring from "../assets/img/ProductMonitoring.png";

import SearchIcon from "../assets/img/search.png";
import InventoryIcon from "../assets/img/inventory_2.png";
import SendIcon from "../assets/img/send.png";
import SecurityIcon from "../assets/img/security.png";

import AE from "../assets/img/AE.png";
import AU from "../assets/img/AU.png";
import GB from "../assets/img/GB.png";
import RU from "../assets/img/RU.png";
import IT from "../assets/img/IT.png";
import DK from "../assets/img/DK.png";
import FR from "../assets/img/FR.png";
import CN from "../assets/img/CN.png";

const categories = [
  "Automobiles",
  "Clothes and wear",
  "Home interiors",
  "Computer and tech",
  "Tools, equipments",
  "Sports and outdoor",
  "Animal and pets",
  "Machinery tools",
  "More category",
];

const dealItems = [
  {
    title: "Smart watches",
    discount: "-25%",
    image: SmartWatches,
  },
  {
    title: "Laptops",
    discount: "-15%",
    image: Laptop,
  },
  {
    title: "GoPro cameras",
    discount: "-40%",
    image: Camera,
  },
  {
    title: "Headphones",
    discount: "-25%",
    image: Headphones,
  },
  {
    title: "Canon cameras",
    discount: "-25%",
    image: Camera,
  },
];

const homeItems = [
  {
    title: "Soft chairs",
    image: SoftChairs,
  },
  {
    title: "Sofa & chair",
    image: Lamp,
  },
  {
    title: "Kitchen dishes",
    image: KitchenDishes,
  },
  {
    title: "Smart watches",
    image: SmartWatches,
  },
  {
    title: "Kitchen mixer",
    image: KitchenMixer,
  },
  {
    title: "Blenders",
    image: Blender,
  },
  {
    title: "Home appliance",
    image: HomeAppliance,
  },
  {
    title: "Coffee maker",
    image: CoffeeMaker,
  },
];

const techItems = [
  {
    title: "Smart watches",
    image: Watch,
  },
  {
    title: "Cameras",
    image: Camera,
  },
  {
    title: "Headphones",
    image: WhiteHeadphones,
  },
  {
    title: "Smart watches",
    image: ElectricKattle,
  },
  {
    title: "Gaming set",
    image: Headphones,
  },
  {
    title: "Laptops & PC",
    image: Laptop,
  },
  {
    title: "Smartphones",
    image: SmartPhone,
  },
  {
    title: "Electric kettle",
    image: Mobile,
  },
];

const recommendedItems = [
  {
    title: "T-shirt",
    image: Tshirt,
  },
  {
    title: "Shorts",
    image: Shorts,
  },
  {
    title: "Coat",
    image: Koat,
  },
  {
    title: "Wallet",
    image: Wallet,
  },
  {
    title: "Bag",
    image: Bag,
  },
  {
    title: "Camera",
    image: Camera,
  },
  {
    title: "Headphones",
    image: WhiteHeadphones,
  },
  {
    title: "Watch",
    image: Watch,
  },
  {
    title: "Wallet",
    image: Wallet,
  },
  {
    title: "Electric kettle",
    image: ElectricKattle,
  },
];

const services = [
  {
    title: "Source from Industry Hubs",
    image: Boxes,
    icon: SearchIcon,
  },
  {
    title: "Customize Your Products",
    image: Products,
    icon: InventoryIcon,
  },
  {
    title: "Fast, reliable shipping by ocean or air",
    image: Aeroplane,
    icon: SendIcon,
  },
  {
    title: "Product monitoring and inspection",
    image: ProductMonitoring,
    icon: SecurityIcon,
  },
];

const regions = [
  {
    country: "Arabic Emirates",
    site: "shopname.ae",
    flag: AE,
  },
  {
    country: "Australia",
    site: "shopname.ae",
    flag: AU,
  },
  {
    country: "United States",
    site: "shopname.ae",
    flag: GB,
  },
  {
    country: "Russia",
    site: "shopname.ru",
    flag: RU,
  },
  {
    country: "Italy",
    site: "shopname.it",
    flag: IT,
  },
  {
    country: "Denmark",
    site: "denmark.com.dk",
    flag: DK,
  },
  {
    country: "France",
    site: "shopname.com.fr",
    flag: FR,
  },
  {
    country: "Arabic Emirates",
    site: "shopname.ae",
    flag: AE,
  },
  {
    country: "China",
    site: "shopname.ae",
    flag: CN,
  },
  {
    country: "Great Britain",
    site: "shopname.co.uk",
    flag: GB,
  },
];

const ProductGridSection = ({ title, bgImage, items }) => {
  return (
    <section className="product-section">
      <div
        className="section-banner"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <h3>{title}</h3>
        <button>Source now</button>
      </div>

      <div className="section-products">
        {items.map((item, index) => (
          <div className="small-product-card" key={index}>
            <img src={item.image} alt={item.title} />
          </div>
        ))}
      </div>
    </section>
  );
};

const HomePage = () => {
  return (
    <main className="home-page">
      <div className="home-container">
        <section className="hero-section">
          <aside className="category-menu">
            {categories.map((item, index) => (
              <div className={index === 0 ? "active-category" : ""} key={item}>
                {item}
              </div>
            ))}
          </aside>

          <div
            className="hero-banner"
            style={{ backgroundImage: `url(${BannerBoard})` }}
          >
            <div>
              <p>Latest trending</p>
              <h1>Electronic items</h1>
              <button>Learn more</button>
            </div>
          </div>

          <aside className="hero-side">
            <div className="user-card">
              <div className="avatar">👤</div>

              <p>
                Hi, user <br />
                let’s get started
              </p>

              <button className="primary-btn">Join now</button>
              <button className="light-btn">Log in</button>
            </div>

            <div className="orange-card">
              Get US $10 off <br />
              with a new <br />
              supplier
            </div>

            <div className="teal-card">
              Send quotes with <br />
              supplier <br />
              preferences
            </div>
          </aside>
        </section>

        <section className="deals-section">
          <div className="deals-info">
            <h3>Deals and offers</h3>
            <p>Hygiene equipments</p>

            <div className="timer">
              <span>
                04 <br />
                Days
              </span>
              <span>
                13 <br />
                Hour
              </span>
              <span>
                34 <br />
                Min
              </span>
              <span>
                56 <br />
                Sec
              </span>
            </div>
          </div>

          <div className="deals-products">
            {dealItems.map((item, index) => (
              <div className="deal-card" key={index}>
                <img src={item.image} alt={item.title} />
                <h4>{item.title}</h4>
                <span>{item.discount}</span>
              </div>
            ))}
          </div>
        </section>

        <ProductGridSection
          title="Home and outdoor"
          bgImage={Background}
          items={homeItems}
        />

        <ProductGridSection
          title="Consumer electronics and gadgets"
          bgImage={SecondBg}
          items={techItems}
        />

        <section
          className="inquiry-section"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(18,127,255,0.95), rgba(0,209,255,0.45)), url(${SendBg})`,
          }}
        >
          <div className="inquiry-text">
            <h2>An easy way to send requests to all suppliers</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt.
            </p>
          </div>

          <form className="inquiry-form">
            <h3>Send quote to suppliers</h3>

            <input type="text" placeholder="What item you need?" />
            <textarea placeholder="Type more details"></textarea>

            <div className="form-row">
              <input type="text" placeholder="Quantity" />
              <select>
                <option>Pcs</option>
                <option>Kg</option>
                <option>Box</option>
              </select>
            </div>

            <button type="button">Send inquiry</button>
          </form>
        </section>

        <section className="recommended-section">
          <h3>Recommended items</h3>

          <div className="recommended-grid">
            {recommendedItems.map((item, index) => (
              <div className="recommended-card" key={index}>
                <img src={item.image} alt={item.title} />
              </div>
            ))}
          </div>
        </section>

        <section className="services-section">
          <h3>Our extra services</h3>

          <div className="services-grid">
            {services.map((service, index) => (
              <div className="service-card" key={index}>
                <div
                  className="service-photo"
                  style={{ backgroundImage: `url(${service.image})` }}
                ></div>

                <div className="service-content">
                  <h4>{service.title}</h4>

                  <div className="service-icon">
                    <img src={service.icon} alt="" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="regions-section">
          <h3>Suppliers by region</h3>

          <div className="regions-grid">
            {regions.map((region, index) => (
              <div className="region-item" key={index}>
                <img src={region.flag} alt={region.country} />

                <div>
                  <h4>{region.country}</h4>
                  <p>{region.site}</p>
                </div>
              </div>
            ))}
          </div>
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
          <button>Subscribe</button>
        </div>
      </section>
    </main>
  );
};

export default HomePage;