import { useState, useEffect, useRef } from 'react';
import { FEATURES } from '../data/features.js';

// SVG icon inline renderer
function Icon({ name, gold = false, size = 20 }) {
  const icons = {
    'chart-pie': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><path d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z"/><path d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z"/></svg>,
    'cog-8-tooth': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><path d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93c.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204c.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78c-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107c-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93c-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 0 1-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204c-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78c.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 0 1 .12-1.45l.773-.773a1.125 1.125 0 0 1 1.45-.12l.737.527c.35.25.807.272 1.204.107c.397-.165.71-.505.78-.929l.15-.894Z"/><path d="M15 12a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z"/></svg>,
    'arrow-trending-up': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><path d="M2.25 18 9 11.25l4.306 4.307a11.95 11.95 0 0 1 5.814-5.519l2.74-1.22m0 0-5.94-2.28m5.94 2.28-2.28 5.941"/></svg>,
    'cube-16-solid': <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}><path d="M12.378 1.602a.75.75 0 0 0-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03ZM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 0 0 .372-.648V7.93ZM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 0 0 .372.648l8.628 5.033Z"/></svg>,
    'arrow-path': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}><path d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"/></svg>,
  };
  return <span style={{color: gold ? '#FFC801' : 'currentColor', display:'inline-flex'}}>{icons[name] || null}</span>;
}

// Bento node
function BentoNode({ feature, isActive, onHover }) {
  return (
    <article
      className={`feature-card${isActive ? ' active' : ''}`}
      style={{
        gridColumn: feature.wide ? 'span 2' : 'span 1',
        gridRow: feature.tall ? 'span 2' : 'span 1',
        padding: '28px',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={() => onHover(feature.id)}
      onMouseLeave={() => onHover(null)}
    >
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'16px'}}>
        <div style={{background:'rgba(255,200,1,0.1)',borderRadius:'10px',padding:'10px',display:'inline-flex'}}>
          <Icon name={feature.icon} gold size={22} />
        </div>
        <span style={{fontFamily:'JetBrains Mono,monospace',fontSize:'9px',letterSpacing:'2px',color:'#FFC801',fontWeight:600,opacity:0.7}}>{feature.tag}</span>
      </div>
      <h3 style={{fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:'17px',color:'#F1F6F4',marginBottom:'10px'}}>{feature.title}</h3>
      <p style={{fontFamily:'Inter,sans-serif',fontSize:'13px',color:'rgba(217,232,226,0.7)',lineHeight:1.6}}>{feature.description}</p>
      <div style={{marginTop:'20px',display:'inline-flex',alignItems:'center',gap:'6px',background:'rgba(255,200,1,0.08)',border:'1px solid rgba(255,200,1,0.15)',borderRadius:'100px',padding:'4px 12px'}}>
        <span style={{fontFamily:'JetBrains Mono,monospace',fontSize:'11px',color:'#FFC801',fontWeight:600}}>{feature.metric}</span>
      </div>
    </article>
  );
}

// Accordion item
function AccordionItem({ feature, isOpen, onToggle }) {
  const contentRef = useRef(null);
  return (
    <article style={{borderBottom:'1px solid rgba(255,200,1,0.1)'}}>
      <button
        onClick={() => onToggle(feature.id)}
        aria-expanded={isOpen}
        aria-controls={`accordion-panel-${feature.id}`}
        style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'20px 0',background:'none',border:'none',cursor:'pointer',color:'#F1F6F4',textAlign:'left'}}
      >
        <div style={{display:'flex',alignItems:'center',gap:'14px'}}>
          <div style={{background:'rgba(255,200,1,0.1)',borderRadius:'8px',padding:'8px',display:'inline-flex'}}>
            <Icon name={feature.icon} gold size={18} />
          </div>
          <div>
            <span style={{fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:'14px',color:'#F1F6F4',display:'block'}}>{feature.title}</span>
            <span style={{fontFamily:'JetBrains Mono,monospace',fontSize:'9px',letterSpacing:'1.5px',color:'#FFC801',opacity:0.7}}>{feature.tag}</span>
          </div>
        </div>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18"
          style={{flexShrink:0,color:'rgba(241,246,244,0.5)',transition:'transform 200ms ease-out',transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'}}>
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/>
        </svg>
      </button>
      <div
        id={`accordion-panel-${feature.id}`}
        role="region"
        style={{
          maxHeight: isOpen ? '300px' : '0',
          overflow: 'hidden',
          transition: 'max-height 350ms ease-in-out',
        }}
      >
        <div style={{paddingBottom:'20px',paddingLeft:'52px'}}>
          <p style={{fontFamily:'Inter,sans-serif',fontSize:'14px',color:'rgba(217,232,226,0.75)',lineHeight:1.6,marginBottom:'12px'}}>{feature.description}</p>
          <span style={{fontFamily:'JetBrains Mono,monospace',fontSize:'11px',color:'#FFC801',fontWeight:600,background:'rgba(255,200,1,0.08)',padding:'4px 10px',borderRadius:'100px'}}>{feature.metric}</span>
        </div>
      </div>
    </article>
  );
}

export default function BentoAccordion() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [openIndex, setOpenIndex] = useState(null);
  const activeIndexRef = useRef(null);
  const isMobileRef = useRef(false);

  // Track hovered bento index in a ref for resize transfer
  const handleHover = (id) => {
    activeIndexRef.current = id;
    setActiveIndex(id);
  };

  const handleAccordionToggle = (id) => {
    setOpenIndex(prev => prev === id ? null : id);
  };

  // Context lock: transfer bento hover → accordion on resize
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    isMobileRef.current = mq.matches;

    const handleResize = (e) => {
      const nowMobile = e.matches;
      if (nowMobile && !isMobileRef.current) {
        // Transitioned to mobile — transfer active bento index
        if (activeIndexRef.current !== null) {
          setOpenIndex(activeIndexRef.current);
        }
      }
      isMobileRef.current = nowMobile;
    };

    mq.addEventListener('change', handleResize);
    return () => mq.removeEventListener('change', handleResize);
  }, []);

  return (
    <section id="features" aria-label="Platform Features" style={{padding:'100px 24px',maxWidth:'1200px',margin:'0 auto'}}>
      <div className="reveal" style={{textAlign:'center',marginBottom:'64px'}}>
        <span style={{fontFamily:'JetBrains Mono,monospace',fontSize:'11px',letterSpacing:'2px',color:'#FFC801',fontWeight:600}}>PLATFORM CAPABILITIES</span>
        <h2 style={{fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:'clamp(28px,4vw,48px)',color:'#F1F6F4',marginTop:'12px',lineHeight:1.2}}>
          Built for the <span className="gradient-text">AI-first era</span>
        </h2>
        <p style={{fontFamily:'Inter,sans-serif',fontSize:'16px',color:'rgba(217,232,226,0.7)',marginTop:'16px',maxWidth:'520px',margin:'16px auto 0'}}>Every feature engineered for speed, reliability, and intelligence.</p>
      </div>

      {/* Desktop Bento Grid */}
      <div className="bento-grid reveal" role="list" aria-label="Feature grid">
        {/* Row 1: wide + tall */}
        <BentoNode feature={FEATURES[0]} isActive={activeIndex===0} onHover={handleHover} />
        <BentoNode feature={{...FEATURES[1], tall:true}} isActive={activeIndex===1} onHover={handleHover} />
        {/* Row 2: under wide */}
        <BentoNode feature={FEATURES[2]} isActive={activeIndex===2} onHover={handleHover} />
        <BentoNode feature={FEATURES[3]} isActive={activeIndex===3} onHover={handleHover} />
        {/* Row 3: wide spanning cols 1-2 */}
        <BentoNode feature={FEATURES[4]} isActive={activeIndex===4} onHover={handleHover} />
      </div>

      {/* Mobile Accordion */}
      <div className="accordion-list reveal" role="list" aria-label="Feature accordion">
        {FEATURES.map(f => (
          <AccordionItem key={f.id} feature={f} isOpen={openIndex===f.id} onToggle={handleAccordionToggle} />
        ))}
      </div>
    </section>
  );
}
