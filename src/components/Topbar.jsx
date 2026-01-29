import React, { useState, useEffect } from "react";

function TopBar() {
  const [price, setPrice] = useState(0);
  const [change, setChange] = useState(0);
  const [volume, setVolume] = useState(0);


  useEffect(() => {
    const interval = setInterval(() => {
      setPrice((prevPrice) => prevPrice + Math.random() * 10 - 5); 
      setChange(Math.random() * 2 - 1); 
      setVolume(Math.random() * 1000); 
    }, 2000);

    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="top-bar px-4 py-2 flex justify-between items-center bg-gray-800 text-white">
      <div className="top-bar-content m-0-auto flex justify-between  w-full">
        <h1 className="top-bar-title  ">BTC/USDT</h1>
        <div className="top-bar-stats ">
          <div className="stat-item">
            <h3>Price</h3>
            <p className="stat-value">${price.toFixed(2)}</p>
          </div>
          <div className="stat-item">
            <h3>24h Change</h3>
            <p className={`stat-value ${change >= 0 ? 'positive' : 'negative'}`}>
              {change.toFixed(2)}%
            </p>
          </div>
          <div className="stat-item">
            <h3>Volume</h3>
            <p className="stat-value">{volume.toFixed(0)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
