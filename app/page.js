import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ 
      height: '90vh', 
      display: 'flex', 
      flexDirection: 'row', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      backgroundColor: '#050505',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* LEFT SIDE: Text Section */}
      <div style={{ 
        flex: 1, 
        paddingLeft: '10%', 
        zIndex: 10, 
        position: 'relative' 
      }}>
        <h1 className="hero-title" style={{ fontSize: '6.5rem', lineHeight: '0.85', marginBottom: '20px' }}>
          AFTER<br/>HOURS
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          maxWidth: '450px', 
          margin: '20px 0 40px 0', 
          letterSpacing: '4px',
          color: '#888',
          textTransform: 'uppercase'
        }}>
          THE DEFINITIVE ABEL TESFAYE COLLECTION
        </p>
        <Link href="/discography">
          <button className="primary-btn">Enter Archive</button>
        </Link>
      </div>

      {/* RIGHT SIDE: Super Zoomed Hero Image */}
      <div style={{ 
        position: 'absolute',
        right: '0',
        top: '0',
        width: '60%', 
        height: '100%',
        zIndex: 1
      }}>
        <img 
          src="https://i.pinimg.com/736x/10/b7/9b/10b79bedc2c5e449090428d6ebc1bc1f.jpg" 
          alt="The Weeknd" 
          style={{ 
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'right center', 
            transform: 'scale(1.2)', 
            filter: 'brightness(0.8)',
            maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)' 
          }} 
        />
      </div>
    </div>
  );
}