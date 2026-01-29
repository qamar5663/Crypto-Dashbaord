import React, { useState } from "react";
import LoginForm from "./LoginForm";

function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");

  // Handle Dark Mode toggle
  const handleDarkModeToggle = () => {
    setDarkMode(!darkMode);
    localStorage.setItem("darkMode", !darkMode);
  };

  // Handle Language change
  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
    localStorage.setItem("language", e.target.value);
  };

  return (
    <div className={`settings-page ${darkMode ? "dark" : "light"}`}>
      <h2>Settings</h2>
      <LoginForm />
      
      {/* Dark Mode Toggle */}
      <div className="setting-item">
        <label htmlFor="darkMode">Dark Mode</label>
        <input 
          type="checkbox" 
          id="darkMode" 
          checked={darkMode} 
          onChange={handleDarkModeToggle} 
        />
      </div>

      {/* Language Selector */}
      <div className="setting-item">
        <label htmlFor="language">Language</label>
        <select 
          id="language" 
          value={language} 
          onChange={handleLanguageChange}
        >
          <option value="English">English</option>
          <option value="Spanish">Spanish</option>
          <option value="French">French</option>
          <option value="German">German</option>
        </select>
      </div>

      {/* Additional Settings */}
      <div className="setting-item">
        <label>Account Settings (Coming Soon)</label>
      </div>
    </div>
  );
}

export default SettingsPage;
