"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Discography() {
  const [songs, setSongs] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    queueMicrotask(() => {
      const savedUser = localStorage.getItem("user");
      if (savedUser) setUser(JSON.parse(savedUser));
    });
    fetch('/api/discography').then(res => res.json()).then(setSongs);
  }, []);

  return (
    <div style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '80px' }}>
        <h1 className="hero-title" style={{ fontSize: '5rem', letterSpacing: '15px' }}>NOCTURNAL FEEDBACK</h1>
        <div style={{ maxWidth: '850px', borderLeft: '3px solid #8b0000', paddingLeft: '30px', marginTop: '30px' }}>
          <p style={{ color: '#888', lineHeight: '2', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.9rem' }}>
            Raw, unfiltered evaluations of Abel’s sonic evolution. These are the nocturnal insights of a community that understands the beauty in the shadows. Review. Rate. Repeat.
          </p>
        </div>

        {/* LOCKED CONTRIBUTION BUTTON */}
        <div style={{ marginTop: '30px' }}>
          {user ? (
            <Link href="/discography/add" className="primary-btn" style={{ textDecoration: 'none' }}>
              + CONTRIBUTE DATA
            </Link>
          ) : (
            <Link href="/login" style={{ textDecoration: 'none' }}>
              <button className="primary-btn" style={{ opacity: 0.6, borderStyle: 'dashed' }}>
                🔒 LOGIN TO CONTRIBUTE
              </button>
            </Link>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '40px' }}>
        {songs.map(song => (
          <Link href={`/discography/${song.id}`} key={song.id} style={{ textDecoration: 'none' }}>
            <div className="glass-panel" style={{ padding: '20px', transition: '0.4s' }}
                 onMouseOver={e => e.currentTarget.style.transform = 'translateY(-10px)'}
                 onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <img src={song.coverimage} style={{ width: '100%', filter: 'brightness(0.8)' }} />
              <h3 style={{ marginTop: '20px', color: '#fff', textTransform: 'uppercase' }}>{song.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#666', fontSize: '0.7rem' }}>
                <span>{song.album}</span>
                <span>{song.release_year}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}