"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function ReviewDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [song, setSong] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [user, setUser] = useState(null);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      queueMicrotask(() => setUser(JSON.parse(savedUser)));
    }

    fetch(`/api/discography`).then(res => res.json()).then(data => {
      const found = data.find(s => s.id == id);
      setSong(found);
      setEditForm(found);
    });

    if (savedUser) {
      fetch(`/api/comments?songId=${id}`).then(res => res.json()).then(data => {
        if (Array.isArray(data)) setComments(data);
      });
    }
  }, [id]);

  const handleUpdate = async () => {
    const res = await fetch("/api/discography", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...editForm, username: user.username, id: id }),
    });
    if (res.ok) {
      setSong(editForm);
      setIsEditing(false);
      alert("Archive Updated.");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Permanently remove this review?")) return;
    const res = await fetch(`/api/discography?id=${id}&username=${user.username}`, { method: "DELETE" });
    if (res.ok) router.push("/discography");
  };

  const postComment = async () => {
    if (!newComment) return;
    await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ songId: id, username: user.username, text: newComment }),
    });
    setNewComment("");
    fetch(`/api/comments?songId=${id}`).then(res => res.json()).then(setComments);
  };

  if (!song) return <div style={{ textAlign: 'center', padding: '100px', color: '#ff0000' }}>ACCESSING...</div>;

  const inputS = { width: '100%', padding: '12px', background: '#0a0a0a', color: '#fff', border: '1px solid #222', marginBottom: '10px' };

  return (
    <div style={{ maxWidth: '1100px', margin: '60px auto', padding: '0 20px' }}>
      <div className="glass-panel" style={{ display: 'flex', gap: '50px', padding: '40px', flexWrap: 'wrap' }}>
        
        {/* LEFT COLUMN: COVER & PLAYER */}
        <div style={{ width: '400px' }}>
           <img src={song.coverimage} style={{ width: '100%', border: '1px solid #222', boxShadow: '0 0 30px rgba(139,0,0,0.2)' }} />
           
           {/* SPOTIFY PLAYER (RE-ADDED) */}
           {!isEditing && song.spotify_url && (
             <iframe 
               style={{ marginTop: '20px', borderRadius: '12px' }} 
               src={`https://open.spotify.com/embed/track/${song.spotify_url.split('/').pop()}`} 
               width="100%" height="80" frameBorder="0" allow="encrypted-media"
             ></iframe>
           )}
        </div>
        
        {/* RIGHT COLUMN: INFO & EDITING */}
        <div style={{ flex: 1 }}>
          {isEditing ? (
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '20px' }}>
              <label style={{ fontSize: '0.6rem', color: '#666' }}>TITLE</label>
              <input style={inputS} value={editForm.title} onChange={e => setEditForm({...editForm, title: e.target.value})} />
              
              <label style={{ fontSize: '0.6rem', color: '#666' }}>ALBUM</label>
              <input style={inputS} value={editForm.album} onChange={e => setEditForm({...editForm, album: e.target.value})} />
              
              <label style={{ fontSize: '0.6rem', color: '#666' }}>SPOTIFY URL</label>
              <input style={inputS} value={editForm.spotify_url} onChange={e => setEditForm({...editForm, spotify_url: e.target.value})} placeholder="Paste Spotify link here" />

              <label style={{ fontSize: '0.6rem', color: '#666' }}>RATING</label>
              <select style={inputS} value={editForm.rating} onChange={e => setEditForm({...editForm, rating: e.target.value})}>
                <option value="5">⭐⭐⭐⭐⭐</option>
                <option value="4">⭐⭐⭐⭐</option>
                <option value="3">⭐⭐⭐</option>
              </select>

              <label style={{ fontSize: '0.6rem', color: '#666' }}>IMAGE URL</label>
              <input style={inputS} value={editForm.coverimage} onChange={e => setEditForm({...editForm, coverimage: e.target.value})} />

              <label style={{ fontSize: '0.6rem', color: '#666' }}>REVIEW</label>
              <textarea style={{ ...inputS, height: '100px' }} value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} />
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={handleUpdate} className="primary-btn" style={{ flex: 1 }}>SAVE</button>
                <button onClick={() => setIsEditing(false)} className="primary-btn" style={{ flex: 1, borderColor: '#444' }}>CANCEL</button>
              </div>
            </div>
          ) : (
            <>
              <h1 className="hero-title" style={{ fontSize: '3.5rem' }}>{song.title}</h1>
              <div style={{ color: '#ff0000', letterSpacing: '4px', marginBottom: '25px' }}>
                {song.album.toUpperCase()} • {song.release_year} • {'⭐'.repeat(song.rating)}
              </div>
              
              {user && user.username === song.created_by && (
                <div style={{ marginBottom: '25px', display: 'flex', gap: '10px' }}>
                  <button onClick={() => setIsEditing(true)} className="primary-btn" style={{ fontSize: '0.6rem' }}>EDIT ENTRY</button>
                  <button onClick={handleDelete} className="primary-btn" style={{ fontSize: '0.6rem', color: '#ff0000' }}>DELETE</button>
                </div>
              )}

              <p style={{ color: '#bbb', lineHeight: '2.2', textAlign: 'justify', borderLeft: '3px solid #8b0000', paddingLeft: '25px' }}>
                {song.description || "No fan review found."}
              </p>
            </>
          )}
        </div>
      </div>

      {/* COMMENTS */}
      <div style={{ marginTop: '60px' }}>
        <h2 style={{ letterSpacing: '5px' }}>FAN DISCUSSION</h2>
        {user ? (
          <>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '40px' }}>
              <input className="glass-panel" style={{ flex: 1, padding: '15px', color: '#fff' }} placeholder="JOIN THE CONVERSATION..." value={newComment} onChange={e => setNewComment(e.target.value)} />
              <button onClick={postComment} className="primary-btn">POST</button>
            </div>
            {comments.map(c => (
              <div key={c.id} className="glass-panel" style={{ padding: '20px', marginBottom: '15px', borderLeft: '4px solid #8b0000' }}>
                <span style={{ color: '#ff0000', fontWeight: 'bold' }}>{c.username.toUpperCase()}</span>
                <p style={{ margin: '10px 0 0 0', color: '#bbb' }}>{c.comment_text}</p>
              </div>
            ))}
          </>
        ) : (
          <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: '#ff0000' }}>🔒 LOGIN TO VIEW DISCUSSION</div>
        )}
      </div>
    </div>
  );
}