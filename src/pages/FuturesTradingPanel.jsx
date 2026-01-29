import React, { useState } from "react";


function FuturesTradingPanel() {
  const [orderType, setOrderType] = useState("Market");
  const [amount, setAmount] = useState(0);

  const handleBuySell = () => {
    alert(`${orderType} Order for ${amount} BTC`);
  };

  return (
    <div class="text-center text-3xl bg-black text-white p-6 rounded-lg shadow-md futures-trading-panel">
  <h3>Futures Trading</h3>
  <form>
   
    <div class="mb-4">
      <label for="order-type" class="block text-lg mb-2">Order Type</label>
      <select id="order-type" class="w-full px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
        <option value="market">Market</option>
        <option value="limit">Limit</option>
      </select>
    </div>

  
    <div class="mb-4">
      <label for="amount" class="block text-lg mb-2">Amount</label>
      <input 
        type="number" 
        id="amount" 
        class="w-full px-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" 
        placeholder="Enter amount" 
        required 
      />
    </div>

   
    <button 
      type="submit" 
      class="w-full px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500">
      Place Order
    </button>
  </form>
</div>

  );
}

export default FuturesTradingPanel;
