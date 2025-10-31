import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import LandingPage from './components/LandingPage';
import PartnerSection from './components/PartnerSection';
import Footer from './components/Footer';
import Signup from './components/Signup';
import EmailVerification from './components/EmailVerification';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <LandingPage />
              <PartnerSection />
              <Footer />
              <Header />
            </>
          }
        />
        {/* ✅ Corrected route */}
        <Route path="/EmailVerification" element={<EmailVerification />} />
        <Route path="/email-verification" element={<EmailVerification />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
