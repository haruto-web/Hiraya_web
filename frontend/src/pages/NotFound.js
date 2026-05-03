import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 text-center">
      <div>
        <p className="text-xs tracking-[0.5em] uppercase text-gold mb-4">404</p>
        <h1 className="font-serif text-6xl text-hiraya-brown mb-4">Page Not Found</h1>
        <div className="w-16 h-px bg-gold mx-auto mb-6" />
        <p className="text-sm text-hiraya-brown opacity-60 mb-8 max-w-sm mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-gold">Go Home</Link>
      </div>
    </div>
  );
}
