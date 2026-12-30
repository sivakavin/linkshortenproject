import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LinkMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" rx="8" fill="#5B5CE2" />
      <path d="M11.6 16.4l4.8-4.8M10.2 12.2l1.6-1.6a4 4 0 015.7 5.7l-1.6 1.6M17.8 15.8l-1.6 1.6a4 4 0 01-5.7-5.7l1.6-1.6" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Lightning fast",
    copy: "Create a short, memorable link in seconds—no setup or learning curve.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19V9m6 10V5m6 14v-7m6 7V3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    title: "Know what works",
    copy: "Track clicks, locations, and referrers with clean, real-time analytics.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Built to be reliable",
    copy: "Your links stay fast and available, with enterprise-grade protection.",
  },
];

export default function Home() {
  return (
    <main>
      <div className="landing-shell">
        <Suspense fallback={<header className="site-header" />}>
        <header className="site-header">
          <a className="brand" href="#" aria-label="TinyURL home">
            <LinkMark />
            <span>TinyURL</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it works</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="header-actions">
            <Show when="signed-out">
              <SignInButton>
                <button className="login-button">Log in</button>
              </SignInButton>
              <SignUpButton>
                <button className="header-cta">Get started <ArrowIcon /></button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </div>
        </header>
        </Suspense>

        <section className="hero">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            A smarter way to share links
          </div>
          <h1>Make every link<br /><span>worth sharing.</span></h1>
          <p className="hero-copy">
            Turn long, messy URLs into clean, powerful links. Track every click
            and share with confidence.
          </p>

          <div className="url-builder">
            <div className="url-input-wrap">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <input aria-label="Long URL" placeholder="Paste your long URL here..." />
            </div>
            <SignUpButton>
              <button>Shorten link <ArrowIcon /></button>
            </SignUpButton>
          </div>
          <p className="hero-note">Free to start · No credit card required</p>

          <div className="preview-card" aria-label="Link shortening preview">
            <div className="preview-top">
              <span className="preview-label">YOUR LINK IS READY</span>
              <span className="preview-status"><span /> Live</span>
            </div>
            <div className="preview-result">
              <div className="preview-link">
                <div className="tiny-icon"><LinkMark /></div>
                <div>
                  <strong>tinyurl.com/design-launch</strong>
                  <span>tinyurl.com/design-launch</span>
                </div>
              </div>
              <button type="button" aria-label="Copy link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M15 9V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7a2 2 0 002 2h3" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </button>
            </div>
            <div className="preview-stats">
              <div><strong>1,284</strong><span>Total clicks</span></div>
              <div><strong>68%</strong><span>Engagement</span></div>
              <div><strong>42</strong><span>Countries</span></div>
            </div>
          </div>
        </section>

        <section className="logos" aria-label="Trusted by teams">
          <p>Trusted by teams building what&apos;s next</p>
          <div>
            <span>Northstar</span>
            <span className="logo-lattice">Lattice</span>
            <span className="logo-capsule">Capsule</span>
            <span className="logo-vertex">Vertex</span>
            <span>Stacklane</span>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-kicker">WHY TINYURL</span>
            <h2>Small links.<br />Big possibilities.</h2>
            <p>Everything you need to share smarter, understand your audience, and grow.</p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="steps-section" id="how-it-works">
          <div>
            <span className="section-kicker">FROM LONG TO LINKED</span>
            <h2>Three steps.<br />One powerful link.</h2>
          </div>
          <div className="steps">
            {[
              ["01", "Paste", "Drop in any URL you want to share."],
              ["02", "Create", "Get a clean, branded short link."],
              ["03", "Share", "Send it anywhere and track results."],
            ].map(([number, title, copy]) => (
              <div className="step" key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="cta-section" id="pricing">
          <div>
            <span className="section-kicker">READY WHEN YOU ARE</span>
            <h2>Your next great link starts here.</h2>
            <p>Join thousands of teams sharing smarter with TinyURL.</p>
          </div>
          <SignUpButton>
            <button>Start for free <ArrowIcon /></button>
          </SignUpButton>
        </section>

        <footer>
          <a className="brand" href="#" aria-label="TinyURL home"><LinkMark /><span>TinyURL</span></a>
          <p>© 2026 TinyURL. Make every link count.</p>
          <div><a href="#features">Features</a><a href="#how-it-works">How it works</a></div>
        </footer>
      </div>
    </main>
  );
}
