import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollTo = (id) => {
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-cream border-b border-gold-light">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex flex-col leading-none">
          <span className="font-serif text-2xl font-bold tracking-widest text-hiraya-brown uppercase">Hiraya</span>
          <span className="text-xs tracking-[0.3em] text-gold uppercase">Scents of Emotion</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm tracking-widest uppercase text-hiraya-brown hover:text-gold transition-colors">Home</Link>
          <button onClick={() => scrollTo('scents')} className="text-sm tracking-widest uppercase text-hiraya-brown hover:text-gold transition-colors">Scents</button>
          <Link to="/discussions" className="text-sm tracking-widest uppercase text-hiraya-brown hover:text-gold transition-colors">Community</Link>
          <button onClick={() => scrollTo('reviews')} className="text-sm tracking-widest uppercase text-hiraya-brown hover:text-gold transition-colors">Reviews</button>
          <Link to="/create-message" className="btn-gold">Create Message</Link>
        </div>

        <button className="md:hidden text-hiraya-brown" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-cream border-t border-gold-light px-6 py-4 flex flex-col gap-4">
          <Link to="/" className="text-sm tracking-widest uppercase text-hiraya-brown hover:text-gold" onClick={() => setOpen(false)}>Home</Link>
          <button onClick={() => scrollTo('scents')} className="text-sm tracking-widest uppercase text-hiraya-brown hover:text-gold text-left">Scents</button>
          <Link to="/discussions" className="text-sm tracking-widest uppercase text-hiraya-brown hover:text-gold" onClick={() => setOpen(false)}>Community</Link>
          <button onClick={() => scrollTo('reviews')} className="text-sm tracking-widest uppercase text-hiraya-brown hover:text-gold text-left">Reviews</button>
          <Link to="/create-message" className="btn-gold text-center" onClick={() => setOpen(false)}>Create Message</Link>
        </div>
      )}
    </nav>
  );
}
