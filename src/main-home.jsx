import React from 'react'
import ReactDOM from 'react-dom/client'
import Loader from './components/Loader.jsx'
import Home from './pages/Home.jsx'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Loader>
  <App>
  <Home />
  </App>
    
  </Loader>
)
