import React from 'react';
import ReactDOM from 'react-dom/client';
import About from './pages/About.jsx';
import App from './App.jsx';
import Loader from './components/Loader.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  
  <Loader>
  <App>
  <About />
  </App>
    
  </Loader>
);