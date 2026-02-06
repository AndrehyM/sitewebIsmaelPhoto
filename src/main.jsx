import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import Home from './pages/Home'; // Exemple de composant enfant

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App>
      <Home /> {/* Passez un enfant à App */}
    </App>
  </React.StrictMode>
);