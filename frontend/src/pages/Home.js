import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getReviews, createReview, getPosts } from '../api';

const scents = [
  { id: 1, name: 'Amour', category: 'For Her', mood: 'Tender & Longing', notes: 'Rose, Jasmine, Peony', color: 'from-gold-pale to-cream', image: '/images/tibok.png' },
  { id: 2, name: 'Élan', category: 'For Her', mood: 'Free & Ethereal', notes: 'Citrus, Green Tea, Bamboo', color: 'from-gold-light to-cream', image: '/images/hangin.png' },
  { id: 3, name: 'Velour', category: 'For Him', mood: 'Intense & Passionate', notes: 'Cinnamon, Black Pepper, Amber', color: 'from-hiraya-brown to-hiraya-brown-light', image: '/images/alab.png' },
  { id: 4, name: 'Memoire', category: 'For Him', mood: 'Calm & Nostalgic', notes: 'Sandalwood, Cedarwood, Vetiver', color: 'from-navy-light to-navy', image: '/images/ulan.png' },
  { id: 5, name: 'Reverie', category: 'Unisex', mood: 'Peaceful & Grounding', notes: 'Lavender, Chamomile, Sage', color: 'from-gold to-hiraya-brown', image: '/images/pahinga.png' },
];

export default function Home() {
  const [reviews, setReviews] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [reviewForm, setReviewForm] = useState({ scent_id: '', author: '', rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    getReviews().then(res => setReviews(res.data)).catch(() => {});
    // Load recent posts from all scents
    Promise.all(scents.map(s => getPosts(s.id)))
      .then(results => {
        const all = results.flatMap((res, i) =>
          res.data.map(p => ({ ...p, scentName: scents[i].name, scentId: scents[i].id }))
        );
        all.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        setRecentPosts(all.slice(0, 6));
      })
      .catch(() => {});
  }, []);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.scent_id || !reviewForm.comment.trim()) return;
    setSubmitting(true);
    try {
      const res = await createReview(reviewForm);
      setReviews([res.data, ...reviews]);
      setReviewForm({ scent_id: '', author: '', rating: 5, comment: '' });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-cream min-h-[80vh] flex flex-col items-center justify-center text-center px-4 md:px-6 py-16 md:py-20 border-b border-gold-light">
        <p className="text-xs tracking-[0.5em] uppercase text-gold mb-4">Filipino Heritage — Est. 2024</p>
        <h1 className="font-serif text-4xl md:text-7xl text-hiraya-brown tracking-wide mb-4">Hiraya</h1>
        <div className="w-24 h-px bg-gold mx-auto mb-4" />
        <p className="text-lg tracking-[0.3em] uppercase text-hiraya-brown-light mb-8">Scents of Emotion</p>
        <p className="max-w-xl text-base text-hiraya-brown opacity-70 leading-relaxed mb-10">
          Each fragrance is a feeling. Discover scents inspired by Filipino emotions, memories, and moments that words cannot fully express.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <a href="#scents" className="btn-gold">Explore Scents</a>
          <Link to="/create-message" className="btn-outline">Create a Message</Link>
        </div>
      </section>

      {/* Scents */}
      <section id="scents" className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.4em] uppercase text-gold mb-2">Our Collection</p>
          <h2 className="font-serif text-3xl md:text-4xl text-hiraya-brown">Available Scents</h2>
          <div className="w-16 h-px bg-gold mx-auto mt-4" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {scents.map(scent => (
            <Link
              key={scent.id}
              to={`/scents/${scent.id}`}
              className="group border border-gold-light bg-cream hover:border-gold transition-all duration-300 p-6 flex flex-col gap-3"
            >
              <div className="w-full overflow-hidden rounded-xl">
                <img
                  src={scent.image}
                  alt={scent.name}
                  className="w-full h-44 sm:h-52 object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl text-hiraya-brown">{scent.name}</h3>
                <span className="text-xs tracking-widest uppercase text-navy border border-navy px-2 py-0.5 opacity-60">{scent.category}</span>
              </div>
              <p className="text-xs tracking-widest uppercase text-gold">{scent.mood}</p>
              <p className="text-sm text-hiraya-brown opacity-60">{scent.notes}</p>
              <span className="text-xs tracking-widest uppercase text-gold-light group-hover:text-gold transition-colors mt-auto">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6"><div className="divider-gold" /></div>

      {/* Community Feed */}
      <section id="community" className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.4em] uppercase text-gold mb-2">Community</p>
          <h2 className="font-serif text-3xl md:text-4xl text-hiraya-brown">Recent Discussions</h2>
          <div className="w-16 h-px bg-gold mx-auto mt-4" />
          <p className="text-sm text-hiraya-brown opacity-60 mt-4">See what people are saying about each scent.</p>
        </div>

        {recentPosts.length === 0 ? (
          <p className="text-center text-sm text-hiraya-brown opacity-40">No discussions yet. Be the first to share.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map(post => (
              <div key={post.id} className="border border-gold-light p-6 bg-cream flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-widest uppercase text-hiraya-brown font-semibold">{post.author}</span>
                  <Link
                    to={`/community/${post.scentId}`}
                    className="text-xs tracking-widest uppercase text-gold border border-gold-light px-2 py-0.5 hover:border-gold transition-colors"
                  >
                    {post.scentName}
                  </Link>
                </div>
                <p className="text-sm text-hiraya-brown opacity-70 leading-relaxed flex-1">"{post.content}"</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs text-hiraya-brown opacity-30">
                    {new Date(post.created_at).toLocaleDateString('en-PH')}
                  </span>
                  <Link
                    to={`/community/${post.scentId}`}
                    className="text-xs tracking-widest uppercase text-gold-light hover:text-gold transition-colors"
                  >
                    Join Discussion →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="max-w-6xl mx-auto px-6"><div className="divider-gold" /></div>

      {/* Reviews */}
      <section id="reviews" className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.4em] uppercase text-gold mb-2">Feedback</p>
          <h2 className="font-serif text-3xl md:text-4xl text-hiraya-brown">What People Feel</h2>
          <div className="w-16 h-px bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Review List */}
          <div className="flex flex-col gap-4">
            {reviews.length === 0 && (
              <p className="text-sm text-hiraya-brown opacity-40">No reviews yet. Leave the first one.</p>
            )}
            {reviews.map((r, i) => (
              <div key={i} className="border border-gold-light p-6 bg-cream">
                <p className="text-sm text-hiraya-brown leading-relaxed mb-4 italic">"{r.review}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs tracking-widest uppercase text-hiraya-brown font-semibold">{r.name || 'Anonymous'}</p>
                    <p className="text-xs text-gold">{r.scent?.name}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: r.rating }).map((_, j) => (
                      <span key={j} className="text-gold text-sm">★</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Review Form */}
          <div className="border border-gold-light p-5 md:p-8 bg-cream h-fit">
            <p className="text-xs tracking-[0.4em] uppercase text-gold mb-6">Leave a Review</p>
            {submitted && (
              <p className="text-xs tracking-widest uppercase text-gold mb-4">Thank you for your review.</p>
            )}
            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-5">
              <div>
                <label className="text-xs tracking-widest uppercase text-hiraya-brown block mb-2">Scent</label>
                <select
                  value={reviewForm.scent_id}
                  onChange={e => setReviewForm(p => ({ ...p, scent_id: e.target.value }))}
                  className="w-full bg-cream border border-gold-light focus:border-gold outline-none p-3 text-hiraya-brown text-sm"
                  required
                >
                  <option value="">Select a scent</option>
                  {scents.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs tracking-widest uppercase text-hiraya-brown block mb-2">Your Name (optional)</label>
                <input
                  type="text"
                  value={reviewForm.author}
                  onChange={e => setReviewForm(p => ({ ...p, author: e.target.value }))}
                  placeholder="Leave blank to stay anonymous"
                  className="w-full bg-transparent border border-gold-light focus:border-gold outline-none p-3 text-hiraya-brown placeholder-hiraya-brown placeholder-opacity-30 text-sm"
                />
              </div>

              <div>
                <label className="text-xs tracking-widest uppercase text-hiraya-brown block mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(n => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setReviewForm(p => ({ ...p, rating: n }))}
                      className={`text-xl transition-colors ${n <= reviewForm.rating ? 'text-gold' : 'text-hiraya-brown opacity-20'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs tracking-widest uppercase text-hiraya-brown block mb-2">Your Review</label>
                <textarea
                  rows={4}
                  value={reviewForm.comment}
                  onChange={e => setReviewForm(p => ({ ...p, comment: e.target.value }))}
                  placeholder="What does this scent feel like to you?"
                  className="w-full bg-transparent border border-gold-light focus:border-gold outline-none p-3 text-hiraya-brown placeholder-hiraya-brown placeholder-opacity-30 resize-none text-sm leading-relaxed"
                  required
                />
              </div>

              <button type="submit" disabled={submitting} className="btn-gold w-full">
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* QR CTA */}
      <section className="bg-hiraya-brown text-cream py-14 md:py-20 px-4 md:px-6 text-center">
        <p className="text-xs tracking-[0.5em] uppercase text-gold mb-4">Personal QR</p>
        <h2 className="font-serif text-3xl md:text-4xl text-gold-light mb-4">Say It With a Scent</h2>
        <p className="max-w-md mx-auto text-sm opacity-70 leading-relaxed mb-8">
          Create a personalized message tied to a QR code. Perfect for confessions, anniversaries, or anything your heart wants to say.
        </p>
        <Link to="/create-message" className="btn-gold">Create Your Message</Link>
      </section>
    </div>
  );
}
