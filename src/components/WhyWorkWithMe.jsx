import React from 'react';
import './WhyWorkWithMe.css';

export default function WhyWorkWithMe() {
  const pillars = [
    {
      number: '01',
      title: 'Founder-Led Creative Direction',
      desc: 'FRAME RUSH operates as a focused, founder-led AI creative studio. You collaborate directly with the creative director from initial concept to final export—with zero agency bloat or communication layers.'
    },
    {
      number: '02',
      title: 'Product-Focused Storytelling',
      desc: 'Every cut, macro angle, and scene transition is engineered around your product’s distinct value proposition. Each ad visually isolates customer pain points and demonstrates tangible product benefits.'
    },
    {
      number: '03',
      title: 'Multiple Visual Styles',
      desc: 'Flexibility across creative aesthetics: from authentic, native iPhone-style UGC ads that blend into social feeds, to high-end cinematic commercials featuring macro lighting, fluid dynamics, and studio-grade finish.'
    },
    {
      number: '04',
      title: 'Social-First Vertical Formats',
      desc: 'Built natively in 9:16 vertical ratio with ad platform safe zones in mind. Dynamic kinetic captions, clear text overlays, and responsive mobile framing optimized specifically for TikTok, Meta Reels, and YouTube Shorts.'
    }
  ];

  return (
    <section id="about" className="section section-border-top">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <span className="status-dot"></span>
            <span>ABOUT FRAME RUSH</span>
          </div>
          <h2 className="section-title">AI CREATIVE STUDIO FOR E-COMMERCE</h2>
          <p className="section-subtitle">
            FRAME RUSH is a founder-led AI creative studio producing AI-powered advertising content for 
            e-commerce brands—built for clarity, visual craft, and fast creative iteration.
          </p>
        </div>

        {/* Why Grid */}
        <div className="why-grid">
          {pillars.map((pillar) => (
            <div key={pillar.number} className="why-card">
              <div className="why-card-header">
                <span className="why-card-num">{pillar.number}</span>
                <div className="why-card-rule" aria-hidden="true"></div>
              </div>
              <h3 className="why-card-title">{pillar.title}</h3>
              <p className="why-card-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
