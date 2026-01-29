import React, { useState, useEffect } from "react";

function WalletPage() {
  const [balance, setBalance] = useState(0);
  const [transactionHistory, setTransactionHistory] = useState([]);

  // Load wallet balance from localStorage or set default value
  useEffect(() => {
    const savedBalance = localStorage.getItem("walletBalance");
    const savedTransactions = JSON.parse(localStorage.getItem("transactionHistory"));

    if (savedBalance) {
      setBalance(parseFloat(savedBalance));
    }

    if (savedTransactions) {
      setTransactionHistory(savedTransactions);
    }
  }, []);

  // Function to simulate a transaction (for demo purposes)
  const handleTransaction = (amount) => {
    const newBalance = balance + amount;
    setBalance(newBalance);

    // Create a new transaction record
    const newTransaction = {
      date: new Date().toLocaleString(),
      type: amount >= 0 ? "Deposit" : "Withdrawal",
      amount: amount.toFixed(2),
      balance: newBalance.toFixed(2),
    };

    // Update the transaction history
    const updatedHistory = [...transactionHistory, newTransaction];
    setTransactionHistory(updatedHistory);

    // Save to localStorage
    localStorage.setItem("walletBalance", newBalance.toFixed(2));
    localStorage.setItem("transactionHistory", JSON.stringify(updatedHistory));
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-6">
      <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">My Wallet</h2>

      {/* Wallet Balance Info */}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-medium text-gray-700">Balance: <span className="text-3xl font-bold text-green-600">${balance.toFixed(2)}</span></h3>
      </div>

      {/* Transaction Buttons */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => handleTransaction(100)}
          className="w-32 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition"
        >
          Deposit $100
        </button>
        <button
          onClick={() => handleTransaction(-50)}
          className="w-32 py-2 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 transition"
        >
          Withdraw $50
        </button>
      </div>

      {/* Transaction History */}
      <div>
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Transaction History</h3>
        {transactionHistory.length === 0 ? (
          <p className="text-center text-gray-600">No transactions yet.</p>
        ) : (
          <ul className="space-y-4">
            {transactionHistory.map((transaction, index) => (
              <li
                key={index}
                className="flex justify-between items-center p-4 bg-gray-100 rounded-md shadow-sm"
              >
                <span className="text-sm text-gray-600">{transaction.date}</span>
                <div className="flex items-center space-x-2">
                  <span
                    className={`text-sm font-semibold ${transaction.type === "Deposit" ? "text-green-600" : "text-red-600"}`}
                  >
                    {transaction.type}
                  </span>
                  <span className="text-sm">${transaction.amount}</span>
                  <span className="text-sm text-gray-700">Balance: ${transaction.balance}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default WalletPage;
