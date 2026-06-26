export const PRICING_MATRIX = {
  tiers: {
    starter: {
      name: 'Starter',
      description: 'For solo builders & small teams',
      base_rate: 29,
      features: ['5 Automation Pipelines','50K API Calls / mo','Real-time Dashboard','Email Support','99.5% Uptime SLA'],
      featured: false,
      cta: 'Start Free Trial',
    },
    pro: {
      name: 'Pro',
      description: 'For growing teams shipping fast',
      base_rate: 79,
      features: ['Unlimited Pipelines','500K API Calls / mo','Advanced Analytics','Priority Support','99.9% Uptime SLA','Custom Webhooks','Team Workspaces'],
      featured: true,
      cta: 'Get Started',
    },
    enterprise: {
      name: 'Enterprise',
      description: 'For mission-critical operations',
      base_rate: 199,
      features: ['Unlimited Everything','10M+ API Calls / mo','Dedicated Infrastructure','24/7 Dedicated Support','99.99% Uptime SLA','SOC2 & HIPAA Ready','Custom Integrations','SLA Guarantee'],
      featured: false,
      cta: 'Contact Sales',
    },
  },
  regional_tariffs: { USD: 1.0, INR: 83.5, EUR: 0.92 },
  currency_symbols: { USD: '$', INR: '₹', EUR: '€' },
  billing_multipliers: { monthly: 1.0, annual: 0.8 },
};

export function computePrice(tier_key, currency, billing) {
  const tier = PRICING_MATRIX.tiers[tier_key];
  const tariff = PRICING_MATRIX.regional_tariffs[currency];
  const multiplier = PRICING_MATRIX.billing_multipliers[billing];
  const raw = tier.base_rate * tariff * multiplier;
  if (currency === 'INR') return Math.round(raw).toLocaleString('en-IN');
  return Math.round(raw).toLocaleString('en-US');
}

export function getCurrencySymbol(c) {
  return PRICING_MATRIX.currency_symbols[c];
}
