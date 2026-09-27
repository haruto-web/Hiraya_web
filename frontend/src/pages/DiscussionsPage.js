import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../api';

const scents = [
  { id: 1, name: 'Amour' },
  { id: 2, name: 'Élan' },
  { id: 3, name: 'Velour' },
  { id: 4, name: 'Memoire' },
  { id: 5, name: 'Reverie' },
];

export default function DiscussionsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    Promise.all(scents.map(s => getPosts(s.id)))
      .then(results => {
        const all = results.flatMap((res, i) =>
          res.data.map(p => ({ ...p, scentName: scents[i].name, scentId: scents[i].id }))
        );
        all.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        setPosts(all);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredPosts = filter === 'all' ? posts : posts.filter(p => p.scentId === parseInt(filter));

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-16">
      <div className="mb-10">
        <p className="text-xs tracking-[0.5em] uppercase text-gold mb-2">Community</p>
        <h1 className="font-serif text-5xl text-hiraya-brown mb-4">All Discussions</h1>
        <div className="w-16 h-px bg-gold mb-6" />
        <p className="text-sm text-hiraya-brown opacity-60 max-w-2xl">
          Explore what people are saying about each scent. Share your own story or join an existing conversation.
        </p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-3 mb-10">
        <button
          onClick={() => setFilter('all')}
          className={`text-xs tracking-widest uppercase px-4 py-2 border transition-all ${
            filter === 'all'
              ? 'bg-gold text-cream border-gold'
              : 'bg-transparent text-hiraya-brown border-gold-light hover:border-gold'
          }`}
        >
          All Scents
        </button>
        {scents.map(s => (
          <button
            key={s.id}
            onClick={() => setFilter(s.id.toString())}
            className={`text-xs tracking-widest uppercase px-4 py-2 border transition-all ${
              filter === s.id.toString()
                ? 'bg-gold text-cream border-gold'
                : 'bg-transparent text-hiraya-brown border-gold-light hover:border-gold'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* Posts */}
      {loading && (
        <p className="text-xs tracking-widest uppercase text-gold text-center animate-pulse">Loading discussions...</p>
      )}

      {!loading && filteredPosts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-sm text-hiraya-brown opacity-40 mb-6">No discussions yet for this scent.</p>
          <Link to={`/community/${filter === 'all' ? '1' : filter}`} className="btn-gold">
            Start a Discussion
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map(post => (
          <div key={`${post.scentId}-${post.id}`} className="border border-gold-light p-6 bg-cream flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-widest uppercase text-hiraya-brown font-semibold">{post.author}</span>
              {post.is_anonymous && (
                <span className="text-xs text-gold-light border border-gold-light px-1.5 py-0.5 tracking-wider">anon</span>
              )}
            </div>

            <Link
              to={`/community/${post.scentId}`}
              className="text-xs tracking-widest uppercase text-gold border border-gold-light px-2 py-1 hover:border-gold transition-colors w-fit"
            >
              {post.scentName}
            </Link>

            <p className="text-sm text-hiraya-brown opacity-70 leading-relaxed flex-1">"{post.content}"</p>

            <div className="flex items-center justify-between mt-auto pt-3 border-t border-gold-light">
              <div className="flex items-center gap-4 text-xs text-hiraya-brown opacity-40">
                <span>{post.reactions_count || 0} likes</span>
                <span>{(post.comments || []).length} replies</span>
              </div>
              <span className="text-xs text-hiraya-brown opacity-30">
                {new Date(post.created_at).toLocaleDateString('en-PH')}
              </span>
            </div>

            <Link
              to={`/community/${post.scentId}`}
              className="text-xs tracking-widest uppercase text-gold-light hover:text-gold transition-colors text-center mt-2"
            >
              Join Discussion →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
