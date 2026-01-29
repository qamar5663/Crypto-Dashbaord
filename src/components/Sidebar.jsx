import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">Crypto Dashboard </h2>
      <ul className="sidebar-links">
        <li className="sidebar-item">
          <Link to="/" className="sidebar-link fas fa-chart-line">Markets</Link>
        </li>
        <li className="sidebar-item">
          <Link to="/spot" className="sidebar-link">Spot</Link>
        </li>
        <li className="sidebar-item">
          <Link to="/futures" className="sidebar-link">Futures</Link>
        </li>
        <li className="sidebar-item">
          <Link to="/wallet" className="sidebar-link">Wallet</Link>
        </li>
        <li className="sidebar-item">
          <Link to="/settings" className="sidebar-link">Settings</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
