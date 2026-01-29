import React, { useState, useEffect } from "react";

function OrderBook() {
  const [buyOrders, setBuyOrders] = useState([]);
  const [sellOrders, setSellOrders] = useState([]);

  // Simulate order book update every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const newBuyOrders = Array.from({ length: 5 }, () => Math.floor(Math.random() * 50000));
      const newSellOrders = Array.from({ length: 5 }, () => Math.floor(Math.random() * 50000));

      setBuyOrders(newBuyOrders);
      setSellOrders(newSellOrders);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="order-book">
      <div className="buy">
        <h3>Buy Orders</h3>
        {buyOrders.map((price, index) => (
          <div key={index}>${price}</div>
        ))}
      </div>
      <div className="sell">
        <h3>Sell Orders</h3>
        {sellOrders.map((price, index) => (
          <div key={index}>${price}</div>
        ))}
      </div>
    </div>
  );
}

export default OrderBook;
