import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMessage } from '../api';

export default function MessagePage() {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getMessage(token)
      .then(res => setData(res.data))
      .catch(() => setNotFound(true));
  }, [token]);

  if (notFound) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-xs tracking-[0.5em] uppercase text-gold mb-4">Message Not Found</p>
          <h1 className="font-serif text-4xl text-hiraya-brown mb-4">This message does not exist.</h1>
          <p className="text-sm text-hiraya-brown opacity-60 mb-8">It may have been removed or the link is incorrect.</p>
          <Link to="/" className="btn-outline">Go Home</Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <p className="text-xs tracking-widest uppercase text-gold animate-pulse">Loading...</p>
      </div>
    );
  }

  const date = new Date(data.created_at).toLocaleDateString('en-PH', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 md:px-6 py-10 md:py-20 bg-cream">
      <div className="max-w-lg w-full">
        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.5em] uppercase text-gold mb-2">A message for you</p>
          {data.occasion && (
            <p className="font-serif text-2xl text-hiraya-brown mb-2">{data.occasion}</p>
          )}
          <div className="w-16 h-px bg-gold mx-auto" />
        </div>

        <div className="border border-gold-light bg-cream-dark p-6 md:p-10 text-center relative">
          <span className="absolute top-3 left-3 text-gold-light text-lg leading-none">&#10022;</span>
          <span className="absolute top-3 right-3 text-gold-light text-lg leading-none">&#10022;</span>
          <span className="absolute bottom-3 left-3 text-gold-light text-lg leading-none">&#10022;</span>
          <span className="absolute bottom-3 right-3 text-gold-light text-lg leading-none">&#10022;</span>

          <p className="font-serif text-xl text-hiraya-brown leading-relaxed italic mb-6">
            "{data.message}"
          </p>

          {data.sender && data.sender !== 'Anonymous' && (
            <p className="text-sm text-hiraya-brown opacity-60 tracking-widest">— {data.sender}</p>
          )}
        </div>

        <div className="text-center mt-8">
          <p className="text-xs text-hiraya-brown opacity-30 tracking-widest mb-1">{date}</p>
          <div className="w-16 h-px bg-gold mx-auto my-4" />
          <p className="text-xs tracking-[0.4em] uppercase text-hiraya-brown opacity-40">Hiraya — Scents of Emotion</p>
          <p className="text-xs text-hiraya-brown opacity-20 tracking-widest mt-1">Perfume & Feelings</p>
        </div>

        <div className="text-center mt-8">
          <Link to="/create-message" className="btn-outline text-xs">Create Your Own Message</Link>
        </div>
      </div>
    </div>
  );
}
