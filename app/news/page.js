"use client";
import React, { useState } from 'react';

export default function News() {
  const [likes, setLikes] = useState({});

  const newsItems = [
    {
      id: 1,
      title: "Hurry Up Tomorrow: The Final Chapter",
      sub: "ALBUM INSIGHTS",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8KYKAFCD8MSKGZjzkaO92T899_KZ_cqVUvg&s",
      content: "Sources close to XO confirm that the upcoming album will blend the cinematic synth-pop of Dawn FM with the darker, moody textures of the Trilogy era."
    },
    {
      id: 2,
      title: "Sold Out: 2026 World Tour Records",
      sub: "TOUR UPDATES",
      image: "https://www.rollingstone.com/wp-content/uploads/2024/07/one-night-only-weeknd.jpg?w=1581&h=1054&crop=1",
      content: "The 'After Hours Til Dawn' tour has officially surpassed record ticket sales in Tokyo and Bangkok, making it the highest-grossing solo tour of the year."
    },
    {
      id: 3,
      title: "Abel Tesfaye Stars in New Psychological Thriller",
      sub: "FILM & CINEMA",
      image: "https://mpics.mgronline.com/pics/Images/564000001608601.JPEG",
      content: "Stepping further into Hollywood, The Weeknd’s debut feature film is set to premiere at the Cannes Film Festival next month."
    },
    {
      id: 4,
      title: "The Return of the Red Suit",
      sub: "FASHION & STYLE",
      image: "https://www.billboard.com/wp-content/uploads/2025/08/the-weeknd-atlanta-tour-2025-billboard-1800.jpg",
      content: "Exclusive memorabilia from the After Hours era, including the iconic red blazer, will be displayed at the Grammy Museum."
    },
    {
      id: 5,
      title: "XO x Coffee Collaboration",
      sub: "LIFESTYLE",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKnxS77A6oxNZS5VvbvhcRGoa0nABT3EUN9w&s",
      content: "A new premium coffee line inspired by Abel's Ethiopian roots is launching globally, with proceeds supporting local youth arts programs."
    }
  ];

  const toggleLike = (id) => {
    setLikes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '60px 20px' }}>
      <h1 className="hero-title" style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px' }}>LATEST XO NEWS</h1>
      
      <div style={{ display: 'grid', gap: '50px' }}>
        {newsItems.map((news) => (
          <div key={news.id} style={{ display: 'flex', gap: '30px', background: '#0a0a0a', border: '1px solid #1a1a1a', padding: '20px', alignItems: 'center' }}>
            <img src={news.image} alt="news" style={{ width: '300px', height: '200px', objectFit: 'cover', borderRadius: '2px' }} />
            
            <div style={{ flex: 1 }}>
              <span style={{ color: '#ff0000', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px' }}>{news.sub}</span>
              <h2 style={{ margin: '10px 0', fontSize: '1.8rem' }}>{news.title}</h2>
              <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '20px' }}>{news.content}</p>
              
              <button 
                onClick={() => toggleLike(news.id)}
                style={{ 
                  background: 'none', 
                  border: `1px solid ${likes[news.id] ? '#ff0000' : '#444'}`, 
                  color: likes[news.id] ? '#ff0000' : '#fff', 
                  padding: '8px 15px', 
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: '0.3s'
                }}
              >
                {likes[news.id] ? '❤️ LIKED' : '🤍 LIKE'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}