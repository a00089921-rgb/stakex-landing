"use client";

import { useState, FormEvent } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setFormMessage(
      `Confirmed. ${trimmed} is on the StakeX institutional early-access list.`
    );
    setEmail("");
  };

  return (
    <div className="page-shell">
      {/* Header */}
      <header className="site-header">
        <div className="container nav-inner">
          <a href="#" className="brand" aria-label="StakeX Home">
            <img src="/logo.png" alt="StakeX" className="brand-logo" height={34} />
          </a>
          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#markets">Markets</a>
            <a href="#architecture">Platform</a>
            <a href="#pricing">Fees</a>
            <a href="#security">Security</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-actions">
            <a href="#waitlist" className="btn btn-ghost">Client Login</a>
            <a href="#waitlist" className="btn btn-primary">Request Access</a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero */}
        <section className="hero" id="hero">
          <div className="container hero-centered">
            <span className="hero-kicker">Institutional Trading Platform</span>
            <h1>
              Precision trading,
              <br />
              <span className="text-muted-heading">built for clarity.</span>
            </h1>
            <p className="hero-subtitle">
              Direct market access, transparent pricing, and a calm,
              distraction-free workspace engineered for modern capital.
            </p>
            <div className="hero-cta">
              <a href="#waitlist" className="btn btn-primary btn-lg">
                Open an Account
              </a>
              <a href="#architecture" className="btn btn-outline btn-lg">
                Explore Platform
              </a>
            </div>
          </div>
        </section>

        {/* 2. Institutional Trust Strip */}
        <section className="trust-strip">
          <div className="container trust-inner">
            <span>SOC 2 Type II Certified</span>
            <span className="trust-dot">•</span>
            <span>ISO 27001 Infrastructure</span>
            <span className="trust-dot">•</span>
            <span>Segregated Client Custody</span>
            <span className="trust-dot">•</span>
            <span>24/7 Institutional Desk</span>
          </div>
        </section>

        {/* 3. Global Markets Coverage */}
        <section id="markets" className="section">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">Global Markets</span>
              <h2>Multi-asset access from a single account.</h2>
              <p>Trade spot digital assets, global equities, and major FX pairs with unified margin.</p>
            </div>
            <div className="bento-grid">
              <article className="bento-card">
                <h3>Digital Assets</h3>
                <p>BTC, ETH, SOL, and 40+ institutional spot pairs with deep order-book liquidity.</p>
              </article>
              <article className="bento-card">
                <h3>US &amp; EU Equities</h3>
                <p>Direct access to S&amp;P 500, NASDAQ, and European blue-chip equities.</p>
              </article>
              <article className="bento-card">
                <h3>Foreign Exchange</h3>
                <p>Tight institutional spreads across G10 and major currency pairs 24/5.</p>
              </article>
              <article className="bento-card">
                <h3>Index &amp; Metals</h3>
                <p>Benchmark indices and spot precious metals for balanced portfolio hedging.</p>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Platform Architecture */}
        <section id="architecture" className="section section-muted">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">Platform Architecture</span>
              <h2>Engineered for speed, stripped of noise.</h2>
              <p>
                Every component is designed to give you institutional-grade
                control without visual clutter.
              </p>
            </div>
            <div className="bento-grid">
              <article className="bento-card">
                <div className="icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </div>
                <h3>Smart Order Routing</h3>
                <p>Sub-20ms execution across aggregated liquidity pools with minimal slippage.</p>
              </article>
              <article className="bento-card">
                <div className="icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                </div>
                <h3>Real-Time Risk Analytics</h3>
                <p>Monitor portfolio exposure, margin utilization, and P&amp;L in one clean view.</p>
              </article>
              <article className="bento-card">
                <div className="icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <h3>Transparent Fee Schedule</h3>
                <p>Flat, predictable maker-taker pricing with zero hidden spreads.</p>
              </article>
              <article className="bento-card">
                <div className="icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <h3>Hardware-Key Security</h3>
                <p>Enforced 2FA, biometric sign-in, and segregated cold-storage custody.</p>
              </article>
            </div>
          </div>
        </section>

        {/* 5. Execution & Liquidity */}
        <section id="execution" className="section">
          <div className="container split-band">
            <div>
              <span className="section-kicker">Execution Quality</span>
              <h2>Deterministic fills across 120+ global venues.</h2>
              <p className="band-copy">
                Our matching engine aggregates top-tier liquidity providers to
                deliver consistent price improvement and low-latency order
                acknowledgment.
              </p>
            </div>
            <div className="stat-trio">
              <div className="stat-box">
                <span className="stat-num">&lt; 18ms</span>
                <span className="stat-desc">Median Routing</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">99.99%</span>
                <span className="stat-desc">Core Uptime</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">$0</span>
                <span className="stat-desc">Hidden Markups</span>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Transparent Fee Schedule */}
        <section id="pricing" className="section section-muted">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">Fee Schedule</span>
              <h2>Simple, predictable pricing.</h2>
              <p>No minimum balance penalties or surprise platform fees.</p>
            </div>
            <div className="steps-row">
              <div className="step-item">
                <span className="step-idx">Standard</span>
                <h3>0.08% / 0.10%</h3>
                <p>Maker / Taker spot execution for individual active traders.</p>
              </div>
              <div className="step-item">
                <span className="step-idx">Pro</span>
                <h3>0.04% / 0.06%</h3>
                <p>Reduced institutional tiers for high-volume monthly accounts.</p>
              </div>
              <div className="step-item">
                <span className="step-idx">Institutional</span>
                <h3>Custom</h3>
                <p>Dedicated liquidity lines, FIX connectivity, and custom settlement.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Portfolio & Risk Analytics */}
        <section id="analytics" className="section">
          <div className="container split-band">
            <div>
              <span className="section-kicker">Portfolio Intelligence</span>
              <h2>Clear risk visibility at every moment.</h2>
              <p className="band-copy">
                Track realized and unrealized P&amp;L, asset allocation, and
                real-time margin health without exporting spreadsheets.
              </p>
            </div>
            <div className="security-tags">
              <span>Real-Time P&amp;L</span>
              <span>Margin Health</span>
              <span>Tax-Ready Exports</span>
            </div>
          </div>
        </section>

        {/* 8. Onboarding Workflow */}
        <section id="workflow" className="section section-muted">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">Onboarding</span>
              <h2>From verification to execution in minutes.</h2>
            </div>
            <div className="steps-row">
              <div className="step-item">
                <span className="step-idx">01</span>
                <h3>Verify Identity</h3>
                <p>Streamlined KYC/KYB onboarding designed for individual and institutional accounts.</p>
              </div>
              <div className="step-item">
                <span className="step-idx">02</span>
                <h3>Allocate Capital</h3>
                <p>Fund via SWIFT, SEPA, ACH, or supported digital rails with zero deposit fees.</p>
              </div>
              <div className="step-item">
                <span className="step-idx">03</span>
                <h3>Execute Globally</h3>
                <p>Trade spot, equities, and FX from a unified, sober interface.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. API & Algorithmic Trading */}
        <section id="api" className="section">
          <div className="container split-band">
            <div>
              <span className="section-kicker">Developer &amp; Quant API</span>
              <h2>Built for systematic strategies.</h2>
              <p className="band-copy">
                Connect your trading systems via low-latency REST, WebSocket
                market data feeds, or institutional FIX 4.4 endpoints.
              </p>
            </div>
            <div className="security-tags">
              <span>REST API</span>
              <span>WebSocket Streams</span>
              <span>FIX 4.4</span>
            </div>
          </div>
        </section>

        {/* 10. Custody & Security */}
        <section id="security" className="section section-muted">
          <div className="container security-panel">
            <div>
              <span className="section-kicker">Custody &amp; Compliance</span>
              <h2>Built to institutional security standards.</h2>
              <p>
                Client assets are held in segregated accounts with 256-bit TLS
                encryption, continuous auditing, and strict access controls.
              </p>
            </div>
            <div className="security-tags">
              <span>256-bit Encryption</span>
              <span>Segregated Custody</span>
              <span>Real-Time Audit Logs</span>
            </div>
          </div>
        </section>

        {/* 11. FAQ */}
        <section id="faq" className="section">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">Questions</span>
              <h2>Frequently asked questions.</h2>
            </div>
            <div className="faq-grid">
              <div className="step-item">
                <h3>How are client funds held?</h3>
                <p>All client capital is held in segregated custody accounts, separate from StakeX operating funds.</p>
              </div>
              <div className="step-item">
                <h3>Which regions are supported?</h3>
                <p>StakeX supports eligible individual and institutional clients across North America, Europe, and APAC.</p>
              </div>
              <div className="step-item">
                <h3>Are there deposit or withdrawal fees?</h3>
                <p>StakeX charges zero deposit fees on bank wires and standard digital asset transfers.</p>
              </div>
              <div className="step-item">
                <h3>Can I connect algorithmic bots?</h3>
                <p>Yes, every verified account can generate scoped API keys for automated execution.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Waitlist */}
        <section id="waitlist" className="section section-muted">
          <div className="container cta-panel">
            <h2>Request early access to StakeX.</h2>
            <p>
              Join global traders and receive 30 days of zero-commission
              execution at launch.
            </p>
            <form className="waitlist-form" onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                required
                aria-label="Email address"
              />
              <button type="submit" className="btn btn-primary btn-lg">
                Request Access
              </button>
            </form>
            <p className="form-note" aria-live="polite">
              {formMessage}
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <img src="/logo.png" alt="StakeX" className="brand-logo brand-logo-sm" height={26} />
          <p className="footer-copy">
            &copy; 2026 StakeX Financial Technologies. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
