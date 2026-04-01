import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import HeroManager from './pages/HeroManager';
import ServicesManager from './pages/ServicesManager';
import PortfolioManager from './pages/PortfolioManager';
import TestimonialsManager from './pages/TestimonialsManager';
import BlogManager from './pages/BlogManager';

function App() {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/hero" />} />
        <Route path="/hero" element={<HeroManager />} />
        <Route path="/services" element={<ServicesManager />} />
        <Route path="/portfolio" element={<PortfolioManager />} />
        <Route path="/testimonials" element={<TestimonialsManager />} />
        <Route path="/blog" element={<BlogManager />} />
      </Routes>
    </AdminLayout>
  );
}

export default App;
