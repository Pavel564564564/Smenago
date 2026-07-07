import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import CookieConsent from './CookieConsent';

export default function Layout() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-app-bg">
        <Outlet />
      </main>
      <Footer />
      <CookieConsent />
    </>
  );
}
