import React from 'react';
import { Footer } from './components/Footer';
import { Navigation } from './components/Navigation';
import { ComponentsShowcasePage } from './components/ComponentsShowcasePage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ReportPage from './pages/report/[id]';

export function App() {
  return <Router>
      <Routes>
        <Route path="/components" element={<div className="font-sans text-gray-900 bg-white">
              <Navigation />
              <ComponentsShowcasePage />
              <Footer />
            </div>} />
        <Route path="/report/:id" element={<ReportPage />} />
        <Route path="/" element={<HomePage />} />
      </Routes>
    </Router>;
}