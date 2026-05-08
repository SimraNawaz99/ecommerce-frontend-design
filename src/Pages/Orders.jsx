import React from "react";
import "./orders.css";

const Orders = ({ savedItems }) => {
  return (
    <main className="orders-page">
      <div className="orders-container">
        <h2>Saved for later items ({savedItems.length})</h2>

        {savedItems.length > 0 ? (
          <div className="orders-card">
            {savedItems.map((item) => (
              <div className="orders-item" key={item.id}>
                <div className="orders-img">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="orders-info">
                  <h3>{item.title}</h3>
                  <p>{item.details}</p>
                  <p>Seller: {item.seller}</p>
                  <strong>{item.price}</strong>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="orders-empty">
            No saved items yet.
          </div>
        )}
      </div>
    </main>
  );
};

export default Orders;