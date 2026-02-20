import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import AppRoutes from './router/AppRoutes';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
     
      <nav className="navbar bg-base-100 shadow-md px-10">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl font-bold">CreativeCloud Store</a>
        </div>
      </nav>

      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>
);