import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMessages, deleteMessage as apiDeleteMessage, flagPost, deletePost } from '../api';

const tabs = ['Overview', 'Scents', 'Community', 'Messages'];

const scentsData = [
  { id: 1, name: 'Amour', category: 'For Her', notes: 'Rose, Jasmine, Peony', posts: 12 },
  { id: 2, name: 'Élan', category: 'For Her', notes: 'Citrus, Green Tea, Bamboo', posts: 8 },
  { id: 3, name: 'Velour', category: 'For Him', notes: 'Cinnamon, Black Pepper, Amber', posts: 15 },
  { id: 4, name: 'Memoire', category: 'For Him', notes: 'Sandalwood, Cedarwood, Vetiver', posts: 20 },
  { id: 5, name: 'Reverie', category: 'Unisex', notes: 'Lavender, Chamomile, Sage', posts: 10 },
];

const communityPosts = [
  { id: 1, scent: 'Memoire', author: 'Anonymous', content: 'I wore this on the day I finally said what I felt.', flagged: false },
  { id: 2, scent: 'Amour', author: 'J. Reyes', content: 'There is something about this scent that makes me feel seen.', flagged: false },
  { id: 3, scent: 'Velour', author: 'Anonymous', content: 'Bold and intense. I get compliments every single day.', flagged: true },
  { id: 4, scent: 'Reverie', author: 'M. Santos', content: 'The only scent that actually calms me down after a long day.', flagged: false },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [posts, setPosts] = useState(communityPosts);
  const [messages, setMessages] = useState([]);
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getMessages().then(res => setMessages(res.data));
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'hiraya2024') {
      setAuthed(true);
      setError('');
    } else {
      setError('Incorrect password.');
    }
  };

  const removePost = async (id) => {
    await deletePost(id);
    setPosts(posts.filter(p => p.id !== id));
  };
  const toggleFlag = async (id) => {
    const res = await flagPost(id);
    setPosts(posts.map(p => p.id === id ? res.data : p));
  };
  const deleteMessage = async (id) => {
    await apiDeleteMessage(id);
    setMessages(messages.filter(m => m.id !== id));
  };

  if (!authed) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="max-w-sm w-full">
          <div className="text-center mb-8">
            <p className="text-xs tracking-[0.5em] uppercase text-gold mb-2">Admin</p>
            <h1 className="font-serif text-4xl text-hiraya-brown mb-2">Dashboard</h1>
            <div className="w-16 h-px bg-gold mx-auto" />
          </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full bg-transparent border border-gold-light focus:border-gold outline-none p-3 text-hiraya-brown placeholder-hiraya-brown placeholder-opacity-30 text-sm"
              required
            />
            {error && <p className="text-xs text-red-500 tracking-widest">{error}</p>}
            <button type="submit" className="btn-gold w-full">Enter</button>
          </form>
          <div className="text-center mt-6">
            <Link to="/" className="text-xs tracking-widest uppercase text-hiraya-brown opacity-40 hover:opacity-70">Back to Site</Link>
          </div>
        </div>
      </div>
    );
  }

  const flaggedCount = posts.filter(p => p.flagged).length;
  const totalPosts = posts.length;

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-10 md:py-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
        <div>
          <p className="text-xs tracking-[0.5em] uppercase text-gold mb-1">Admin</p>
          <h1 className="font-serif text-4xl text-hiraya-brown">Dashboard</h1>
        </div>
        <div className="flex gap-4 items-center">
          <Link to="/" className="text-xs tracking-widest uppercase text-hiraya-brown opacity-50 hover:opacity-80">View Site</Link>
          <button onClick={() => setAuthed(false)} className="btn-outline text-xs">Logout</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-0 border-b border-gold-light mb-10">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-xs tracking-widest uppercase px-6 py-3 transition-all border-b-2 -mb-px ${
              activeTab === tab
                ? 'border-gold text-gold'
                : 'border-transparent text-hiraya-brown opacity-50 hover:opacity-80'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 'Overview' && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {[
            { label: 'Total Scents', value: scentsData.length },
            { label: 'Community Posts', value: totalPosts },
            { label: 'Flagged Posts', value: flaggedCount },
            { label: 'QR Messages', value: messages.length },
          ].map(stat => (
            <div key={stat.label} className="border border-gold-light p-6 text-center">
              <p className="font-serif text-4xl text-hiraya-brown mb-2">{stat.value}</p>
              <p className="text-xs tracking-widest uppercase text-gold opacity-70">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Scents */}
      {activeTab === 'Scents' && (
        <div className="flex flex-col gap-3">
          {scentsData.map(scent => (
            <div key={scent.id} className="border border-gold-light p-5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-serif text-xl text-hiraya-brown">{scent.name}</h3>
                  <span className="text-xs tracking-widest uppercase text-navy border border-navy opacity-50 px-2 py-0.5">{scent.category}</span>
                </div>
                <p className="text-xs text-hiraya-brown opacity-50">{scent.notes}</p>
              </div>
              <div className="text-right">
                <p className="font-serif text-2xl text-gold">{scent.posts}</p>
                <p className="text-xs tracking-widest uppercase text-hiraya-brown opacity-40">posts</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Community */}
      {activeTab === 'Community' && (
        <div className="flex flex-col gap-3">
          {posts.length === 0 && (
            <p className="text-sm text-hiraya-brown opacity-50 text-center py-10">No posts to moderate.</p>
          )}
          {posts.map(post => (
            <div key={post.id} className={`border p-5 ${post.flagged ? 'border-gold bg-gold-pale bg-opacity-20' : 'border-gold-light'}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs tracking-widest uppercase text-hiraya-brown font-semibold">{post.author}</span>
                    <span className="text-xs text-gold border border-gold-light px-2 py-0.5 tracking-wider">{post.scent}</span>
                    {post.flagged && (
                      <span className="text-xs text-gold bg-gold-pale px-2 py-0.5 tracking-wider uppercase">Flagged</span>
                    )}
                  </div>
                  <p className="text-sm text-hiraya-brown opacity-70">{post.content}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => toggleFlag(post.id)}
                    className="text-xs tracking-widest uppercase text-hiraya-brown opacity-50 hover:opacity-80 border border-gold-light px-3 py-1.5"
                  >
                    {post.flagged ? 'Unflag' : 'Flag'}
                  </button>
                  <button
                    onClick={() => removePost(post.id)}
                    className="text-xs tracking-widest uppercase text-cream bg-hiraya-brown px-3 py-1.5 hover:bg-hiraya-brown-light transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Messages */}
      {activeTab === 'Messages' && (
        <div className="flex flex-col gap-3">
          {messages.length === 0 && (
            <p className="text-sm text-hiraya-brown opacity-50 text-center py-10">No QR messages created yet.</p>
          )}
          {messages.map(msg => (
            <div key={msg.token} className="border border-gold-light p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs tracking-widest uppercase text-hiraya-brown font-semibold">{msg.sender}</span>
                    {msg.occasion && (
                      <span className="text-xs text-gold border border-gold-light px-2 py-0.5 tracking-wider">{msg.occasion}</span>
                    )}
                    <span className="text-xs text-hiraya-brown opacity-30">
                      {new Date(msg.createdAt).toLocaleDateString('en-PH')}
                    </span>
                  </div>
                  <p className="text-sm text-hiraya-brown opacity-70 italic">"{msg.message}"</p>
                  <Link
                    to={`/message/${msg.token}`}
                    className="text-xs tracking-widest uppercase text-gold hover:text-gold-light mt-2 inline-block"
                  >
                    View Page
                  </Link>
                </div>
                <button
                  onClick={() => deleteMessage(msg.id)}
                  className="text-xs tracking-widest uppercase text-cream bg-hiraya-brown px-3 py-1.5 hover:bg-hiraya-brown-light transition-colors shrink-0"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
