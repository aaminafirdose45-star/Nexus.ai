import { useRef, useCallback } from 'react';
import { PRICING_MATRIX, computePrice, getCurrencySymbol } from '../data/pricingMatrix.js';

export default function Pricing() {
  // Use refs for billing/currency — avoids re-rendering parent or card layout
  const billingRef = useRef('monthly');
  const currencyRef = useRef('USD');

  // DOM refs to price text nodes — update ONLY these
  const priceRefs = useRef({});
  const symbolRefs = useRef({});
  const periodRefs = useRef({});
  const badgeRef = useRef(null);
  const toggleRef = useRef(null);

  const updatePrices = useCallback(() => {
    const billing = billingRef.current;
    const currency = currencyRef.current;
    const symbol = getCurrencySymbol(currency);

    Object.keys(PRICING_MATRIX.tiers).forEach(tierKey => {
      const priceEl = priceRefs.current[tierKey];
      const symbolEl = symbolRefs.current[tierKey];
      if (!priceEl || !symbolEl) return;

      // Fade out → update text → fade in (isolated to text node)
      priceEl.style.opacity = '0';
      symbolEl.style.opacity = '0';
      setTimeout(() => {
        priceEl.textContent = computePrice(tierKey, currency, billing);
        symbolEl.textContent = symbol;
        priceEl.style.opacity = '1';
        symbolEl.style.opacity = '1';
      }, 120);
    });

    // Update period label
    if (periodRefs.current.label) {
      periodRefs.current.label.textContent = billing === 'annual' ? '/ yr' : '/ mo';
    }
    // Update discount badge
    if (badgeRef.current) {
      badgeRef.current.style.opacity = billing === 'annual' ? '1' : '0';
    }
  }, []);

  const handleBillingToggle = useCallback(() => {
    billingRef.current = billingRef.current === 'monthly' ? 'annual' : 'monthly';
    if (toggleRef.current) {
      toggleRef.current.classList.toggle('active', billingRef.current === 'annual');
    }
    updatePrices();
  }, [updatePrices]);

  const handleCurrencyChange = useCallback((e) => {
    currencyRef.current = e.target.value;
    updatePrices();
  }, [updatePrices]);

  const tierKeys = Object.keys(PRICING_MATRIX.tiers);

  return (
    <section id="pricing" aria-label="Pricing plans" style={{padding:'100px 24px',background:'rgba(17,76,90,0.08)'}}>
      <div style={{maxWidth:'1100px',margin:'0 auto'}}>
        <div className="reveal" style={{textAlign:'center',marginBottom:'56px'}}>
          <span style={{fontFamily:'JetBrains Mono,monospace',fontSize:'11px',letterSpacing:'2px',color:'#FFC801',fontWeight:600}}>TRANSPARENT PRICING</span>
          <h2 style={{fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:'clamp(28px,4vw,48px)',color:'#F1F6F4',marginTop:'12px'}}>
            Pay for what you <span className="gradient-text">actually use</span>
          </h2>

          {/* Controls row */}
          <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'24px',marginTop:'36px',flexWrap:'wrap'}}>
            {/* Billing toggle */}
            <div style={{display:'flex',alignItems:'center',gap:'12px'}}>
              <span style={{fontFamily:'Inter,sans-serif',fontSize:'13px',color:'rgba(241,246,244,0.7)'}}>Monthly</span>
              <button
                ref={toggleRef}
                className="toggle-pill"
                onClick={handleBillingToggle}
                role="switch"
                aria-checked="false"
                aria-label="Toggle annual billing"
              >
                <span className="toggle-thumb" />
              </button>
              <span style={{fontFamily:'Inter,sans-serif',fontSize:'13px',color:'rgba(241,246,244,0.7)'}}>Annual</span>
              <span ref={badgeRef} style={{fontFamily:'JetBrains Mono,monospace',fontSize:'10px',fontWeight:700,color:'#172B36',background:'linear-gradient(135deg,#FFC801,#FF9932)',padding:'3px 8px',borderRadius:'100px',opacity:0,transition:'opacity 180ms ease-out'}}>SAVE 20%</span>
            </div>

            {/* Currency selector */}
            <select
              className="currency-select"
              onChange={handleCurrencyChange}
              aria-label="Select currency"
              defaultValue="USD"
            >
              <option value="USD">USD $</option>
              <option value="INR">INR ₹</option>
              <option value="EUR">EUR €</option>
            </select>
          </div>
        </div>

        {/* Pricing cards grid */}
        <div className="reveal" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:'24px'}}>
          {tierKeys.map((tierKey) => {
            const tier = PRICING_MATRIX.tiers[tierKey];
            const initialPrice = computePrice(tierKey, 'USD', 'monthly');
            return (
              <article
                key={tierKey}
                className={`pricing-card${tier.featured ? ' featured' : ''}`}
                style={{padding:'36px',position:'relative'}}
              >
                {tier.featured && (
                  <div style={{position:'absolute',top:'-1px',left:'50%',transform:'translateX(-50%)',background:'linear-gradient(135deg,#FFC801,#FF9932)',padding:'4px 20px',borderRadius:'0 0 10px 10px',fontFamily:'JetBrains Mono,monospace',fontSize:'10px',fontWeight:700,color:'#172B36',letterSpacing:'1px'}}>
                    MOST POPULAR
                  </div>
                )}

                <header>
                  <h3 style={{fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:'20px',color:'#F1F6F4'}}>{tier.name}</h3>
                  <p style={{fontFamily:'Inter,sans-serif',fontSize:'13px',color:'rgba(217,232,226,0.6)',marginTop:'6px'}}>{tier.description}</p>
                </header>

                {/* Price — only these text nodes update */}
                <div style={{margin:'28px 0',display:'flex',alignItems:'flex-end',gap:'2px'}}>
                  <span
                    ref={el => symbolRefs.current[tierKey] = el}
                    style={{fontFamily:'JetBrains Mono,monospace',fontWeight:600,fontSize:'20px',color:'#FFC801',transition:'opacity 120ms ease-out',lineHeight:1.5}}
                  >$</span>
                  <span
                    ref={el => priceRefs.current[tierKey] = el}
                    style={{fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:'44px',color:'#F1F6F4',lineHeight:1,transition:'opacity 120ms ease-out'}}
                  >{initialPrice}</span>
                  <span
                    ref={el => { if(el) periodRefs.current.label = el; }}
                    style={{fontFamily:'Inter,sans-serif',fontSize:'13px',color:'rgba(241,246,244,0.5)',marginBottom:'6px',marginLeft:'4px'}}
                  >/ mo</span>
                </div>

                <ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:'10px',marginBottom:'32px'}} aria-label={`${tier.name} features`}>
                  {tier.features.map((f, i) => (
                    <li key={i} style={{display:'flex',alignItems:'center',gap:'10px'}}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="#FFC801" strokeWidth="2" width="15" height="15" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>
                      <span style={{fontFamily:'Inter,sans-serif',fontSize:'13px',color:'rgba(217,232,226,0.8)'}}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={tier.featured ? 'gradient-btn' : ''}
                  style={{
                    display:'block',textAlign:'center',textDecoration:'none',
                    fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:'13px',
                    padding:'14px',borderRadius:'10px',letterSpacing:'0.5px',
                    ...(tier.featured
                      ? {color:'#172B36'}
                      : {color:'#D9E8E2',border:'1px solid rgba(217,232,226,0.2)',transition:'border-color 180ms ease-out,color 180ms ease-out'})
                  }}
                  onMouseEnter={e => { if(!tier.featured) { e.currentTarget.style.borderColor='rgba(255,200,1,0.4)'; e.currentTarget.style.color='#FFC801'; }}}
                  onMouseLeave={e => { if(!tier.featured) { e.currentTarget.style.borderColor='rgba(217,232,226,0.2)'; e.currentTarget.style.color='#D9E8E2'; }}}
                >{tier.cta} →</a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
