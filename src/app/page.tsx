"use client";

import { useState, FormEvent } from "react";
import StakeXAgent from "@/components/StakeXAgent";

export default function Home() {
  const [email, setEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setFormMessage(
      `Confirmed. ${trimmed} has been added to the StakeX investor waitlist.`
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
            <a href="#strategy">Strategy</a>
            <a href="#plans">Plans</a>
            <a href="#referrals">Referrals</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-actions">
            <a href="#waitlist" className="btn btn-ghost">Investor Login</a>
            <a href="#waitlist" className="btn btn-primary">Start Investing</a>
          </div>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            )}
          </button>
        </div>
      </header>

      {menuOpen && (
        <>
          <div
            className="drawer-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="side-drawer" aria-label="Mobile Navigation">
            <div className="drawer-header">
              <img src="/logo.png" alt="StakeX" className="brand-logo brand-logo-sm" height={28} />
              <button
                type="button"
                className="menu-toggle"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <nav className="drawer-links">
              <a href="#strategy" onClick={() => setMenuOpen(false)}>Strategy</a>
              <a href="#plans" onClick={() => setMenuOpen(false)}>Plans</a>
              <a href="#referrals" onClick={() => setMenuOpen(false)}>Referrals</a>
              <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
              <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            </nav>
            <div className="drawer-actions">
              <a href="#waitlist" className="btn btn-outline btn-lg" onClick={() => setMenuOpen(false)}>Investor Login</a>
              <a href="#waitlist" className="btn btn-primary btn-lg" onClick={() => setMenuOpen(false)}>Start Investing</a>
            </div>
          </aside>
        </>
      )}

      <main>
        {/* 1. Hero */}
        <section className="hero" id="hero">
          <div className="container hero-centered">
            <div className="hero-pill">Zurich · London · Global</div>
            <h1>
              Invest from $10.
              <br />
              <span className="text-muted-heading">Target 4x in 2 years.</span>
            </h1>
            <p className="hero-subtitle">
              Managed algorithmic trading built to compound your capital steadily—with
              transparent reporting and multi-tier referral rewards.
            </p>
            <div className="hero-cta">
              <a href="#waitlist" className="btn btn-primary btn-lg">
                Start with $10
              </a>
              <a href="#strategy" className="btn btn-outline btn-lg">
                How We Trade
              </a>
            </div>
            <div className="hero-mini-bar">
              <div>
                <strong>$10</strong>
                <span>Min. Deposit</span>
              </div>
              <div className="mini-sep" />
              <div>
                <strong>4x</strong>
                <span>24-Mo Target</span>
              </div>
              <div className="mini-sep" />
              <div>
                <strong>10%</strong>
                <span>Referral Bonus</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Institutional Trust Strip */}
        <section className="trust-strip">
          <div className="container trust-inner">
            <span>$10 Minimum Entry</span>
            <span className="trust-dot">•</span>
            <span>4x 24-Month Target</span>
            <span className="trust-dot">•</span>
            <span>Multi-Tier Referral Rewards</span>
            <span className="trust-dot">•</span>
            <span>Segregated Client Accounts</span>
          </div>
        </section>

        {/* 3. Managed Trading Strategy */}
        <section id="strategy" className="section">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">Managed Capital</span>
              <h2>We trade the markets. You earn the upside.</h2>
              <p>
                Our quantitative desk executes high-probability trades across
                global FX, digital assets, and index futures.
              </p>
            </div>
            <div className="bento-grid">
              <article className="bento-card">
                <h3>Algorithmic Precision</h3>
                <p>Automated execution removes emotional bias and captures micro-trends 24/7.</p>
              </article>
              <article className="bento-card">
                <h3>Compounding Engine</h3>
                <p>Profits are systematically reinvested to target 4x capital growth over 24 months.</p>
              </article>
              <article className="bento-card">
                <h3>Risk-Managed Exposure</h3>
                <p>Strict drawdown limits and diversified asset allocation protect principal.</p>
              </article>
              <article className="bento-card">
                <h3>Transparent Reporting</h3>
                <p>Track daily performance, active positions, and projected milestones in real time.</p>
              </article>
            </div>
          </div>
        </section>

        {/* 4. Investment Highlights */}
        <section id="architecture" className="section section-muted">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">Why StakeX</span>
              <h2>Built for everyday investors and global capital.</h2>
              <p>
                Institutional trading infrastructure, simplified into a calm,
                accessible investment account.
              </p>
            </div>
            <div className="bento-grid">
              <article className="bento-card">
                <div className="icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>
                </div>
                <h3>$10 Minimum Deposit</h3>
                <p>Start small and scale your position at your own pace with zero entry barriers.</p>
              </article>
              <article className="bento-card">
                <div className="icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                </div>
                <h3>4x 2-Year Horizon</h3>
                <p>Structured compounding cycles designed to quadruple capital over 24 months.</p>
              </article>
              <article className="bento-card">
                <div className="icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <h3>Referral Rewards</h3>
                <p>Invite friends and earn recurring partner bonuses on every active portfolio.</p>
              </article>
              <article className="bento-card">
                <div className="icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <h3>Swiss-Grade Custody</h3>
                <p>256-bit encryption, 2FA, and segregated client accounts for peace of mind.</p>
              </article>
            </div>
          </div>
        </section>

        {/* 5. Performance Metrics */}
        <section id="execution" className="section">
          <div className="container split-band">
            <div>
              <span className="section-kicker">Track Record</span>
              <h2>Consistent compounding backed by quantitative discipline.</h2>
              <p className="band-copy">
                Whether you allocate $10 or $50,000, every dollar is managed
                under the same institutional execution engine.
              </p>
            </div>
            <div className="stat-trio">
              <div className="stat-box">
                <span className="stat-num">$10</span>
                <span className="stat-desc">Minimum Start</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">4x</span>
                <span className="stat-desc">24-Month Target</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">10%</span>
                <span className="stat-desc">Referral Bonus</span>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Investment Tiers */}
        <section id="plans" className="section section-muted">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">Investment Tiers</span>
              <h2>Accessible entry, institutional upside.</h2>
              <p>Choose a starting allocation that fits your goals.</p>
            </div>
            <div className="steps-row">
              <div className="step-item">
                <span className="step-idx">Starter</span>
                <h3>$10 – $999</h3>
                <p>Full access to our managed trading pool with 4x 24-month growth target.</p>
              </div>
              <div className="step-item">
                <span className="step-idx">Growth</span>
                <h3>$1,000 – $24,999</h3>
                <p>Priority profit distribution, detailed analytics, and boosted referral tiers.</p>
              </div>
              <div className="step-item">
                <span className="step-idx">Private</span>
                <h3>$25,000+</h3>
                <p>Dedicated Zurich account manager, custom reporting, and OTC settlement.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Referral Program */}
        <section id="referrals" className="section">
          <div className="container split-band">
            <div>
              <span className="section-kicker">Partner &amp; Referral Program</span>
              <h2>Earn alongside your network.</h2>
              <p className="band-copy">
                Share your personal invite link. Receive up to 10% referral
                rewards on qualified deposits and ongoing profit-share bonuses.
              </p>
            </div>
            <div className="security-tags">
              <span>Instant Tracking</span>
              <span>10% Direct Bonus</span>
              <span>Weekly Payouts</span>
            </div>
          </div>
        </section>

        {/* 8. Onboarding Workflow */}
        <section id="workflow" className="section section-muted">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">How It Works</span>
              <h2>Three steps to hands-free compounding.</h2>
            </div>
            <div className="steps-row">
              <div className="step-item">
                <span className="step-idx">01</span>
                <h3>Create Account</h3>
                <p>Register in under two minutes with streamlined global verification.</p>
              </div>
              <div className="step-item">
                <span className="step-idx">02</span>
                <h3>Deposit from $10</h3>
                <p>Fund your account via card, bank wire, or supported digital rails.</p>
              </div>
              <div className="step-item">
                <span className="step-idx">03</span>
                <h3>Watch It Compound</h3>
                <p>Our trading desk manages positions while you track your 2-year 4x path.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Foreign Testimonials */}
        <section id="testimonials" className="section">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">Global Investors</span>
              <h2>Trusted by clients across Europe &amp; North America.</h2>
            </div>
            <div className="steps-row">
              <div className="step-item">
                <p>
                  &ldquo;I started with $250 just to test the platform. The
                  reporting is clean, transparent, and completely hands-off.&rdquo;
                </p>
                <span className="step-idx" style={{ marginTop: 14, marginBottom: 0 }}>
                  — Lukas Weber, Zurich
                </span>
              </div>
              <div className="step-item">
                <p>
                  &ldquo;StakeX feels like a Swiss private bank, not a noisy
                  crypto app. The referral program has been a great bonus.&rdquo;
                </p>
                <span className="step-idx" style={{ marginTop: 14, marginBottom: 0 }}>
                  — Claire Beaumont, London
                </span>
              </div>
              <div className="step-item">
                <p>
                  &ldquo;Simple, sober, and reliable. Knowing I could begin
                  with $10 made it easy to onboard my entire team.&rdquo;
                </p>
                <span className="step-idx" style={{ marginTop: 14, marginBottom: 0 }}>
                  — Marcus Lindqvist, Stockholm
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Custody & Security */}
        <section id="security" className="section section-muted">
          <div className="container security-panel">
            <div>
              <span className="section-kicker">Custody &amp; Compliance</span>
              <h2>Institutional-grade protection for every account.</h2>
              <p>
                Client funds are held in segregated accounts with 256-bit TLS
                encryption, continuous auditing, and strict withdrawal controls.
              </p>
            </div>
            <div className="security-tags">
              <span>256-bit Encryption</span>
              <span>Segregated Custody</span>
              <span>24/7 Risk Monitoring</span>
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
                <h3>What is the minimum investment?</h3>
                <p>You can start investing on StakeX with as little as $10.</p>
              </div>
              <div className="step-item">
                <h3>How does the 4x 2-year target work?</h3>
                <p>Our algorithmic trading desk compounds profits over a 24-month cycle targeting 4x total return.</p>
              </div>
              <div className="step-item">
                <h3>How does the referral program pay out?</h3>
                <p>You earn up to 10% in referral rewards on qualified deposits made through your invite link.</p>
              </div>
              <div className="step-item">
                <h3>Do I need trading experience?</h3>
                <p>No. Our quantitative team and automated systems handle all market execution for you.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Waitlist */}
        <section id="waitlist" className="section section-muted">
          <div className="container cta-panel">
            <h2>Start your StakeX portfolio today.</h2>
            <p>
              Join early investors worldwide. Minimum entry $10, with full
              access to our referral program.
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
                Get Early Access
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
            StakeX Financial AG · Bahnhofstrasse 42, 8001 Zürich, Switzerland · &copy; 2026
          </p>
        </div>
      </footer>

      <StakeXAgent />
    </div>
  );
}
