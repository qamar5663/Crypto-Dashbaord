import React from 'react'
import { BrowserRouter as Router, Route,  Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import './App.css'
import TopBar from './components/Topbar'
import MarketsPage from './pages/MarketsPage'
import './styles/app.css'
import WalletPage from './pages/WalletPage'
import SettingsPage from './pages/SettingsPage'
import SpotTradingPanel from './components/SpotTrandingPanel'
import FuturesTradingPanel from './pages/FuturesTradingPanel'

const App = () => {
  return (
    <div>
      <Router>
      <div className='app-container'>

        <Sidebar />
        <div className='main-content'>
            <TopBar />
            <Routes>
              <Route path='/' element={<MarketsPage />} />
              <Route path='/wallet' element={<WalletPage />} />
              <Route path='/settings' element={<SettingsPage />} />
              <Route path='/spot' element={<SpotTradingPanel />} />
              <Route path='/futures' element={<FuturesTradingPanel />} />
            </Routes>
            
            
          </div>
      </div>
        
      </Router>
    </div>
  )
}

export default App
