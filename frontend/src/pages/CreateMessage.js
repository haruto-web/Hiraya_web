import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { createMessage } from '../api';

const occasions = ['Confession', 'Anniversary', 'Monthsary', 'Love Letter', 'Just Because'];

function generateToken() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export default function CreateMessage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ sender: '', occasion: '', message: '' });
  const [token, setToken] = useState(null);
  const qrRef = useRef(null);

  const qrUrl = token ? `${window.location.origin}/message/${token}` : '';

  const handleChange = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.message.trim()) return;
    const res = await createMessage({
      message: form.message.trim(),
      sender: form.sender.trim() || 'Anonymous',
      occasion: form.occasion,
    });
    setToken(res.data.token);
    setStep(2);
  };

  const handleDownload = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `hiraya-message-${token}.png`;
    a.click();
  };

  const handleReset = () => {
    setForm({ sender: '', occasion: '', message: '' });
    setToken(null);
    setStep(1);
  };

  return (
    <div className="max-w-xl mx-auto px-4 md:px-6 py-10 md:py-20">
      <div className="text-center mb-10">
        <p className="text-xs tracking-[0.5em] uppercase text-gold mb-2">Personal QR</p>
        <h1 className="font-serif text-4xl text-hiraya-brown mb-4">Create Your Message</h1>
        <div className="w-16 h-px bg-gold mx-auto mb-4" />
        <p className="text-sm text-hiraya-brown opacity-60">
          Write something from the heart. A QR code will be generated that opens your message when scanned.
        </p>
      </div>

      {step === 1 && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Occasion */}
          <div>
            <label className="text-xs tracking-widest uppercase text-hiraya-brown block mb-3">Occasion</label>
            <div className="flex flex-wrap gap-2">
              {occasions.map(o => (
                <button
                  key={o}
                  type="button"
                  onClick={() => handleChange('occasion', o)}
                  className={`text-xs tracking-widest uppercase px-4 py-2 border transition-all duration-200 ${
                    form.occasion === o
                      ? 'bg-gold text-cream border-gold'
                      : 'bg-transparent text-hiraya-brown border-gold-light hover:border-gold'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          {/* Sender */}
          <div>
            <label className="text-xs tracking-widest uppercase text-hiraya-brown block mb-2">From (optional)</label>
            <input
              type="text"
              value={form.sender}
              onChange={e => handleChange('sender', e.target.value)}
              placeholder="Your name or leave blank to stay anonymous"
              className="w-full bg-transparent border border-gold-light focus:border-gold outline-none p-3 text-hiraya-brown placeholder-hiraya-brown placeholder-opacity-30 text-sm"
            />
          </div>

          {/* Message */}
          <div>
            <label className="text-xs tracking-widest uppercase text-hiraya-brown block mb-2">Your Message</label>
            <textarea
              rows={6}
              value={form.message}
              onChange={e => handleChange('message', e.target.value)}
              placeholder="Write your confession, anniversary message, or anything your heart wants to say..."
              className="w-full bg-transparent border border-gold-light focus:border-gold outline-none p-4 text-hiraya-brown placeholder-hiraya-brown placeholder-opacity-30 resize-none text-sm leading-relaxed"
              required
            />
          </div>

          <button type="submit" className="btn-gold w-full">Generate QR Code</button>
        </form>
      )}

      {step === 2 && (
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="border border-gold-light p-4 md:p-8 bg-cream-dark" ref={qrRef}>
            <QRCodeCanvas value={qrUrl} size={180} fgColor="#3D2B1F" bgColor="#EDE0C4" level="H" />
          </div>

          <div>
            <p className="text-xs tracking-widest uppercase text-gold mb-1">Your QR is ready</p>
            {form.occasion && (
              <p className="text-xs text-hiraya-brown opacity-50 tracking-widest uppercase">{form.occasion}</p>
            )}
          </div>

          <p className="text-sm text-hiraya-brown opacity-60 max-w-xs leading-relaxed">
            Scan this QR code to view your message. Save or print it and share it with someone special.
          </p>

          <div className="flex gap-4 flex-wrap justify-center">
            <button onClick={handleDownload} className="btn-gold">Download QR</button>
            <button onClick={handleReset} className="btn-outline">Create Another</button>
          </div>

          <div className="border border-gold-light p-4 w-full text-left mt-2">
            <p className="text-xs tracking-widest uppercase text-gold mb-2">Preview</p>
            <p className="text-sm text-hiraya-brown italic leading-relaxed">"{form.message}"</p>
            {form.sender && (
              <p className="text-xs text-hiraya-brown opacity-50 mt-2 tracking-widest">— {form.sender}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
