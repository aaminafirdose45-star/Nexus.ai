export default function Hero() {
  return (
    <section id="hero" aria-label="Hero" style={{
      position:'relative',
      minHeight:'100vh',
      display:'flex',
      alignItems:'center',
      justifyContent:'center',
      overflow:'hidden',
      paddingTop:'130px',
      paddingBottom:'60px',
    }}>
      {/* Glow blobs */}
      <div aria-hidden="true" style={{position:'absolute',top:'-100px',left:'-100px',width:'600px',height:'600px',background:'radial-gradient(circle, rgba(255,200,1,0.12) 0%, transparent 70%)',borderRadius:'50%',pointerEvents:'none'}}/>
      <div aria-hidden="true" style={{position:'absolute',bottom:'-150px',right:'-150px',width:'600px',height:'600px',background:'radial-gradient(circle, rgba(255,153,50,0.08) 0%, transparent 70%)',borderRadius:'50%',pointerEvents:'none'}}/>
      {/* Grid overlay */}
      <div aria-hidden="true" style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,200,1,0.04) 1px, transparent 1px),linear-gradient(90deg,rgba(255,200,1,0.04) 1px,transparent 1px)',backgroundSize:'60px 60px',pointerEvents:'none'}}/>

      <div style={{textAlign:'center',maxWidth:'880px',padding:'0 24px',position:'relative',zIndex:1}}>
        {/* Eyebrow */}
        <div className="animate-entry" style={{display:'inline-flex',alignItems:'center',gap:'10px',background:'rgba(255,200,1,0.1)',border:'1px solid rgba(255,200,1,0.2)',borderRadius:'100px',padding:'10px 24px',marginBottom:'32px'}}>
          <span style={{width:'8px',height:'8px',background:'#FFC801',borderRadius:'50%',display:'inline-block'}}/>
          <span style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'14px',letterSpacing:'2px',color:'#FFC801',fontWeight:600}}>NOW IN PUBLIC BETA</span>
        </div>

        {/* Headline */}
        <h1 className="animate-entry animate-entry-delay-1" style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'clamp(36px,6vw,80px)',fontWeight:700,lineHeight:1.1,color:'#F1F6F4',marginBottom:'24px'}}>
          Automate Everything.<br/>
          <span style={{background:'linear-gradient(135deg,#FFC801,#FF9932)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>Think in Data.</span>
        </h1>

        {/* Subheadline */}
        <p className="animate-entry animate-entry-delay-2" style={{fontFamily:'Inter,sans-serif',fontSize:'clamp(15px,2vw,20px)',color:'rgba(217,232,226,0.8)',lineHeight:1.7,maxWidth:'600px',margin:'0 auto 40px'}}>
          NexusAI connects your entire data stack and orchestrates AI models in real-time — so your team ships faster, decides smarter, and scales without friction.
        </p>

        {/* CTAs */}
        <div className="animate-entry animate-entry-delay-3" style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap'}}>
          <a href="#pricing" style={{fontFamily:'"JetBrains Mono",monospace',fontWeight:700,fontSize:'14px',color:'#172B36',padding:'14px 32px',borderRadius:'10px',textDecoration:'none',letterSpacing:'0.5px',background:'linear-gradient(135deg,#FFC801,#FF9932)'}}>
            START FOR FREE
          </a>
          <a href="#features" style={{fontFamily:'Inter,sans-serif',fontWeight:500,fontSize:'14px',color:'#D9E8E2',padding:'14px 32px',borderRadius:'10px',textDecoration:'none',border:'1px solid rgba(217,232,226,0.2)',transition:'border-color 180ms ease-out,color 180ms ease-out'}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(255,200,1,0.4)';e.currentTarget.style.color='#FFC801'}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(217,232,226,0.2)';e.currentTarget.style.color='#D9E8E2'}}
          >See How It Works →</a>
        </div>

        {/* Stats */}
        <div className="animate-entry animate-entry-delay-4" style={{display:'flex',gap:'48px',justifyContent:'center',marginTop:'72px',flexWrap:'wrap'}}>
          {[['10B+','Events processed daily'],['99.99%','Guaranteed uptime'],['< 50ms','Pipeline latency'],['300+','Native connectors']].map(([num,label]) => (
            <div key={num} style={{textAlign:'center'}}>
              <div style={{fontFamily:'"JetBrains Mono",monospace',fontSize:'clamp(22px,3vw,32px)',fontWeight:700,background:'linear-gradient(135deg,#FFC801,#FF9932)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>{num}</div>
              <div style={{fontFamily:'Inter,sans-serif',fontSize:'12px',color:'rgba(217,232,226,0.6)',marginTop:'4px'}}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
