import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-hiraya-brown text-cream-dark mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="font-serif text-xl tracking-widest uppercase text-gold">Hiraya</p>
          <p className="text-xs tracking-[0.3em] text-gold-light uppercase mt-1">Scents of Emotion</p>
          <p className="text-xs text-cream-dark opacity-60 mt-2">Filipino Heritage — Est. 2026</p>
        </div>

        <div className="flex gap-8">
          <Link to="/" className="text-xs tracking-widest uppercase hover:text-gold transition-colors">Home</Link>
          <Link to="/#scents" className="text-xs tracking-widest uppercase hover:text-gold transition-colors">Scents</Link>
          <Link to="/create-message" className="text-xs tracking-widest uppercase hover:text-gold transition-colors">Create Message</Link>
        </div>

        <p className="text-xs opacity-40 tracking-wider">Perfume &amp; Feelings</p>
      </div>
    </footer>
  );
}
