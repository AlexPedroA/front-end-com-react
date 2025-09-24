//Inicializa o React, renderizando o componente App dentro dele. 
import React from 'react';
import ReactDOM from 'react-dom/client';
// import ReactDOM from 'react-dom/produto';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


