import { ArrowUpRight, Check } from 'lucide-react';

export default function ServicePage({ service }) {
  const Icon = service.icon;
  return <>
    <section className="service-hero">
      <div className="service-hero-copy"><p className="eyebrow"><span/>{service.eyebrow}</p><div className="service-symbol"><Icon size={22}/><span>{service.title}</span></div><h1>{service.heading}</h1><p className="service-lead">{service.intro}</p><a className="button dark" href="/#contact">Discuss your project <ArrowUpRight size={17}/></a><p className="service-hero-note">{service.accent}</p></div>
      <div className="service-hero-image"><img src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=1500&q=85`} alt={service.alt}/><span className="service-image-caption">{service.title.toUpperCase()}</span></div>
    </section>
    <section className="service-offerings section"><div className="section-head"><div><div className="section-kicker">HOW WE CAN HELP</div><h2>Considered work.<br/><em>Clear scope.</em></h2></div><p>{service.intro}</p></div><div className="offering-grid">{service.offerings.map((item, i)=><article className="offering-card" key={item}><span className="offering-number">0{i+1}</span><Check size={18}/><h3>{item}</h3></article>)}</div></section>
    <section className="service-process section"><div className="section-head"><div><div className="section-kicker">A PRACTICAL PROCESS</div><h2>From first brief<br/>to <em>finished work.</em></h2></div><p>Start with a conversation. We will help you understand the next steps for your project.</p></div><div className="service-steps">{service.steps.map(([number, title, text])=><article className="service-step" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div><p className="scope-note">{service.note}</p></section>
    <section className="service-callout"><div><div className="section-kicker">HAVE A PROJECT IN MIND?</div><h2>Let's talk about<br/><em>what you need.</em></h2></div><a className="button dark" href="/#contact">Start a conversation <ArrowUpRight size={17}/></a></section>
  </>;
}
