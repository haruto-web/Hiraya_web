import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPosts, createPost, createComment, toggleLike } from '../api';

const scentNames = { 1: 'Amour', 2: 'Élan', 3: 'Velour', 4: 'Memoire', 5: 'Reverie' };

export default function CommunityPage() {
  const { scentId } = useParams();
  const scentName = scentNames[scentId] || `Scent #${scentId}`;

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [expandedComments, setExpandedComments] = useState({});
  const [newComments, setNewComments] = useState({});

  useEffect(() => {
    getPosts(scentId)
      .then(res => setPosts(res.data))
      .finally(() => setLoading(false));
  }, [scentId]);

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    const res = await createPost(scentId, {
      content: newPost.trim(),
      author: authorName.trim() || 'Anonymous',
      is_anonymous: isAnonymous,
    });
    setPosts([{ ...res.data, comments: [] }, ...posts]);
    setNewPost('');
    setAuthorName('');
  };

  const handleLike = async (postId) => {
    const res = await toggleLike(postId);
    setPosts(posts.map(p =>
      p.id === postId
        ? { ...p, reactions_count: res.data.reactions_count, liked: res.data.liked }
        : p
    ));
  };

  const toggleComments = (postId) => {
    setExpandedComments(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleCommentSubmit = async (e, postId) => {
    e.preventDefault();
    const text = newComments[postId]?.trim();
    if (!text) return;
    const res = await createComment(postId, {
      content: text,
      author: authorName.trim() || 'Anonymous',
      is_anonymous: isAnonymous,
    });
    setPosts(posts.map(p =>
      p.id === postId ? { ...p, comments: [...(p.comments || []), res.data] } : p
    ));
    setNewComments(prev => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-10 md:py-16">
      <div className="mb-10">
        <Link to={`/scents/${scentId}`} className="text-xs tracking-widest uppercase text-gold hover:text-gold-light transition-colors">
          &larr; Back to {scentName}
        </Link>
        <h1 className="font-serif text-4xl text-hiraya-brown mt-4 mb-2">{scentName} Community</h1>
        <div className="w-16 h-px bg-gold mb-4" />
        <p className="text-sm text-hiraya-brown opacity-60">Share what this scent means to you. You can post anonymously.</p>
      </div>

      <form onSubmit={handlePostSubmit} className="border border-gold-light p-6 mb-10 bg-cream">
        <p className="text-xs tracking-widest uppercase text-gold mb-4">Share Your Thoughts</p>
        <textarea
          rows={4}
          value={newPost}
          onChange={e => setNewPost(e.target.value)}
          placeholder="What does this scent mean to you?"
          className="w-full bg-transparent border border-gold-light focus:border-gold outline-none p-3 text-hiraya-brown placeholder-hiraya-brown placeholder-opacity-30 resize-none text-sm leading-relaxed mb-4"
          required
        />
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={e => setIsAnonymous(e.target.checked)}
                className="accent-gold"
              />
              <span className="text-xs tracking-widest uppercase text-hiraya-brown">Post Anonymously</span>
            </label>
            {!isAnonymous && (
              <input
                type="text"
                value={authorName}
                onChange={e => setAuthorName(e.target.value)}
                placeholder="Your name"
                className="bg-transparent border-b border-gold-light focus:border-gold outline-none text-sm text-hiraya-brown placeholder-hiraya-brown placeholder-opacity-40 pb-1 w-32"
              />
            )}
          </div>
          <button type="submit" className="btn-gold">Post</button>
        </div>
      </form>

      {loading && <p className="text-xs tracking-widest uppercase text-gold text-center animate-pulse">Loading...</p>}

      <div className="flex flex-col gap-6">
        {posts.map(post => (
          <div key={post.id} className="border border-gold-light p-6 bg-cream">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-xs tracking-widest uppercase text-hiraya-brown font-semibold">{post.author}</span>
                {post.is_anonymous && (
                  <span className="ml-2 text-xs text-gold-light border border-gold-light px-1.5 py-0.5 tracking-wider">anon</span>
                )}
              </div>
              <span className="text-xs text-hiraya-brown opacity-40">
                {new Date(post.created_at).toLocaleDateString('en-PH')}
              </span>
            </div>

            <p className="text-sm text-hiraya-brown leading-relaxed mb-4">{post.content}</p>

            <div className="flex items-center gap-6">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-1.5 text-xs tracking-widest uppercase transition-colors ${post.liked ? 'text-gold' : 'text-hiraya-brown opacity-40 hover:opacity-70'}`}
              >
                <svg className="w-4 h-4" fill={post.liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {post.reactions_count ?? 0}
              </button>

              <button
                onClick={() => toggleComments(post.id)}
                className="text-xs tracking-widest uppercase text-hiraya-brown opacity-40 hover:opacity-70 transition-colors"
              >
                {(post.comments || []).length} {(post.comments || []).length === 1 ? 'Reply' : 'Replies'}
              </button>
            </div>

            {expandedComments[post.id] && (
              <div className="mt-4 border-t border-gold-light pt-4 flex flex-col gap-3">
                {(post.comments || []).map(comment => (
                  <div key={comment.id} className="pl-4 border-l border-gold-light">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs tracking-widest uppercase text-hiraya-brown font-semibold">{comment.author}</span>
                      {comment.is_anonymous && (
                        <span className="text-xs text-gold-light border border-gold-light px-1.5 py-0.5 tracking-wider">anon</span>
                      )}
                    </div>
                    <p className="text-sm text-hiraya-brown opacity-70">{comment.content}</p>
                  </div>
                ))}

                <form onSubmit={e => handleCommentSubmit(e, post.id)} className="flex gap-2 mt-2">
                  <input
                    type="text"
                    value={newComments[post.id] || ''}
                    onChange={e => setNewComments(prev => ({ ...prev, [post.id]: e.target.value }))}
                    placeholder="Write a reply..."
                    className="flex-1 bg-transparent border-b border-gold-light focus:border-gold outline-none text-sm text-hiraya-brown placeholder-hiraya-brown placeholder-opacity-30 pb-1"
                  />
                  <button type="submit" className="text-xs tracking-widest uppercase text-gold hover:text-gold-light transition-colors">Reply</button>
                </form>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
