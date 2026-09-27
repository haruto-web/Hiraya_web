import React from 'react';
import { useParams, Link } from 'react-router-dom';

const scents = {
  1: {
    name: 'Amour',
    category: 'For Her',
    tagline: 'The heartbeat before you say it.',
    mood: 'Tender & Longing',
    description: 'Tibok captures the quiet ache of unspoken feelings — the moment your heart races before a confession, the warmth of someone you cannot stop thinking about. Soft, feminine, and deeply emotional.',
    topNotes: 'Rose',
    heartNotes: 'Jasmine',
    baseNotes: 'Peony',
    color: 'from-gold-pale to-cream',
    feeling: 'Wear it when you want to be remembered.',
  },
  2: {
    name: 'Élan',
    category: 'For Her',
    tagline: 'Light as a breath, free as the wind.',
    mood: 'Free & Ethereal',
    description: 'Hangin is the feeling of standing at the edge of something new — hair loose, eyes closed, breathing in possibility. Airy, clean, and quietly confident.',
    topNotes: 'Citrus',
    heartNotes: 'Green Tea',
    baseNotes: 'Bamboo',
    color: 'from-gold-light to-cream',
    feeling: 'Wear it when you need to feel free.',
  },
  3: {
    name: 'Velour',
    category: 'For Him',
    tagline: 'The fire that does not ask permission.',
    mood: 'Intense & Passionate',
    description: 'Alab is raw emotion — the kind that burns quietly but deeply. Bold, dark, and magnetic. It is the scent of someone who walks into a room and changes the air.',
    topNotes: 'Cinnamon',
    heartNotes: 'Black Pepper',
    baseNotes: 'Amber',
    color: 'from-hiraya-brown to-hiraya-brown-light',
    feeling: 'Wear it when you want to leave a mark.',
  },
  4: {
    name: 'Memoire',
    category: 'For Him',
    tagline: 'Every raindrop is a memory.',
    mood: 'Calm & Nostalgic',
    description: 'Ulan is the smell of rain on warm earth — familiar, grounding, and full of quiet longing. It brings back moments you did not know you missed until now.',
    topNotes: 'Sandalwood',
    heartNotes: 'Cedarwood',
    baseNotes: 'Vetiver',
    color: 'from-navy-light to-navy',
    feeling: 'Wear it when you want to feel grounded.',
  },
  5: {
    name: 'Reverie',
    category: 'Unisex',
    tagline: 'Rest is not giving up. It is coming home.',
    mood: 'Peaceful & Grounding',
    description: 'Pahinga is the exhale after a long day — warm, soft, and safe. It wraps around you like a blanket and reminds you that stillness is its own kind of strength.',
    topNotes: 'Lavender',
    heartNotes: 'Chamomile',
    baseNotes: 'Sage',
    color: 'from-gold to-hiraya-brown',
    feeling: 'Wear it when you finally let yourself rest.',
  },
};

export default function ScentPage() {
  const { id } = useParams();
  const scent = scents[id];

  if (!scent) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="font-serif text-4xl text-hiraya-brown mb-4">Scent Not Found</h1>
        <Link to="/" className="btn-outline">Go Home</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className={`bg-gradient-to-br ${scent.color} opacity-90 py-16 md:py-24 px-4 md:px-6 text-center border-b border-gold-light`}>
        <p className="text-xs tracking-[0.5em] uppercase text-hiraya-brown opacity-60 mb-3">{scent.category}</p>
        <h1 className="font-serif text-5xl md:text-8xl text-hiraya-brown tracking-wide mb-4">{scent.name}</h1>
        <div className="w-16 h-px bg-gold mx-auto mb-4" />
        <p className="text-sm tracking-widest uppercase text-gold mb-6">{scent.mood}</p>
        <p className="font-serif text-xl text-hiraya-brown opacity-70 italic max-w-md mx-auto">{scent.tagline}</p>
      </section>

      {/* Details */}
      <section className="max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div>
          <p className="text-xs tracking-[0.4em] uppercase text-gold mb-4">About</p>
          <p className="text-base text-hiraya-brown leading-relaxed opacity-80">{scent.description}</p>
          <p className="font-serif text-lg text-hiraya-brown italic mt-6 opacity-60">{scent.feeling}</p>
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-xs tracking-[0.4em] uppercase text-gold mb-2">Scent Notes</p>
          <div className="border-l-2 border-gold-light pl-4">
            <p className="text-xs tracking-widest uppercase text-hiraya-brown opacity-50 mb-1">Top</p>
            <p className="text-sm text-hiraya-brown">{scent.topNotes}</p>
          </div>
          <div className="border-l-2 border-gold pl-4">
            <p className="text-xs tracking-widest uppercase text-hiraya-brown opacity-50 mb-1">Heart</p>
            <p className="text-sm text-hiraya-brown">{scent.heartNotes}</p>
          </div>
          <div className="border-l-2 border-hiraya-brown pl-4">
            <p className="text-xs tracking-widest uppercase text-hiraya-brown opacity-50 mb-1">Base</p>
            <p className="text-sm text-hiraya-brown">{scent.baseNotes}</p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6">
        <div className="divider-gold" />
      </div>

      {/* Community CTA */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <p className="text-xs tracking-[0.4em] uppercase text-gold mb-3">Community</p>
        <h2 className="font-serif text-3xl text-hiraya-brown mb-4">What does {scent.name} feel like to you?</h2>
        <p className="text-sm text-hiraya-brown opacity-60 mb-8 max-w-md mx-auto">
          Join others who wear this scent. Share your story, your memory, your feeling.
        </p>
        <Link to={`/community/${id}`} className="btn-gold">Join the Discussion</Link>
      </section>
    </div>
  );
}
