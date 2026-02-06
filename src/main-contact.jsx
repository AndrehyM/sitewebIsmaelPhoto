import React from 'react'
import ReactDOM from 'react-dom/client'
import Loader from './components/Loader.jsx'
import Contact from './pages/Contact.jsx'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Loader>
  <App>
  <Contact />
  </App>
    
  </Loader>
)
