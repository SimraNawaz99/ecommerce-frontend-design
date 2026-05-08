import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header.jsx";
import Footer from "./Components/Footer.jsx";

import HomePage from "./pages/HomePage.jsx";
import WebListView from "./pages/web-listview.jsx";
import WebGridView from "./pages/web-gridview.jsx";
import WebDetails from "./pages/web-details.jsx";
import Cart from "./pages/cart.jsx";
import Profile from "./pages/Profile.jsx";
import Orders from "./pages/orders.jsx";

import Tshirt from "./assets/img/T-SHIRT.png";
import Bag from "./assets/img/Bag.png";
import WhiteSmartWatch from "./assets/img/WhiteSmartWatch.png";

import SmartPhone from "./assets/img/SmartPhone.png";
import Iphone from "./assets/img/Iphone.jpg";
import Watch from "./assets/img/Watch.png";
import Laptop from "./assets/img/Laptop.png";

const initialCartItems = [
  {
    id: 1,
    image: Tshirt,
    title: "T-shirts with multiple colors, for men and lady",
    details: "Size: medium, Color: blue, Material: Plastic",
    seller: "Artel Market",
    price: "$78.99",
    qty: "Qty: 1",
  },
  {
    id: 2,
    image: Bag,
    title: "T-shirts with multiple colors, for men and lady",
    details: "Size: medium, Color: blue, Material: Plastic",
    seller: "Best factory LLC",
    price: "$39.00",
    qty: "Qty: 3",
  },
  {
    id: 3,
    image: WhiteSmartWatch,
    title: "T-shirts with multiple colors, for men and lady",
    details: "Size: medium, Color: blue, Material: Plastic",
    seller: "Artel Market",
    price: "$170.50",
    qty: "Qty: 1",
  },
];

const initialSavedItems = [
  {
    id: 101,
    image: SmartPhone,
    price: "$99.50",
    title: "GoPro HERO6 4K Action Camera - Black",
    details: "Saved item",
    seller: "Saved products",
    qty: "Qty: 1",
  },
  {
    id: 102,
    image: Iphone,
    price: "$99.50",
    title: "GoPro HERO6 4K Action Camera - Black",
    details: "Saved item",
    seller: "Saved products",
    qty: "Qty: 1",
  },
  {
    id: 103,
    image: Watch,
    price: "$99.50",
    title: "GoPro HERO6 4K Action Camera - Black",
    details: "Saved item",
    seller: "Saved products",
    qty: "Qty: 1",
  },
  {
    id: 104,
    image: Laptop,
    price: "$99.50",
    title: "GoPro HERO6 4K Action Camera - Black",
    details: "Saved item",
    seller: "Saved products",
    qty: "Qty: 1",
  },
];

const App = () => {
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [savedItems, setSavedItems] = useState(initialSavedItems);

  const handleRemoveItem = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const handleSaveForLater = (item) => {
    setSavedItems((prevItems) => {
      const alreadySaved = prevItems.some((saved) => saved.id === item.id);

      if (alreadySaved) {
        return prevItems;
      }

      return [...prevItems, item];
    });

    setCartItems((prevItems) => prevItems.filter((cartItem) => cartItem.id !== item.id));
  };

  const handleMoveToCart = (item) => {
    setCartItems((prevItems) => {
      const alreadyInCart = prevItems.some((cartItem) => cartItem.id === item.id);

      if (alreadyInCart) {
        return prevItems;
      }

      return [...prevItems, item];
    });

    setSavedItems((prevItems) => prevItems.filter((savedItem) => savedItem.id !== item.id));
  };

  const handleRemoveAllCart = () => {
    setCartItems([]);
  };

  return (
    <BrowserRouter>
      <Header cartCount={cartItems.length} ordersCount={savedItems.length} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/web-listview" element={<WebListView />} />
        <Route path="/web-gridview" element={<WebGridView />} />
        <Route path="/web-details" element={<WebDetails />} />
        <Route path="/profile" element={<Profile />} />

        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              savedItems={savedItems}
              onRemoveItem={handleRemoveItem}
              onSaveForLater={handleSaveForLater}
              onMoveToCart={handleMoveToCart}
              onRemoveAllCart={handleRemoveAllCart}
            />
          }
        />

        <Route path="/orders" element={<Orders savedItems={savedItems} />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;