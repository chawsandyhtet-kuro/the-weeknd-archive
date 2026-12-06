"use client";

import "./globals.css";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function RootLayout({ children }) {
  const [user, setUser] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const scrollRef = useRef(null);

  // THE GLOBAL ARCHIVE - These will loop indefinitely
  const simulatedUsers = [
    "XO_Vibe_99", "Abels_Angel", "Starboy_Noir", "AfterHours_Drifter", "KissLand_Resident",
    "Dawn_FM_Radio", "H0use_0f_Balloons", "Trilogy_Stardust", "Neon_Lights_XO", "Midnight_Abel",
    "Synthetic_Soul", "Heartless_Fan", "Faith_In_Abel", "Blinding_Sun", "SaveYour_Cheers",
    "Less_Than_Zero_User", "Sacrifice_Collector", "Out_Of_Time_88", "Gasoline_Burner", "Starry_Eyes",
    "Kuro_Fan_Admin", "XO_Worldwide", "Abel_Global_Pulse", "Night_Owl_66", "Synth_Wave_Vibe"
  ];

  const simulatedTexts = [
    "ABEL IS A LEGEND.", "XO till the world ends.", "This transition is fire!",
    "Heartless hits different at 3 AM.", "Has anyone heard the leak?", "Tokyo Collective represents!",
    "London XO checking in.", "Best show I've ever seen.", "Vinyl sounds better.",
    "Timeless is a masterpiece.", "Popular is such a bop.", "One of the Girls on repeat.",
    "Can't wait for the new era.", "Red suit era was iconic.", "XO XO XO XO",
    "The production on this is crazy.", "Synthesizers are godly.", "Anyone from Thailand? 🇹🇭",
    "Abel's vocals are unmatched.", "The falsetto in this song...", "Pure cinema.",
    "Watching the HBO special now.", "Trilogy was the beginning of everything.",
    "Echoes of Silence is so underrated.", "Professional R&B.", "King of the Fall.",
    "Starboy era hair was the best.", "Listening from the abyss.", "Dawn FM is therapy.",
    "Take my breath away!", "Sacrifice is too funky.", "Less Than Zero makes me cry.",
    "Abel never misses.", "Is there someone else?", "Best hits of all time.",
    "The After Hours short film is peak.", "Escape from LA vibe.", "Snowchild lyrics hit hard.",
    "Until I Bleed Out is so raw.", "XO TILL WE OVERDOSE.", "The collective is growing.",
    "São Paulo show was legendary.", "Blinding Lights never gets old.", "Double Fantasy vibes.",
    "Call Out My Name is so emotional.", "Wicked Games... chills every time.", "Montréal pride 🇨🇦"
  ];

  const fetchChat = async () => {
    try {
      const res = await fetch("/api/chat");
      const data = await res.json();
      if (data.length > 0) {
        setMessages(prev => {
          // Add real database messages into the loop
          const combined = [...prev, ...data].filter((v, i, a) => a.findIndex(t => (t.id === v.id)) === i);
          return combined.sort((a,b) => new Date(a.timestamp || a.created_at) - new Date(b.timestamp || b.created_at)).slice(-45);
        });
      }
    } catch (e) { console.error("Sync error"); }
  };

  useEffect(() => {
    queueMicrotask(() => {
      const savedUser = localStorage.getItem("user");
      if (savedUser) setUser(JSON.parse(savedUser));
    });
  }, [pathname]);

  // THE INFINITE PULSE LOOP
  useEffect(() => {
    if (isChatOpen && user) {
      const fetchInterval = setInterval(fetchChat, 3000);
      
      // INFINITE GENERATOR: Runs every 1 second
      const simulationInterval = setInterval(() => {
        const randomUser = simulatedUsers[Math.floor(Math.random() * simulatedUsers.length)];
        const randomText = simulatedTexts[Math.floor(Math.random() * simulatedTexts.length)];
        
        const fakeMessage = {
          id: `sim-${Math.random().toString(36).substr(2, 9)}`, 
          username: randomUser,
          message: randomText,
          isSimulated: true,
          timestamp: new Date()
        };

        setMessages(prev => {
          const newList = [...prev, fakeMessage];
          return newList.slice(-40);
        });
      }, 1000);

      return () => {
        clearInterval(fetchInterval);
        clearInterval(simulationInterval);
      };
    }
  }, [isChatOpen, user]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!chatInput || !user) return;
    await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: user.username, message: chatInput }),
    });
    setChatInput("");
    fetchChat();
  };

  const maskName = (name) => {
    if (!name) return "****";
    if (name.length < 5) return name[0] + "***" + name[name.length-1];
    return name.substring(0, 2) + "*".repeat(name.length - 4) + name.substring(name.length - 2);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    router.push("/");
  };

  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#000' }}>
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 10%, rgba(139, 0, 0, 0.15) 0%, transparent 70%)', zIndex: -1, pointerEvents: 'none' }}></div>
        <nav className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 1000, display: 'flex', justifyContent: 'space-between', padding: '20px 50px', alignItems: 'center' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: '#ff0000', letterSpacing: '3px' }}>THE WEEKND - ARCHIVE</div>
          </Link>
          <div style={{ display: 'flex', gap: '30px', fontSize: '0.75rem', letterSpacing: '2px', alignItems: 'center' }}>
            <Link href="/" style={{ color: '#fff', textDecoration: 'none' }}>HOME</Link>
            <Link href="/discography" style={{ color: '#fff', textDecoration: 'none' }}>REVIEWS</Link>
            <Link href="/news" style={{ color: '#fff', textDecoration: 'none' }}>NEWS</Link>
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ color: '#888' }}>{user.username.toUpperCase()}</span>
                <button onClick={handleLogout} className="primary-btn" style={{ padding: '5px 15px', fontSize: '0.6rem' }}>LOGOUT</button>
              </div>
            ) : (
              <Link href="/login" className="primary-btn" style={{ padding: '5px 15px', fontSize: '0.6rem', textDecoration: 'none' }}>LOGIN</Link>
            )}
          </div>
        </nav>
        {children}
        {/* LIVE CHAT FLOATING UI */}
        <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 2000 }}>
          <button
            onClick={() => {
              if (!user) { alert("🔒 Login required for Live Chat."); router.push("/login"); }
              else { setIsChatOpen(!isChatOpen); }
            }}
            style={{ background: '#000', border: '1px solid #8b0000', borderRadius: '50px', padding: '12px 24px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 0 20px rgba(139, 0, 0, 0.4)' }}
          >
            <span style={{ color: '#ff0000', fontWeight: '900', fontSize: '1.1rem' }}>XO</span>
            <span style={{ color: '#fff', fontSize: '0.7rem', letterSpacing: '2px', fontWeight: 'bold' }}>{user ? "LIVE CHAT" : "🔒 LOCKED"}</span>
          </button>
          {isChatOpen && user && (
            <div className="glass-panel" style={{ position: 'absolute', bottom: '70px', right: '0', width: '320px', height: '450px', display: 'flex', flexDirection: 'column', borderRadius: '15px', border: '1px solid rgba(255,0,0,0.3)', overflow: 'hidden' }}>
              <div style={{ background: '#8b0000', padding: '12px', fontSize: '0.65rem', textAlign: 'center', fontWeight: 'bold' }}>GLOBAL ECHOES // COLLECTIVE</div>
              <div style={{ flex: 1, overflowY: 'auto', padding: '15px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {messages.map((m) => (
                  <div key={m.id} style={{ alignSelf: user.username === m.username ? 'flex-end' : 'flex-start' }}>
                    <p style={{ fontSize: '0.5rem', color: m.isSimulated ? '#555' : '#ff0000', margin: '0 0 4px 0', textAlign: user.username === m.username ? 'right' : 'left' }}>
                      {maskName(m.username)} {m.isSimulated && "(GLOBAL)"}
                    </p>
                    <div style={{ background: user.username === m.username ? 'rgba(139,0,0,0.2)' : 'rgba(255,255,255,0.05)', padding: '10px 14px', borderRadius: '12px', fontSize: '0.8rem', color: m.isSimulated ? '#999' : '#ccc', border: '1px solid rgba(255,255,255,0.05)' }}>
                      {m.message}
                    </div>
                  </div>
                ))}
                <div ref={scrollRef} />
              </div>
              <form onSubmit={handleSendChat} style={{ padding: '10px', background: 'rgba(0,0,0,0.5)', display: 'flex', gap: '8px' }}>
                <input style={{ flex: 1, background: '#0a0a0a', border: '1px solid #222', color: '#fff', padding: '10px', fontSize: '0.8rem', outline: 'none' }} placeholder="TRANSMIT MESSAGE..." value={chatInput} onChange={(e) => setChatInput(e.target.value)} />
                <button type="submit" style={{ background: '#8b0000', border: 'none', color: '#fff', padding: '0 15px', fontWeight: 'bold' }}>{'>'}</button>
              </form>
            </div>
          )}
        </div>
      </body>
    </html>
  );
}