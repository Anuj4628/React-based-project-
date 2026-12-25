import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Products from '@/pages/Products';
import ProductDetail from '@/pages/ProductDetail';
import Quality from '@/pages/Quality';
import Contact from '@/pages/Contact';
import GetQuote from '@/pages/GetQuote';
import WhyGalvanizing from '@/pages/WhyGalvanizing';
import NotFound from '@/pages/NotFound';

/**
 * Centralized Application Route Configuration
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/quality" element={<Quality />} />
        <Route path="/why-galvanizing" element={<WhyGalvanizing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-a-quote" element={<GetQuote />} />
        {/* Clean SEO URL Aliases */}
        <Route path="/about-us" element={<Navigate to="/about" replace />} />
        <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
        <Route path="/services/shot-blasting" element={<Navigate to="/products/shot-blasting" replace />} />
        <Route path="/galvanizing" element={<Navigate to="/why-galvanizing" replace />} />
        <Route path="/hot-dip-galvanizing" element={<Navigate to="/why-galvanizing" replace />} />
        <Route path="/why-galvanizing-is-important" element={<Navigate to="/why-galvanizing" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
