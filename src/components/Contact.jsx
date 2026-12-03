import React, { useState } from 'react';
import './Contact.css';

export default function Contact({ onNotify }) {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'contactaiugc@gmail.com';

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(emailAddress);
      } else {
        // Fallback
        const textArea = document.createElement('textarea');
        textArea.value = emailAddress;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      if (onNotify) {
        onNotify('Email address copied to clipboard: ' + emailAddress);
      }
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy email', err);
    }
  };

  const emailTemplates = [
    {
      label: 'New AI Ad Campaign Inquiry',
      subject: '[Inquiry] FRAME RUSH — AI Video Ad Campaign for E-Commerce Brand',
      body: 'Hi FRAME RUSH,%0D%0A%0D%0AWe would like to discuss AI-powered video ad concepts for our e-commerce brand.%0D%0A%0D%0AProduct Website: %0D%0ATarget Platforms (TikTok/Meta): %0D%0AEstimated Timeline: %0D%0A%0D%0ABest,%0D%0A[Your Name]'
    },
    {
      label: 'Spec Ad Concept Request',
      subject: '[Spec Concept] FRAME RUSH — AI Commercial Demo Request',
      body: 'Hi FRAME RUSH,%0D%0A%0D%0AWe are interested in exploring a custom AI video concept for our upcoming product launch.%0D%0A%0D%0AStore URL: %0D%0AKey Product Benefit: %0D%0A%0D%0ALooking forward to hearing your thoughts.%0D%0A%0D%0A[Your Name]'
    }
  ];

  return (
    <section id="contact" className="section section-border-top subtle-grid-bg">
      <div className="container contact-container">
        <div className="contact-badge-wrap">
          <div className="section-tag">
            <span className="status-dot"></span>
            <span>FRAME RUSH • CONTACT</span>
          </div>
        </div>

        {/* Contact Headline */}
        <h2 className="contact-headline">
          LET’S CREATE <span className="headline-accent">TOGETHER.</span>
        </h2>

        {/* Subtitle / Explanatory Text */}
        <p className="contact-subtitle">
          Whether you are looking to test fresh AI-driven hooks for your Meta & TikTok ad spend, 
          or need cinematic product demonstration concepts without long production cycles, 
          reach out to FRAME RUSH to discuss your brand's upcoming creative needs.
        </p>

        {/* Main Email Interaction Box */}
        <div className="contact-card">
          <div className="contact-card-inner">
            <span className="contact-direct-label">FRAME RUSH — DIRECT STUDIO INQUIRY</span>
            <div className="contact-email-row">
              <a 
                href={`mailto:${emailAddress}?subject=${encodeURIComponent('[Inquiry] FRAME RUSH AI Video Project')}`} 
                className="contact-email-link"
                title="Open default email client"
              >
                {emailAddress}
              </a>

              <div className="contact-actions-row">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`btn-copy ${copied ? 'is-copied' : ''}`}
                  aria-label="Copy email address to clipboard"
                >
                  {copied ? (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                      </svg>
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${emailAddress}?subject=${encodeURIComponent('[Inquiry] FRAME RUSH — Let’s Create Together')}`}
                  className="btn btn-primary contact-send-btn"
                >
                  <span>Let's Create Together</span>
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.33334 8H12.6667M12.6667 8L8.66668 4M12.6667 8L8.66668 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Clickable Email Starters */}
        <div className="contact-templates-wrap">
          <span className="templates-label">Quick Mail Templates:</span>
          <div className="templates-pills">
            {emailTemplates.map((tmpl) => (
              <a
                key={tmpl.label}
                href={`mailto:${emailAddress}?subject=${encodeURIComponent(tmpl.subject)}&body=${tmpl.body}`}
                className="template-pill"
                title={`Click to email with pre-filled subject: ${tmpl.subject}`}
              >
                <span>{tmpl.label}</span>
                <span className="pill-arrow">↗</span>
              </a>
            ))}
          </div>
        </div>

        {/* What to Expect Box */}
        <div className="expectations-grid">
          <div className="expectation-item">
            <span className="expectation-title">FOUNDER-LED COLLABORATION</span>
            <p className="expectation-desc">Direct communication with the founder at FRAME RUSH. No account managers or communication bottlenecks.</p>
          </div>
          <div className="expectation-item">
            <span className="expectation-title">US TIME ZONE ALIGNMENT</span>
            <p className="expectation-desc">Flexible overlap with Eastern and Pacific working hours for prompt updates and revisions.</p>
          </div>
          <div className="expectation-item">
            <span className="expectation-title">RAPID INITIAL CONCEPTS</span>
            <p className="expectation-desc">Receive initial script concepts, visual storyboards, and hook variations within days.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
