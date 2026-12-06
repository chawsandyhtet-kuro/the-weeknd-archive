"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AddSong() {
  const [form, setForm] = useState({ title: "", album: "", coverimage: "", release_year: "", description: "", spotify_url: "", rating: 5 });
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) router.push("/login");
    else queueMicrotask(() => setUser(JSON.parse(savedUser)));
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/discography", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, created_by: user.username }),
    });
    const data = await res.json();
    if (res.ok) router.push(`/discography/${data.id}`);
  };

  const inputS = { width: '100%', padding: '15px', marginBottom: '15px', background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' };

  return (
    <div style={{ maxWidth: '600px', margin: '60px auto', padding: '40px' }} className="glass-panel">
      <h2 style={{ color: '#ff0000', letterSpacing: '4px' }}>CONTRIBUTE TO FAN ARCHIVE</h2>
      <form onSubmit={handleSubmit}>
        <input style={inputS} placeholder="SONG TITLE" onChange={e => setForm({...form, title: e.target.value})} required />
        <input style={inputS} placeholder="SPOTIFY URL (Optional)" onChange={e => setForm({...form, spotify_url: e.target.value})} />
        <select style={inputS} onChange={e => setForm({...form, rating: e.target.value})}>
           <option value="5">⭐⭐⭐⭐⭐ (Classic)</option>
           <option value="4">⭐⭐⭐⭐ (Great)</option>
           <option value="3">⭐⭐⭐ (Good)</option>
        </select>
        <input style={inputS} placeholder="ALBUM NAME" onChange={e => setForm({...form, album: e.target.value})} required />
        <input style={inputS} placeholder="IMAGE URL" onChange={e => setForm({...form, coverimage: e.target.value})} required />
        <input style={inputS} placeholder="YEAR" onChange={e => setForm({...form, release_year: e.target.value})} required />
        <textarea style={{ ...inputS, height: '100px' }} placeholder="FAN REVIEW" onChange={e => setForm({...form, description: e.target.value})} />
        <button type="submit" className="primary-btn" style={{ width: '100%', padding: '15px' }}>PUBLISH REVIEW</button>
      </form>
    </div>
  );
}