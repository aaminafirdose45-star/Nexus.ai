export default function SocialProof() {
  const logos = ['Stripe', 'Notion', 'Linear', 'Vercel', 'Figma', 'Slack'];
  const testimonials = [
    { quote: "NexusAI cut our data pipeline build time from 3 weeks to 2 days. It's not even close.", name: "Priya Sharma", role: "Head of Data, Razorpay", initials: "PS" },
    { quote: "The zero-code automation alone replaced an entire engineering sprint every quarter.", name: "Marcus Chen", role: "CTO, Acme Corp", initials: "MC" },
    { quote: "Real-time analytics that actually run in real-time. Novel concept, executed perfectly.", name: "Sarah K.", role: "VP Engineering, Fintech Co", initials: "SK" },
  ];

  return (
    <section aria-label="Social proof" style={{padding:'80px 24px',maxWidth:'1200px',margin:'0 auto'}}>
      {/* Logos */}
      <div className="reveal" style={{textAlign:'center',marginBottom:'72px'}}>
        <p style={{fontFamily:'Inter,sans-serif',fontSize:'12px',letterSpacing:'2px',color:'rgba(217,232,226,0.4)',marginBottom:'32px',textTransform:'uppercase'}}>Trusted by teams at</p>
        <div style={{display:'flex',gap:'48px',justifyContent:'center',flexWrap:'wrap',alignItems:'center'}}>
          {logos.map(l => (
            <span key={l} style={{fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:'14px',color:'rgba(217,232,226,0.25)',letterSpacing:'2px'}}>{l}</span>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="reveal" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'24px'}}>
        {testimonials.map((t, i) => (
          <article key={i} className="stat-card" style={{padding:'28px'}}>
            <div style={{display:'flex',gap:'4px',marginBottom:'16px'}} aria-label="5 star rating">
              {[...Array(5)].map((_, j) => (
                <svg key={j} viewBox="0 0 20 20" fill="#FFC801" width="14" height="14" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z"/></svg>
              ))}
            </div>
            <blockquote style={{fontFamily:'Inter,sans-serif',fontSize:'14px',color:'rgba(241,246,244,0.85)',lineHeight:1.65,marginBottom:'20px',fontStyle:'italic'}}>"{t.quote}"</blockquote>
            <footer style={{display:'flex',alignItems:'center',gap:'12px'}}>
              <div style={{width:'36px',height:'36px',borderRadius:'50%',background:'linear-gradient(135deg,#FFC801,#FF9932)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:'12px',color:'#172B36',flexShrink:0}} aria-hidden="true">{t.initials}</div>
              <div>
                <div style={{fontFamily:'Inter,sans-serif',fontWeight:600,fontSize:'13px',color:'#F1F6F4'}}>{t.name}</div>
                <div style={{fontFamily:'Inter,sans-serif',fontSize:'11px',color:'rgba(217,232,226,0.5)'}}>{t.role}</div>
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
