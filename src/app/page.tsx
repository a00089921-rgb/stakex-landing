"use client";

import { useState, FormEvent } from "react";

type MarketTab = "Crypto" | "Equities" | "FX";

const MARKET_DATA: Record<
  MarketTab,
  { symbol: string; name: string; price: string; change: string; up: boolean }[]
> = {
  Crypto: [
    { symbol: "BTC / USD", name: "Bitcoin Spot", price: "$94,120.00", change: "+2.41%", up: true },
    { symbol: "ETH / USD", name: "Ethereum Spot", price: "$3,418.50", change: "+1.85%", up: true },
    { symbol: "SOL / USD", name: "Solana Spot", price: "$198.40", change: "-0.64%", up: false },
  ],
  Equities: [
    { symbol: "AAPL", name: "Apple Inc.", price: "$242.80", change: "+1.12%", up: true },
    { symbol: "NVDA", name: "NVIDIA Corp.", price: "$138.60", change: "+3.04%", up: true },
    { symbol: "SPX", name: "S&P 500 Index", price: "5,982.40", change: "-0.18%", up: false },
  ],
  FX: [
    { symbol: "EUR / USD", name: "Euro / US Dollar", price: "1.0842", change: "+0.22%", up: true },
    { symbol: "GBP / USD", name: "British Pound", price: "1.2715", change: "+0.15%", up: true },
    { symbol: "USD / JPY", name: "US Dollar / Yen", price: "154.30", change: "-0.31%", up: false },
  ],
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<MarketTab>("Crypto");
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
            <a href="#workflow">Onboarding</a>
            <a href="#security">Security</a>
          </nav>
          <div className="nav-actions">
            <a href="#waitlist" className="btn btn-ghost">Client Login</a>
            <a href="#waitlist" className="btn btn-primary">Request Access</a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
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

        {/* Institutional Trust Strip */}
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

        {/* Architecture / Features */}
        <section id="architecture" className="section">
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

        {/* Onboarding */}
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

        {/* Security */}
        <section id="security" className="section">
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

        {/* Waitlist */}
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
