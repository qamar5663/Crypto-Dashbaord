import React, { useState } from 'react';


function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logged in with Username: ${username} and Password: ${password}`);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-300 shadow-lg rounded-lg mt-6">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="mb-4 input-group">
          <label htmlFor="username"  className="block text-lg font-semibold text-gray-700">Username</label>
          <input className='border-2'
            type="text"
            id="username"
            name="username"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="input-group ">
          <label htmlFor="password"  className="block text-lg font-semibold text-gray-700  ">Password</label>
          <input className='border-2'
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="w-1/5 py-3 bg-green-500 font-semibold rounded-md shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition">Login</button>

        <div className="register-link text-2xl mt-4 info-text">
          <p>Don't have an account? <a href="#"> <span className='text-color bg-red-400 rounded-md w-5'>Register here</span></a></p>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
