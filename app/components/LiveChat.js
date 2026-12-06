"use client";
import { useState, useEffect, useRef } from "react";

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [user, setUser] = useState(null);
  const scrollRef = useRef(null);

  // Initial fake messages to make it look active
  const fakeMessages = [
    { id: 'f1', username: 'XO_Fan_99', message: 'The transition between Heartless and Faith is insane.' },
    { id: 'f2', username: 'AbelLover', message: 'Does anyone have tickets for the next tour?' },
    { id: 'f3', username: 'NightCrawler', message: 'Just finished listening to Trilogy again. Masterpiece.' }
  ];

  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/chat");
      const data = await res.json();
      // Combine fake messages with real ones if real ones are few
      setMessages(data.length > 0 ? [...fakeMessages, ...data] : fakeMessages);
      scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    } catch (e) { setMessages(fakeMessages); }
  };

  useEffect(() => {
    queueMicrotask(() => {
      const savedUser = localStorage.getItem("user");
      if (savedUser) setUser(JSON.parse(savedUser));
    });
    
    if (isOpen) {
      const interval = setInterval(fetchMessages, 3000);
      queueMicrotask(fetchMessages);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  const maskName = (name) => name.substring(0, 2) + "*".repeat(name.length - 4) + name.substring(name.length - 2);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!text || !user) return;
    await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: user.username, message: text }),
    });
    setText("");
    fetchMessages();
  };

  return (
    <>
      {/* FLOATING BUTTON */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed', bottom: '30px', right: '30px', zIndex: 2000,
          background: '#000', border: '1px solid #8b0000', borderRadius: '50px',
          padding: '10px 20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px',
          boxShadow: '0 0 15px rgba(139, 0, 0, 0.5)'
        }}
      >
        <span style={{ color: '#ff0000', fontWeight: '900', fontSize: '1.2rem' }}>XO</span>
        <span style={{ color: '#fff', fontSize: '0.7rem', letterSpacing: '1px' }}>LIVE CHAT</span>
      </button>

      {/* POP-UP BOX */}
      {isOpen && (
        <div className="glass-panel" style={{
          position: 'fixed', bottom: '90px', right: '30px', zIndex: 2000,
          width: '320px', height: '450px', display: 'flex', flexDirection: 'column',
          borderRadius: '15px', overflow: 'hidden', border: '1px solid rgba(255,0,0,0.2)'
        }}>
          <div style={{ background: '#8b0000', padding: '10px', fontSize: '0.7rem', textAlign: 'center', fontWeight: 'bold' }}>
            GLOBAL ECHOES // COLLECTIVE
          </div>
          
          <div style={{ flex: 1, overflowY: 'auto', padding: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {messages.map((m) => (
              <div key={m.id} style={{ alignSelf: user?.username === m.username ? 'flex-end' : 'flex-start' }}>
                <p style={{ fontSize: '0.5rem', color: '#ff0000', margin: '0 0 3px 0' }}>{maskName(m.username)}</p>
                <div style={{ 
                  background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: '10px', 
                  fontSize: '0.8rem', color: '#ccc', border: '1px solid rgba(255,255,255,0.05)' 
                }}>
                  {m.message}
                </div>
              </div>
            ))}
            <div ref={scrollRef} />
          </div>

          <form onSubmit={sendMessage} style={{ padding: '10px', background: '#000', display: 'flex', gap: '5px' }}>
            <input 
              style={{ flex: 1, background: '#111', border: '1px solid #222', color: '#fff', padding: '8px', fontSize: '0.8rem' }}
              placeholder={user ? "Type a message..." : "Login to chat"}
              value={text}
              disabled={!user}
              onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" disabled={!user} style={{ background: '#8b0000', border: 'none', color: '#fff', padding: '5px 10px', fontSize: '0.7rem', cursor: 'pointer' }}>SEND</button>
          </form>
        </div>
      )}
    </>
  );
}