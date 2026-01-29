import React, { useState } from "react";

function SpotTradingPanel() {
  const [orderType, setOrderType] = useState("Market");
  const [amount, setAmount] = useState(0);

  const handleBuySell = () => {
    alert(`${orderType} Order for ${amount} BTC`);
  };

  return (
    <div className="text-center text-3xl bg-black text-white p-6 rounded-lg shadow-md futures-trading-panel">
      <h3>Spot Trading</h3>
      <form>
        {/* Order Type Dropdown */}
        <div className="mb-4">
          <label htmlFor="order-type" className="block text-lg mb-2">Order Type</label>
          <select
            id="order-type"
            onChange={(e) => setOrderType(e.target.value)}
            className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="Market">Market</option>
            <option value="Limit">Limit</option>
          </select>
        </div>

        {/* Amount Input */}
        <div className="mb-4">
          <label htmlFor="amount" className="block text-lg mb-2">Amount</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter amount"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={handleBuySell}
          className="w-full px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          Place Order
        </button>
      </form>
    </div>
  );
}

export default SpotTradingPanel;
