export default function Footer() {
  return (
    <footer style={{background:'#172B36',borderTop:'1px solid rgba(255,200,1,0.08)',padding:'48px 24px 32px'}}>
      <div style={{maxWidth:'1200px',margin:'0 auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:'32px',marginBottom:'48px'}}>
          <div style={{maxWidth:'260px'}}>
            <div style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'12px'}}>
              <span style={{fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:'16px',background:'linear-gradient(135deg,#FFC801,#FF9932)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>NEXUS</span>
              <span style={{fontFamily:'Inter,sans-serif',fontWeight:300,fontSize:'16px',color:'#F1F6F4',letterSpacing:'4px'}}>AI</span>
            </div>
            <p style={{fontFamily:'Inter,sans-serif',fontSize:'13px',color:'rgba(217,232,226,0.5)',lineHeight:1.6}}>AI-powered data automation for the next generation of builders.</p>
          </div>
          {[['Product',['Features','Pricing','Changelog','Roadmap']],['Developers',['Docs','API Reference','SDKs','Status']],['Company',['About','Blog','Careers','Contact']]].map(([heading, links]) => (
            <div key={heading} role="navigation" aria-label={heading}>
              <h4 style={{fontFamily:'JetBrains Mono,monospace',fontSize:'11px',letterSpacing:'2px',color:'#FFC801',fontWeight:600,marginBottom:'16px'}}>{heading.toUpperCase()}</h4>
              <ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:'10px'}}>
                {links.map(l => (
                  <li key={l}><a href="#" style={{fontFamily:'Inter,sans-serif',fontSize:'13px',color:'rgba(217,232,226,0.5)',textDecoration:'none',transition:'color 180ms ease-out'}}
                    onMouseEnter={e=>e.target.style.color='#FFC801'}
                    onMouseLeave={e=>e.target.style.color='rgba(217,232,226,0.5)'}
                  >{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{borderTop:'1px solid rgba(217,232,226,0.08)',paddingTop:'24px',display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:'12px'}}>
          <p style={{fontFamily:'Inter,sans-serif',fontSize:'12px',color:'rgba(217,232,226,0.3)'}}>© 2026 NexusAI. All rights reserved.</p>
          <p style={{fontFamily:'JetBrains Mono,monospace',fontSize:'11px',color:'rgba(255,200,1,0.3)',letterSpacing:'1px'}}>BUILT FOR FRONTEND BATTLE 3.0 — IIT BHUBANESWAR</p>
        </div>
      </div>
    </footer>
  );
}
