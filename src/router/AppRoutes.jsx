import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Placeholder Components (Create these in a /pages folder later)
const Home = () => (
  <div className="p-10 text-center">
    <h1 className="text-4xl font-bold text-primary">Adobe Bundle Store</h1>
    <p className="mt-4">Select your creative suite and save.</p>
    <button className="btn btn-secondary mt-5">Browse Bundles</button>
  </div>
);

const Checkout = () => <div className="p-10 text-2xl">Checkout Page</div>;
const NotFound = () => <div className="p-10 text-error">404 - Page Not Found</div>;

const AppRoutes = () => {
  return (
    <Routes>
      {/* Main Storefront */}
      <Route path="/" element={<Home />} />
      
      {/* Product & Checkout */}
      <Route path="/bundle/:id" element={<div>Bundle Details</div>} />
      <Route path="/checkout" element={<Checkout />} />
      
      {/* User License Dashboard */}
      <Route path="/dashboard" element={<div>User Licenses</div>} />

      {/* Catch-all 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;