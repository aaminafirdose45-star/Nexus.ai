export default function Navbar() {
  return (
    <header style={{position:'fixed',top:0,left:0,right:0,zIndex:9999}}>
      <nav aria-label="Main navigation" style={{
        backdropFilter:'blur(12px)',
        background:'rgba(23,43,54,0.95)',
        borderBottom:'1px solid rgba(255,200,1,0.08)',
        height:'80px',
        display:'flex',
        alignItems:'center',
        width:'100%',
      }}>
        <div style={{
          maxWidth:'1200px',
          margin:'0 auto',
          padding:'0 24px',
          width:'100%',
          display:'flex',
          alignItems:'center',
          justifyContent:'space-between',
          position:'relative',
        }}>
          {/* Logo */}
          <a href="/" style={{display:'flex',alignItems:'center',gap:'6px',textDecoration:'none',flexShrink:0,zIndex:1}}>
            <span style={{fontFamily:'"JetBrains Mono",monospace',fontWeight:700,fontSize:'24px',background:'linear-gradient(135deg,#FFC801,#FF9932)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>NEXUS</span>
            <span style={{fontFamily:'Inter,sans-serif',fontWeight:300,fontSize:'24px',color:'#F1F6F4',letterSpacing:'4px'}}>AI</span>
          </a>

          {/* Desktop nav links - hidden on mobile via inline style + class */}
          <div style={{display:'flex',gap:'32px',position:'absolute',left:'50%',transform:'translateX(-50%)'}}>
            {['Features','Pricing','Docs','Blog'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`}
                style={{fontFamily:'Inter,sans-serif',fontSize:'16px',color:'rgba(241,246,244,0.7)',textDecoration:'none',whiteSpace:'nowrap'}}
                onMouseEnter={e=>e.target.style.color='#FFC801'}
                onMouseLeave={e=>e.target.style.color='rgba(241,246,244,0.7)'}
              >{l}</a>
            ))}
          </div>

          {/* CTA */}
          <a href="#pricing" style={{
            fontFamily:'"JetBrains Mono",monospace',
            fontSize:'14px',fontWeight:700,
            color:'#172B36',
            padding:'9px 18px',
            borderRadius:'8px',
            textDecoration:'none',
            background:'linear-gradient(135deg,#FFC801,#FF9932)',
            flexShrink:0,
            whiteSpace:'nowrap',
            zIndex:1,
          }}>START FREE →</a>
        </div>
      </nav>
    </header>
  );
}
