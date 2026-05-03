import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ScentPage from './pages/ScentPage';
import CommunityPage from './pages/CommunityPage';
import CreateMessage from './pages/CreateMessage';
import MessagePage from './pages/MessagePage';
import AdminPage from './pages/AdminPage';
import NotFound from './pages/NotFound';
import DiscussionsPage from './pages/DiscussionsPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-cream">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/scents/:id" element={<ScentPage />} />
            <Route path="/community/:scentId" element={<CommunityPage />} />
            <Route path="/create-message" element={<CreateMessage />} />
            <Route path="/message/:token" element={<MessagePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/discussions" element={<DiscussionsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
