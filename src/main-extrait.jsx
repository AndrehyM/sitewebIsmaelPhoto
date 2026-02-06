import React from 'react'
import ReactDOM from 'react-dom/client'
import Loader from './components/Loader.jsx'

import App from './App.jsx'
import Extrait from './pages/Extrait.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <Loader>
  <App>
  <Extrait />
  </App>
    
  </Loader>
)
