"use client";
import { useState } from "react";

export default function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "", action: "login" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth", { 
      method: "POST", 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form) 
    });
    const data = await res.json();
    
    if (data.success) {
      localStorage.setItem("user", JSON.stringify({ username: form.username }));
      window.location.href = "/";
    } else {
      alert(data.message);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
      <form onSubmit={handleSubmit} style={{ background: '#111', padding: '40px', borderRadius: '8px', border: '1px solid #333', width: '300px' }}>
        <h2 style={{ color: '#ff0000', textAlign: 'center', marginTop: 0, fontFamily: 'Montserrat' }}>
          {form.action === 'login' ? 'XO LOGIN' : 'CREATE ACCOUNT'}
        </h2>
        <input 
          style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box', background: '#222', color: '#fff', border: '1px solid #444' }} 
          placeholder="Username" 
          onChange={e => setForm({...form, username: e.target.value})} 
          required 
        />
        <input 
          type="password" 
          style={{ width: '100%', padding: '10px', marginBottom: '20px', boxSizing: 'border-box', background: '#222', color: '#fff', border: '1px solid #444' }} 
          placeholder="Password" 
          onChange={e => setForm({...form, password: e.target.value})} 
          required 
        />
        <button type="submit" className="primary-btn" style={{ width: '100%', padding: '15px' }}>
          {form.action === 'login' ? 'ENTER ARCHIVE' : 'JOIN XO'}
        </button>
        <p 
          onClick={() => setForm({...form, action: form.action === 'login' ? 'signup' : 'login'})} 
          style={{ cursor: 'pointer', textAlign: 'center', color: '#888', marginTop: '20px', fontSize: '0.8rem' }}
        >
          {form.action === 'login' ? "New here? Sign up" : "Already a member? Login"}
        </p>
      </form>
    </div>
  );
}