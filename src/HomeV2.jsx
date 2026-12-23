import { useState, useEffect, useRef } from "react";

/* ──────────────────────────────────────────────
   FBS INTELLIGENCE — HOMEPAGE V2 (for approval)
   Offer-first positioning: "We deliver qualified
   leads and appointments" for investment migration
   & global mobility firms. Premium dark/gradient
   treatment. Self-contained, scoped to .v2 — does
   not touch the live homepage "/".
   ────────────────────────────────────────────── */

const PRIMARY_DEMO = "https://platform.fsummit.net/demo";

/* Illustrative, anonymized pipeline cards (no real people) */
const PIPELINE = [
  { initials: "J. M.", geo: "🇮🇹 Italy", prog: "Portugal Golden Visa", tier: "HOT", tierCls: "hot", score: 87, appt: "Booked · Tue 15:00" },
  { initials: "R. K.", geo: "🇮🇳 India", prog: "Malta MEIN", tier: "HOT", tierCls: "hot", score: 79, appt: "Booked · Wed 11:30" },
  { initials: "D. H.", geo: "🇺🇸 USA", prog: "Portugal Golden Visa", tier: "WARM", tierCls: "warm", score: 61, appt: "Booked · Thu 09:00" },
];

/* The system — from ad to a booked appointment */
const SYSTEM = [
  { n: "01", icon: "globe", t: "Targeted ads", d: "Paid video reaches your ideal clients by jurisdiction and profile." },
  { n: "02", icon: "play", t: "Warm-up funnel", d: "A landing page and short video where prospects get to know your offer." },
  { n: "03", icon: "check", t: "Qualification & booking", d: "The Global Mobility Survey scores and qualifies them before they pick a time." },
  { n: "04", icon: "chat", t: "Pre-meeting follow-up", d: "Confirmations and reminders by email and WhatsApp — so they show." },
  { n: "05", icon: "users", t: "Booked appointment", d: "They arrive warm, pre-qualified and ready to talk with your advisor." },
];

const COMPARE = {
  bad: ["Go cold before you call them", "Rarely answer the phone", "Forget they ever signed up", "Low close rate"],
  good: ["Pre-qualified before they book", "Pick a time that suits them", "Confirmed and reminded automatically", "Show up warm and ready to talk"],
};

const DELIVERABLES = [
  {
    tag: "DELIVERABLE 01",
    t: "Qualified leads",
    d: "Every lead opted in, completed the Global Mobility Survey and scored 40+ across six dimensions. Delivered with a full Advisor Brief — profile, Global Mobility Score, timeline, programme, the prospect's own words, consent record and attribution.",
  },
  {
    tag: "DELIVERABLE 02",
    t: "Booked appointments",
    d: "Verified prospects booked straight into your calendar — not a name to chase, a conversation that's already scheduled. Your advisors spend their time closing, not qualifying.",
  },
];

const WHO = [
  { badge: "Proven", tone: "proven", t: "Investment migration & global mobility", d: "Citizenship, residency and golden-visa firms. Our core market — tested with US investors for Malta and Portugal." },
  { badge: "Same model", tone: "same", t: "Company incorporation & licensing", d: "Cross-border company formation, licensing and corporate structuring for international founders." },
  { badge: "Same model", tone: "same", t: "Fintech, payments & banking", d: "Account opening, payments and banking introductions for globally mobile clients and businesses." },
  { badge: "Same model", tone: "same", t: "Tax & wealth structuring", d: "High-ticket cross-border tax, wealth and estate structuring — the same funnel, scoped to your market." },
];

/* Jurisdictions our campaigns generate demand for */
const JURISDICTIONS = [
  { f: "🇵🇹", n: "Portugal" }, { f: "🇲🇹", n: "Malta" }, { f: "🇬🇷", n: "Greece" }, { f: "🇪🇸", n: "Spain" },
  { f: "🇨🇾", n: "Cyprus" }, { f: "🇦🇪", n: "UAE" }, { f: "🇹🇷", n: "Türkiye" }, { f: "🇬🇩", n: "Grenada" },
  { f: "🇰🇳", n: "St. Kitts & Nevis" }, { f: "🇩🇲", n: "Dominica" }, { f: "🇦🇬", n: "Antigua & Barbuda" }, { f: "🇱🇨", n: "Saint Lucia" },
  { f: "🇻🇺", n: "Vanuatu" }, { f: "🇲🇪", n: "Montenegro" }, { f: "🇺🇸", n: "USA (EB-5)" }, { f: "🇬🇧", n: "UK" },
];

const FAQ = [
  { q: "What exactly do I receive?", a: "Qualified leads and booked appointments. Each lead arrives scored (Global Mobility Score 0–100) with a full Advisor Brief, consent record and attribution — and, where it fits your flow, an appointment already on your calendar." },
  { q: "How is this different from buying leads?", a: "We don't resell a shared pool. We build and run the whole system — ads, funnel, qualification and booking — for your firm. Everything it produces is exclusively yours, for your jurisdiction and your offer." },
  { q: "How long until the first results?", a: "Setup takes 4–8 weeks. Your first campaign runs — and your first qualified leads and appointments arrive — toward the end of that window. The setup fee covers the build and the first campaign." },
  { q: "What does it cost per lead?", a: "We work to an expected cost per qualified lead — an economics forecast for your specific market, not a fixed tariff. Once we scope your jurisdiction and offer, we send a per-market estimate within 48 hours." },
  { q: "Who pays for the ads?", a: "Media budget is paid directly by you to the ad platforms. We build, run and optimise the funnel; the spend and the audience it builds stay under your name." },
  { q: "Do you work outside investment migration?", a: "Yes — the same system extends to adjacent high-ticket cross-border services. Investment migration is where it's proven; other verticals run the same funnel, scoped to the market." },
];

function SysIcon({ name }) {
  const c = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  if (name === "globe") return (<svg {...c}><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.6 2.8 2.6 15.2 0 18M12 3c-2.6 2.8-2.6 15.2 0 18" /></svg>);
  if (name === "play") return (<svg {...c}><path d="M8 5l11 7-11 7z" /></svg>);
  if (name === "check") return (<svg {...c}><circle cx="12" cy="12" r="9" /><path d="M8.5 12l2.2 2.2L15.5 9.5" /></svg>);
  if (name === "chat") return (<svg {...c}><path d="M21 14a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" /></svg>);
  if (name === "users") return (<svg {...c}><circle cx="9" cy="8" r="3" /><path d="M3.5 20c0-3 2.8-5 5.5-5s5.5 2 5.5 5" /><path d="M16.5 5.6a3 3 0 0 1 0 4.8M20.5 20c0-2.4-1.4-4-3.4-4.6" /></svg>);
  return null;
}

export default function HomeV2() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", role: "", jurisdiction: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: "" }));
  };

  useEffect(() => {
    document.title = "FBS Intelligence — Qualified leads & appointments for global mobility firms";
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min((window.scrollY / h) * 100, 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address";
    if (!form.company.trim()) e.company = "Company name is required";
    if (!form.role) e.role = "Select your firm type";
    return e;
  };

  const submit = async (e) => {
    if (e) e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      document.querySelector(".v2 .field-error")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const MAILERLITE_TOKEN = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiI0IiwianRpIjoiMjkwMjI2ODdkNTJlNjk4ZjYwMzVkODk4YTI0MmFhMzgxNTlmMWQwMmRhN2ZlMDI2MGYxMTMzZGE0NWUyNDViZmQ1OTJiMjI5YjEzZjdjOTMiLCJpYXQiOjE3Nzc4MDQxNDEuMDU2ODcsIm5iZiI6MTc3NzgwNDE0MS4wNTY4NzMsImV4cCI6NDkzMzQ3Nzc0MS4wNTI3NTUsInN1YiI6IjkzMDA0MyIsInNjb3BlcyI6W119.Apd5ihW7N-KluBSDf-dovqu0O_Ia30wPUVjClBzRyOej5nne5be0poXt21OvB2PluTK4EyJO7ZBcOsitkoMG2Q6DSkjThmx0cjn-1APSFbWRAkp0VqXAljYyag-6LebecLKFjiSHNn5uAx441wje7CtSi4-qvb2UAIAYUX3El-upwv1TPges-H5dXbfvU0dOPOpStwNwg_neJOM1B7FyhZ8GOC2aVvaRkmsMJ_Q668dWd_1mhg21Bw35mXe6uzdQA90XENbpEjkn7ezw9Uv0jXDj-qHYs1EE6A08ulWRd-w2LERgr4MA_hJoz2IgjSn5cJWUfM-KtpGd9DxApaCZ_xbkx-zJRIQQXCQKC8WmDNLfDfjpsDGCMxdhcJ2j94fPX66aBNZTWq1DbEH4Z8SWGvgbwYdFEmBeUld552x8x_iGXRFLmicL6EOeng0bXmFlMwD2twukjkWsoVIQW8Vbdyza8XaNi-dtnDVLuMOqNhb2DDa0UbaHwW0DsEPPvHznrd2ut0zVtq-qr9MwiI1kAVwFcKgvJ5NXvjjXH0dgD0Z4iTn6KhHQuGoTav6vQazCsmtG0iicIvbVNcz_eXbi7G2sr_uUQZxRP_G2E-hya_NsnZmspqsTr4JRTckWgrTBYYH1QK8Zbd-cTPNx9y3vDlmsQx_N_5UG1JHIvQGBb2U";
      const nameParts = form.name.trim().split(" ");
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";
      const subRes = await fetch("https://connect.mailerlite.com/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${MAILERLITE_TOKEN}` },
        body: JSON.stringify({
          email: form.email,
          fields: { name: firstName, last_name: lastName, company: form.company, phone: form.phone || "", jurisdiction: form.jurisdiction || "", firm_type: form.role || "" },
        }),
      });
      const subData = await subRes.json();
      const subscriberId = subData?.data?.id;
      if (subscriberId) {
        const groupsRes = await fetch("https://connect.mailerlite.com/api/groups?limit=50", { headers: { Authorization: `Bearer ${MAILERLITE_TOKEN}` } });
        const groupsData = await groupsRes.json();
        const group = groupsData?.data?.find((g) => g.name === "FBS Intelligence Landing");
        if (group) {
          await fetch(`https://connect.mailerlite.com/api/subscribers/${subscriberId}/groups/${group.id}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${MAILERLITE_TOKEN}` },
          });
        }
      }
      window.location.href = "/thank-you";
    } catch (err) {
      console.error("MailerLite error:", err);
      window.location.href = "/thank-you";
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="v2">
      <style>{css}</style>

      {/* NAV */}
      <nav className="v2-nav">
        <div className="v2-wrap v2-nav-inner">
          <div className="v2-logo">
            <span className="v2-logo-dot" />
            FBS Intelligence
            <span className="v2-logo-tag">v2 preview</span>
          </div>
          <div className="v2-nav-right">
            <button className="v2-navlink" onClick={() => scrollTo("system")}>The system</button>
            <button className="v2-navlink" onClick={() => scrollTo("compare")}>Why us</button>
            <button className="v2-navlink" onClick={() => scrollTo("jurisdictions")}>Jurisdictions</button>
            <button className="v2-navlink" onClick={() => scrollTo("faq")}>FAQ</button>
            <button className="v2-navbtn" onClick={() => scrollTo("apply")}>Apply</button>
          </div>
        </div>
        <div className="v2-nav-progress" style={{ width: `${progress}%` }} />
      </nav>

      {/* HERO */}
      <section className="v2-hero">
        <div className="v2-hero-bg">
          <div className="v2-orb v2-orb-1" />
          <div className="v2-orb v2-orb-2" />
          <div className="v2-hero-grid" />
        </div>
        <div className="v2-wrap v2-hero-inner">
          <div className="v2-pill fade-up">
            <span className="v2-pill-badge">QUALIFIED LEADS &amp; APPOINTMENTS</span>
            <span className="v2-pill-text">for investment migration &amp; global mobility firms</span>
          </div>

          <h1 className="fade-up fade-up-1">
            We deliver <span className="v2-accent">qualified leads and appointments</span>
          </h1>
          <p className="v2-hero-sub fade-up fade-up-2">
            Investment migration and global mobility — pre-qualified prospects booked straight into your calendar, ready to talk.
          </p>
          <p className="v2-hero-desc fade-up fade-up-3">
            Not a lead list. We build and run the whole system that fills your pipeline — ads, funnel, qualification and booking — exclusively for your jurisdiction and your offer.
          </p>

          <div className="v2-hero-actions fade-up fade-up-4">
            <a className="v2-btn v2-btn-primary" href={PRIMARY_DEMO} target="_blank" rel="noopener noreferrer">Book a demo →</a>
            <button className="v2-btn v2-btn-ghost" onClick={() => scrollTo("apply")}>Apply for access</button>
          </div>

          <div className="v2-hero-proof fade-up fade-up-5">
            <span className="v2-proof-stars">★★★★★</span>
            <span>
              FBS has run events across <strong>16+ jurisdictions</strong> and worked with <strong>50+ firms</strong> in investment migration and cross-border structuring.
            </span>
          </div>

          {/* PIPELINE MOCKUP */}
          <div className="v2-mock-wrap fade-up fade-up-6">
            <div className="v2-mock-glow" />
            <div className="v2-mock">
              <div className="v2-mock-chrome">
                <span className="v2-dot" style={{ background: "#FF5F57" }} />
                <span className="v2-dot" style={{ background: "#FEBC2E" }} />
                <span className="v2-dot" style={{ background: "#28C840" }} />
                <div className="v2-mock-url">yourfirm.com/pipeline</div>
              </div>
              <div className="v2-mock-body">
                <div className="v2-mock-head">
                  <div>
                    <h4>This week's pipeline</h4>
                    <p><strong>3 appointments</strong> booked · <strong>7 qualified leads</strong> waiting</p>
                  </div>
                  <span className="v2-mock-live"><span className="v2-live-dot" /> Live</span>
                </div>
                <div className="v2-mock-list">
                  {PIPELINE.map((l, i) => (
                    <div key={i} className="v2-mock-row">
                      <div className="v2-mock-who">
                        <div className="v2-mock-avatar">{l.initials}</div>
                        <div>
                          <div className="v2-mock-name">{l.initials} · {l.geo}</div>
                          <div className="v2-mock-prog">{l.prog}</div>
                        </div>
                      </div>
                      <div className="v2-mock-meta">
                        <span className={`v2-tier ${l.tierCls}`}>{l.tier}</span>
                        <span className="v2-mock-score">{l.score}<span>/100</span></span>
                        <span className="v2-mock-appt">{l.appt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="v2-marquee">
        <div className="v2-marquee-track">
          {[...Array(2)].flatMap((_, k) =>
            ["Targeted ads", "Warm-up funnel", "Qualified & scored", "Booked appointments", "Pre-meeting reminders", "Shows up warm", "Exclusive to you", "Your list, your asset"].map((t, i) => (
              <span key={`${k}-${i}`} className="v2-marquee-item">{t}<span className="v2-marquee-dot">·</span></span>
            ))
          )}
        </div>
      </div>

      {/* THE SYSTEM */}
      <section className="v2-section v2-section-off" id="system">
        <div className="v2-wrap">
          <Reveal>
            <div className="v2-eyebrow"><span className="v2-eline" />The system</div>
            <h2 className="v2-h2">From an ad to a <span className="v2-grad">booked appointment</span>.</h2>
            <p className="v2-lead">One engine, built and run for your firm — every step designed to turn a cold click into a warm conversation.</p>
          </Reveal>
          <Reveal>
            <div className="v2-sys-track">
              <div className="v2-sys-cols">
                {SYSTEM.map((s, i) => (
                  <div key={i} className="v2-sys-col">
                    <span className="v2-sys-dot" style={{ animationDelay: `${i * 0.25}s` }} />
                    <div className="v2-sys-card">
                      <div className="v2-sys-cardhead">
                        <span className="v2-sys-icon"><SysIcon name={s.icon} /></span>
                        <span className="v2-sys-n">{s.n}</span>
                      </div>
                      <h3>{s.t}</h3>
                      <p>{s.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY APPOINTMENTS, NOT JUST LEADS */}
      <section className="v2-section" id="compare">
        <div className="v2-wrap">
          <Reveal>
            <div className="v2-eyebrow"><span className="v2-eline" />Why appointments</div>
            <h2 className="v2-h2">Appointments, <span className="v2-gray">not just leads.</span></h2>
            <p className="v2-lead">A list of names is where most agencies stop. We keep going — to the conversation.</p>
          </Reveal>
          <div className="v2-compare">
            <Reveal>
              <div className="v2-cmp v2-cmp-bad">
                <div className="v2-cmp-label">Raw leads</div>
                <ul>
                  {COMPARE.bad.map((x, i) => (<li key={i}><span className="v2-cmp-dash">—</span>{x}</li>))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <div className="v2-cmp v2-cmp-good">
                <div className="v2-cmp-label">Booked appointments</div>
                <ul>
                  {COMPARE.good.map((x, i) => (<li key={i}><span className="v2-cmp-check">✓</span>{x}</li>))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="v2-section v2-section-off" id="services">
        <div className="v2-wrap">
          <Reveal>
            <div className="v2-eyebrow"><span className="v2-eline" />What you get</div>
            <h2 className="v2-h2">Two deliverables. One outcome.</h2>
            <p className="v2-lead">Everything we build points at the same thing — prospects worth your advisors' time, interested in your jurisdiction.</p>
          </Reveal>
          <div className="v2-deliver-grid">
            {DELIVERABLES.map((d, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="v2-deliver-card">
                  <div className="v2-deliver-tag">{d.tag}</div>
                  <h3>{d.t}</h3>
                  <p>{d.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ECONOMICS / TIMELINE */}
      <section className="v2-section v2-section-off" id="economics">
        <div className="v2-wrap">
          <Reveal>
            <div className="v2-eyebrow"><span className="v2-eline" />Economics &amp; timeline</div>
            <h2 className="v2-h2">Priced to the outcome, scoped to your market.</h2>
          </Reveal>
          <div className="v2-econ-grid">
            <Reveal>
              <div className="v2-econ-card">
                <div className="v2-econ-k">Expected cost per qualified lead</div>
                <p>We work to a target cost per qualified lead — an economics forecast for your specific jurisdiction and offer, not a fixed tariff. Scope your market with us and we send a per-market estimate within <strong>48 hours</strong>.</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="v2-econ-card">
                <div className="v2-econ-k">4–8 weeks to first results</div>
                <p>Setup takes 4–8 weeks. Your first campaign runs — and your first qualified leads and appointments arrive — toward the end of that window. The setup fee covers the build and that first campaign.</p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="v2-econ-card">
                <div className="v2-econ-k">Exclusive to you</div>
                <p>Each partner receives leads exclusively for their jurisdiction and their offer. No shared pool, no duplicates — and the segmented list we build is yours to keep.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="v2-section v2-section-off" id="who">
        <div className="v2-wrap">
          <Reveal>
            <div className="v2-eyebrow"><span className="v2-eline" />Who it's for</div>
            <h2 className="v2-h2">Built for high-ticket, cross-border firms.</h2>
            <p className="v2-lead">Proven in investment migration — tested with US investors for Malta and Portugal. The same model extends to adjacent verticals, scoped to each market.</p>
          </Reveal>
          <div className="v2-who-grid">
            {WHO.map((w, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="v2-who-card">
                  <span className={`v2-badge ${w.tone}`}>{w.badge}</span>
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* JURISDICTIONS */}
      <section className="v2-section" id="jurisdictions">
        <div className="v2-wrap">
          <Reveal>
            <div className="v2-eyebrow"><span className="v2-eline" />Jurisdictions</div>
            <h2 className="v2-h2">Jurisdictions we generate demand for.</h2>
            <p className="v2-lead">Residency and citizenship programmes our campaigns run across — <strong>16+ and growing</strong>, matched to where your buyers actually are.</p>
          </Reveal>
          <Reveal>
            <div className="v2-jur-grid">
              {JURISDICTIONS.map((j, i) => (
                <div key={i} className="v2-jur">
                  <span className="v2-jur-flag">{j.f}</span>
                  <span className="v2-jur-name">{j.n}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="v2-section v2-section-off" id="faq">
        <div className="v2-wrap v2-wrap-narrow">
          <Reveal>
            <div className="v2-eyebrow"><span className="v2-eline" />FAQ</div>
            <h2 className="v2-h2">What firms ask before signing</h2>
          </Reveal>
          <Reveal>
            <FaqList items={FAQ} />
          </Reveal>
        </div>
      </section>

      {/* CTA / APPLY */}
      <section className="v2-cta" id="apply">
        <div className="v2-cta-bg"><div className="v2-orb v2-orb-cta" /></div>
        <div className="v2-wrap">
          <div className="v2-cta-grid">
            <div className="v2-cta-text">
              <div className="v2-cta-eyebrow"><span className="v2-eline v2-eline-dark" />Let's scope your market</div>
              <h2>Get qualified leads and appointments <span className="v2-grad">interested in your jurisdiction</span>.</h2>
              <p>Tell us your jurisdiction and offer. We'll scope the funnel, send an expected cost-per-lead estimate for your market within 48 hours, and show you the platform.</p>
              <a className="v2-btn v2-btn-primary" href={PRIMARY_DEMO} target="_blank" rel="noopener noreferrer">Book a demo →</a>
            </div>

            <form className="v2-form" onSubmit={submit} noValidate>
              <div className="v2-form-row">
                <label>
                  Full name
                  <input value={form.name} onChange={set("name")} className={errors.name ? "field-error" : ""} placeholder="Jane Advisor" />
                  {errors.name && <span className="v2-err">{errors.name}</span>}
                </label>
                <label>
                  Company
                  <input value={form.company} onChange={set("company")} className={errors.company ? "field-error" : ""} placeholder="Your firm" />
                  {errors.company && <span className="v2-err">{errors.company}</span>}
                </label>
              </div>
              <div className="v2-form-row">
                <label>
                  Work email
                  <input value={form.email} onChange={set("email")} className={errors.email ? "field-error" : ""} placeholder="you@firm.com" />
                  {errors.email && <span className="v2-err">{errors.email}</span>}
                </label>
                <label>
                  Phone
                  <input value={form.phone} onChange={set("phone")} placeholder="+1 …" />
                </label>
              </div>
              <div className="v2-form-row">
                <label>
                  Firm type
                  <select value={form.role} onChange={set("role")} className={errors.role ? "field-error" : ""}>
                    <option value="">Select…</option>
                    <option>Investment migration / global mobility</option>
                    <option>Company incorporation &amp; licensing</option>
                    <option>Fintech, payments &amp; banking</option>
                    <option>Tax &amp; wealth structuring</option>
                    <option>Other high-ticket cross-border service</option>
                  </select>
                  {errors.role && <span className="v2-err">{errors.role}</span>}
                </label>
                <label>
                  Jurisdiction
                  <input value={form.jurisdiction} onChange={set("jurisdiction")} placeholder="Portugal, UAE…" />
                </label>
              </div>
              <button type="submit" className="v2-btn v2-btn-primary v2-form-submit" disabled={submitting}>
                {submitting ? "Sending…" : "Apply for access →"}
              </button>
              <p className="v2-form-note">We reply within 48 hours with a per-market estimate. No obligation.</p>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="v2-footer">
        <div className="v2-wrap v2-footer-inner">
          <div className="v2-logo v2-logo-foot">
            <span className="v2-logo-dot" />
            FBS Intelligence
          </div>
          <div className="v2-foot-links">
            <a href="/how-it-works">How it works</a>
            <a href="/industries">Industries</a>
            <a href="/pricing">Pricing</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </div>
          <div className="v2-foot-copy">© {new Date().getFullYear()} FBS Intelligence</div>
        </div>
      </footer>
    </div>
  );
}

/* ── small helpers ── */
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`v2-reveal ${inView ? "is-in" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function FaqList({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="v2-faq">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`v2-faq-item ${isOpen ? "is-open" : ""}`}>
            <button className="v2-faq-q" onClick={() => setOpen(isOpen ? -1 : i)}>
              <span>{it.q}</span>
              <span className="v2-faq-icon">{isOpen ? "−" : "+"}</span>
            </button>
            <div className="v2-faq-a" style={{ maxHeight: isOpen ? 320 : 0 }}>
              <p>{it.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
.v2 *, .v2 *::before, .v2 *::after { margin:0; padding:0; box-sizing:border-box; }
.v2 {
  --black:#0A0A0A; --off:#F4F4F2; --white:#FFFFFF;
  --lime:#AAFF45; --lime2:#8EE032; --lime-soft:#E8F5DF; --lime-dark:#5A8A20;
  --muted:#6B6B6B; --border:#E5E5E5; --dark:#0B0B0B; --dark2:#161616;
  --text:#0A0A0A; --text2:#3A3A3A;
  --grad:linear-gradient(120deg,#B6FF57 0%,#7CDA2E 100%);
  font-family:'Inter',-apple-system,'Segoe UI',Roboto,sans-serif; color:var(--text); background:var(--white);
  -webkit-font-smoothing:antialiased; overflow-x:hidden;
}
.v2 h1,.v2 h2,.v2 h3,.v2 h4 { letter-spacing:-0.03em; }
.v2-wrap { max-width:1200px; margin:0 auto; padding:0 32px; }
.v2-wrap-narrow { max-width:820px; }

@keyframes v2fadeUp { from{opacity:0;transform:translateY(24px);} to{opacity:1;transform:translateY(0);} }
@keyframes v2pulse { 0%,100%{box-shadow:0 0 0 0 rgba(170,255,69,0.5);} 50%{box-shadow:0 0 0 9px rgba(170,255,69,0);} }
@keyframes v2marquee { from{transform:translateX(0);} to{transform:translateX(-50%);} }
@keyframes v2float { 0%,100%{transform:translate(0,0) scale(1);} 50%{transform:translate(34px,-28px) scale(1.06);} }
@keyframes v2dot { 0%,100%{box-shadow:0 0 0 5px var(--off),0 0 10px rgba(170,255,69,0.5);} 50%{box-shadow:0 0 0 5px var(--off),0 0 22px rgba(170,255,69,0.95);} }
.v2 .fade-up { animation:v2fadeUp .7s cubic-bezier(0.16,1,0.3,1) both; }
.v2 .fade-up-1{animation-delay:.05s;} .v2 .fade-up-2{animation-delay:.12s;} .v2 .fade-up-3{animation-delay:.2s;}
.v2 .fade-up-4{animation-delay:.28s;} .v2 .fade-up-5{animation-delay:.36s;} .v2 .fade-up-6{animation-delay:.44s;}
.v2-reveal { opacity:0; transform:translateY(30px); transition:opacity .8s cubic-bezier(0.16,1,0.3,1), transform .8s cubic-bezier(0.16,1,0.3,1); }
.v2-reveal.is-in { opacity:1; transform:translateY(0); }
.v2-grad { background:var(--grad); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; }

/* NAV (light glass) */
.v2-nav { position:fixed; top:0; left:0; right:0; z-index:200; background:rgba(255,255,255,0.8); backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px); border-bottom:1px solid var(--border); }
.v2-nav-inner { display:flex; align-items:center; justify-content:space-between; height:62px; }
.v2-logo { font-size:14px; font-weight:800; display:flex; align-items:center; gap:9px; letter-spacing:-0.02em; color:var(--black); }
.v2-logo-dot { width:8px; height:8px; background:var(--lime2); border-radius:50%; animation:v2pulse 2.5s ease-in-out infinite; flex:0 0 auto; }
.v2-logo-tag { font-size:9px; font-weight:800; letter-spacing:.1em; text-transform:uppercase; background:var(--grad); color:#0A0A0A; padding:2px 7px; border-radius:100px; }
.v2-nav-right { display:flex; align-items:center; gap:24px; }
.v2-navlink { font-size:12px; font-weight:500; letter-spacing:.04em; text-transform:uppercase; color:var(--muted); cursor:pointer; background:none; border:none; font-family:inherit; transition:color .15s; }
.v2-navlink:hover { color:var(--black); }
.v2-navbtn { font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:.06em; background:var(--grad); color:#0A0A0A; border:none; cursor:pointer; padding:9px 20px; border-radius:7px; font-family:inherit; transition:all .15s; }
.v2-navbtn:hover { transform:translateY(-1px); box-shadow:0 8px 22px -8px rgba(170,255,69,0.7); }
.v2-nav-progress { position:absolute; bottom:0; left:0; height:2px; background:var(--grad); transition:width .05s linear; }

/* BUTTONS */
.v2-btn { display:inline-flex; align-items:center; gap:8px; font-size:14px; font-weight:700; font-family:inherit; cursor:pointer; border:none; padding:15px 28px; border-radius:10px; transition:all .22s cubic-bezier(0.16,1,0.3,1); text-decoration:none; }
.v2-btn-primary { background:var(--grad); color:#0A0A0A; box-shadow:0 12px 34px -12px rgba(170,255,69,0.6); }
.v2-btn-primary:hover { transform:translateY(-2px); box-shadow:0 20px 46px -12px rgba(170,255,69,0.8); }
.v2-btn-ghost { background:var(--white); color:var(--black); border:1px solid var(--border); }
.v2-btn-ghost:hover { background:var(--off); border-color:#D0D0D0; }

/* HERO (light, glow) */
.v2-hero { position:relative; padding:150px 0 92px; background:var(--white); color:var(--black); overflow:hidden; border-bottom:1px solid var(--border); }
.v2-hero-bg { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
.v2-hero-grid { position:absolute; inset:0; background-image:linear-gradient(to right,rgba(0,0,0,0.035) 1px,transparent 1px),linear-gradient(to bottom,rgba(0,0,0,0.035) 1px,transparent 1px); background-size:56px 56px; -webkit-mask-image:radial-gradient(ellipse 80% 60% at 50% 16%, black 35%, transparent 78%); mask-image:radial-gradient(ellipse 80% 60% at 50% 16%, black 35%, transparent 78%); }
.v2-orb { position:absolute; border-radius:50%; filter:blur(72px); }
.v2-orb-1 { width:560px; height:560px; top:-200px; left:-120px; background:radial-gradient(circle, rgba(170,255,69,0.5), transparent 70%); animation:v2float 15s ease-in-out infinite; }
.v2-orb-2 { width:500px; height:500px; top:30px; right:-160px; background:radial-gradient(circle, rgba(140,224,50,0.32), transparent 70%); animation:v2float 19s ease-in-out infinite reverse; }
.v2-hero-inner { position:relative; z-index:2; }
.v2-pill { display:inline-flex; align-items:center; gap:10px; margin-bottom:28px; padding:6px 14px 6px 6px; background:var(--white); border:1px solid var(--border); border-radius:100px; box-shadow:0 4px 14px -8px rgba(0,0,0,0.12); }
.v2-pill-badge { background:var(--grad); color:#0A0A0A; font-size:10px; font-weight:800; padding:3px 10px; border-radius:100px; letter-spacing:.06em; }
.v2-pill-text { font-size:12px; font-weight:500; color:var(--text2); }
.v2-hero h1 { font-size:clamp(40px,5.6vw,70px); font-weight:800; line-height:1.03; color:var(--black); max-width:980px; }
.v2-accent { background:linear-gradient(120deg,#6FBF1E 0%,#4E9A12 100%); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:transparent; }
.v2-hero-sub { font-size:clamp(20px,2.4vw,27px); font-weight:700; line-height:1.3; color:var(--black); max-width:780px; margin-top:26px; letter-spacing:-0.02em; }
.v2-hero-desc { font-size:18px; line-height:1.65; color:var(--text2); max-width:660px; margin-top:18px; }
.v2-hero-actions { display:flex; gap:12px; flex-wrap:wrap; margin-top:34px; }
.v2-hero-proof { display:flex; align-items:center; gap:12px; margin-top:28px; font-size:14px; color:var(--muted); max-width:640px; line-height:1.5; }
.v2-hero-proof strong { color:var(--black); font-weight:700; }
.v2-proof-stars { color:var(--lime2); font-size:14px; letter-spacing:1px; flex:0 0 auto; }

/* HERO MOCKUP (light card + glow) */
.v2-mock-wrap { position:relative; margin-top:64px; }
.v2-mock-glow { position:absolute; left:50%; top:40px; transform:translateX(-50%); width:70%; height:70%; background:radial-gradient(ellipse at center, rgba(170,255,69,0.3), transparent 70%); filter:blur(50px); pointer-events:none; }
.v2-mock { position:relative; z-index:1; max-width:880px; margin:0 auto; border:1px solid var(--border); border-radius:16px; overflow:hidden; background:var(--white); box-shadow:0 40px 90px -45px rgba(0,0,0,0.3); }
.v2-mock-chrome { display:flex; align-items:center; gap:7px; padding:12px 16px; background:var(--off); border-bottom:1px solid var(--border); }
.v2-dot { width:11px; height:11px; border-radius:50%; }
.v2-mock-url { margin-left:12px; font-size:12px; color:var(--muted); background:var(--white); border:1px solid var(--border); padding:4px 14px; border-radius:6px; }
.v2-mock-body { padding:24px; }
.v2-mock-head { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:18px; }
.v2-mock-head h4 { font-size:17px; font-weight:800; color:var(--black); }
.v2-mock-head p { font-size:13px; color:var(--muted); margin-top:4px; }
.v2-mock-head strong { color:var(--black); }
.v2-mock-live { display:inline-flex; align-items:center; gap:7px; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.06em; color:var(--lime-dark); background:var(--lime-soft); padding:5px 11px; border-radius:100px; }
.v2-live-dot { width:7px; height:7px; border-radius:50%; background:var(--lime2); animation:v2pulse 2s ease-in-out infinite; }
.v2-mock-list { display:flex; flex-direction:column; gap:10px; }
.v2-mock-row { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:14px 16px; border:1px solid var(--border); border-radius:11px; background:var(--white); transition:border-color .2s, box-shadow .2s; }
.v2-mock-row:hover { border-color:var(--lime2); box-shadow:0 8px 22px -14px rgba(142,224,50,0.6); }
.v2-mock-who { display:flex; align-items:center; gap:12px; }
.v2-mock-avatar { width:38px; height:38px; border-radius:50%; background:var(--black); color:var(--white); display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:700; flex:0 0 auto; }
.v2-mock-name { font-size:13px; font-weight:700; color:var(--black); }
.v2-mock-prog { font-size:12px; color:var(--muted); margin-top:2px; }
.v2-mock-meta { display:flex; align-items:center; gap:14px; }
.v2-tier { font-size:10px; font-weight:800; letter-spacing:.05em; padding:4px 9px; border-radius:100px; }
.v2-tier.hot { background:#FDEAE6; color:#C23A22; }
.v2-tier.warm { background:#FCEFD8; color:#9A6A10; }
.v2-mock-score { font-size:15px; font-weight:800; color:var(--black); }
.v2-mock-score span { font-size:11px; color:var(--muted); font-weight:600; }
.v2-mock-appt { font-size:12px; font-weight:700; color:var(--lime-dark); background:var(--lime-soft); padding:5px 11px; border-radius:7px; white-space:nowrap; }

/* MARQUEE */
.v2-marquee { background:var(--lime); overflow:hidden; padding:15px 0; }
.v2-marquee-track { display:flex; white-space:nowrap; animation:v2marquee 30s linear infinite; }
.v2-marquee-item { display:inline-flex; align-items:center; font-size:14px; font-weight:700; color:#0A0A0A; padding:0 4px; }
.v2-marquee-dot { color:var(--lime-dark); margin:0 24px; }

/* EYEBROW / HEADINGS */
.v2-eyebrow { font-size:11px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--text2); margin-bottom:18px; display:inline-flex; align-items:center; gap:10px; }
.v2-eyebrow-lime { color:var(--lime); }
.v2-eline { width:24px; height:1px; background:currentColor; opacity:.5; display:inline-block; }
.v2-eline-dark { background:#fff; opacity:.35; }
.v2-h2 { font-size:clamp(28px,3.6vw,46px); font-weight:800; line-height:1.08; max-width:880px; color:var(--black); }
.v2-h2-light { color:var(--white); }
.v2-gray { color:#B4B4B4; }
.v2-lead { font-size:18px; line-height:1.6; color:var(--text2); max-width:660px; margin-top:18px; }
.v2-lead strong { color:var(--black); font-weight:700; }

/* SECTIONS */
.v2-section { padding:96px 0; }
.v2-section-off { background:var(--off); }
.v2-section-dark { position:relative; background:#060606; overflow:hidden; }
.v2-section-dark::before { content:''; position:absolute; top:-30%; left:-8%; width:46%; height:160%; background:radial-gradient(circle, rgba(170,255,69,0.12), transparent 68%); filter:blur(30px); pointer-events:none; }
.v2-section-dark > .v2-wrap { position:relative; z-index:1; }

/* card base */
.v2-card { background:linear-gradient(180deg,#FFFFFF,#FBFBF9); border:1px solid var(--border); border-radius:16px; transition:transform .28s cubic-bezier(0.16,1,0.3,1), box-shadow .28s, border-color .28s; }
.v2-card:hover { transform:translateY(-5px); border-color:var(--lime2); box-shadow:0 26px 54px -26px rgba(142,224,50,0.45); }

/* THE SYSTEM */
.v2-sys-track { position:relative; margin-top:56px; }
.v2-sys-track::before { content:''; position:absolute; top:7px; left:10%; right:10%; height:2px; background:linear-gradient(90deg, transparent, rgba(142,224,50,0.65) 20%, rgba(142,224,50,0.65) 80%, transparent); border-radius:2px; }
.v2-sys-cols { display:grid; grid-template-columns:repeat(5,1fr); gap:16px; }
.v2-sys-col { display:flex; flex-direction:column; }
.v2-sys-dot { width:14px; height:14px; border-radius:50%; background:var(--grad); margin:0 auto 30px; position:relative; z-index:2; box-shadow:0 0 0 5px var(--off),0 0 14px rgba(170,255,69,0.7); animation:v2dot 2.6s ease-in-out infinite; }
.v2-sys-card { background:linear-gradient(180deg,#FFFFFF,#FBFBF9); border:1px solid var(--border); border-radius:14px; padding:22px; height:100%; transition:transform .26s, box-shadow .26s, border-color .26s; }
.v2-sys-card:hover { transform:translateY(-5px); box-shadow:0 24px 50px -26px rgba(142,224,50,0.5); border-color:var(--lime2); }
.v2-sys-cardhead { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; }
.v2-sys-icon { width:40px; height:40px; border-radius:11px; background:linear-gradient(135deg, var(--lime-soft), #DBF3CB); color:var(--lime-dark); display:flex; align-items:center; justify-content:center; }
.v2-sys-n { font-size:15px; font-weight:800; color:#CDCDCD; }
.v2-sys-card h3 { font-size:17px; font-weight:800; margin-bottom:8px; line-height:1.2; color:var(--black); }
.v2-sys-card p { font-size:13.5px; line-height:1.55; color:var(--text2); }

/* COMPARE */
.v2-compare { display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-top:52px; }
.v2-cmp { border-radius:18px; padding:34px; height:100%; }
.v2-cmp-bad { background:var(--off); border:1px solid var(--border); }
.v2-cmp-good { background:linear-gradient(160deg,#F1FBE8,#E6F7D6); border:1px solid rgba(142,224,50,0.45); position:relative; overflow:hidden; box-shadow:0 30px 70px -40px rgba(142,224,50,0.5); }
.v2-cmp-good::after { content:''; position:absolute; top:-45%; right:-25%; width:70%; height:150%; background:radial-gradient(circle, rgba(170,255,69,0.3), transparent 70%); pointer-events:none; }
.v2-cmp-label { font-size:12px; font-weight:800; letter-spacing:.1em; text-transform:uppercase; margin-bottom:22px; position:relative; z-index:1; }
.v2-cmp-bad .v2-cmp-label { color:var(--muted); }
.v2-cmp-good .v2-cmp-label { color:var(--lime-dark); }
.v2-cmp ul { list-style:none; display:flex; flex-direction:column; gap:16px; }
.v2-cmp li { display:flex; align-items:flex-start; gap:13px; font-size:18px; font-weight:600; position:relative; z-index:1; }
.v2-cmp-bad li { color:var(--muted); }
.v2-cmp-good li { color:var(--text); }
.v2-cmp-good li:last-child { color:var(--lime-dark); font-weight:800; }
.v2-cmp-dash { color:#C4C4C4; flex:0 0 auto; }
.v2-cmp-check { color:var(--lime-dark); font-weight:800; flex:0 0 auto; }

/* DELIVERABLES */
.v2-deliver-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:20px; margin-top:52px; }
.v2-deliver-card { position:relative; background:linear-gradient(180deg,#FFFFFF,#FBFBF9); border:1px solid var(--border); border-radius:16px; padding:34px; height:100%; overflow:hidden; transition:transform .28s, box-shadow .28s, border-color .28s; }
.v2-deliver-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:var(--grad); opacity:0; transition:opacity .28s; }
.v2-deliver-card:hover { transform:translateY(-5px); border-color:var(--lime2); box-shadow:0 26px 54px -26px rgba(142,224,50,0.45); }
.v2-deliver-card:hover::before { opacity:1; }
.v2-deliver-tag { font-size:10px; font-weight:800; letter-spacing:.1em; color:var(--lime-dark); margin-bottom:16px; }
.v2-deliver-card h3 { font-size:23px; font-weight:800; margin-bottom:12px; color:var(--black); }
.v2-deliver-card p { font-size:15px; line-height:1.65; color:var(--text2); }

/* ECONOMICS */
.v2-econ-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; margin-top:52px; }
.v2-econ-card { position:relative; background:linear-gradient(180deg,#FFFFFF,#FBFBF9); border:1px solid var(--border); border-radius:16px; padding:32px; height:100%; overflow:hidden; transition:border-color .26s, transform .26s, box-shadow .26s; }
.v2-econ-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:var(--grad); opacity:0; transition:opacity .28s; }
.v2-econ-card:hover { border-color:var(--lime2); transform:translateY(-4px); box-shadow:0 24px 50px -28px rgba(142,224,50,0.45); }
.v2-econ-card:hover::before { opacity:1; }
.v2-econ-k { font-size:18px; font-weight:800; margin-bottom:14px; color:var(--lime-dark); }
.v2-econ-card p { font-size:15px; line-height:1.65; color:var(--text2); }
.v2-econ-card strong { color:var(--black); font-weight:700; }

/* WHO */
.v2-who-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:20px; margin-top:52px; }
.v2-who-card { background:linear-gradient(180deg,#FFFFFF,#FBFBF9); border:1px solid var(--border); border-radius:16px; padding:30px; transition:transform .26s, box-shadow .26s, border-color .26s; }
.v2-who-card:hover { transform:translateY(-4px); border-color:var(--lime2); box-shadow:0 22px 48px -26px rgba(142,224,50,0.4); }
.v2-badge { display:inline-block; font-size:10px; font-weight:800; letter-spacing:.05em; padding:5px 11px; border-radius:100px; margin-bottom:16px; }
.v2-badge.proven { background:var(--grad); color:#0A0A0A; }
.v2-badge.same { background:var(--off); color:var(--muted); border:1px solid var(--border); }
.v2-who-card h3 { font-size:20px; font-weight:800; margin-bottom:10px; color:var(--black); }
.v2-who-card p { font-size:15px; line-height:1.6; color:var(--text2); }

/* JURISDICTIONS */
.v2-jur-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-top:52px; }
.v2-jur { display:flex; align-items:center; gap:12px; padding:16px 18px; border:1px solid var(--border); border-radius:12px; background:var(--white); transition:border-color .2s, transform .2s, box-shadow .2s; }
.v2-jur:hover { border-color:var(--lime2); transform:translateY(-2px); box-shadow:0 14px 30px -20px rgba(142,224,50,0.5); }
.v2-jur-flag { font-size:22px; line-height:1; flex:0 0 auto; }
.v2-jur-name { font-size:14px; font-weight:700; color:var(--text); }

/* FAQ */
.v2-faq { margin-top:40px; border-top:1px solid var(--border); }
.v2-faq-item { border-bottom:1px solid var(--border); }
.v2-faq-q { width:100%; display:flex; align-items:center; justify-content:space-between; gap:16px; background:none; border:none; cursor:pointer; font-family:inherit; text-align:left; padding:24px 0; font-size:18px; font-weight:700; color:var(--black); transition:color .15s; }
.v2-faq-q:hover { color:var(--lime-dark); }
.v2-faq-icon { font-size:24px; font-weight:400; color:var(--lime-dark); flex:0 0 auto; }
.v2-faq-a { overflow:hidden; transition:max-height .3s cubic-bezier(0.16,1,0.3,1); }
.v2-faq-a p { font-size:16px; line-height:1.7; color:var(--text2); padding-bottom:24px; max-width:680px; }

/* CTA (light + glow) */
.v2-cta { position:relative; padding:100px 0; background:var(--off); color:var(--black); overflow:hidden; border-top:1px solid var(--border); }
.v2-cta-bg { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
.v2-orb-cta { width:620px; height:620px; top:-40%; left:-10%; background:radial-gradient(circle, rgba(170,255,69,0.35), transparent 70%); animation:v2float 17s ease-in-out infinite; }
.v2-cta > .v2-wrap { position:relative; z-index:1; }
.v2-cta-grid { display:grid; grid-template-columns:1fr 1.1fr; gap:56px; align-items:center; }
.v2-cta-eyebrow { font-size:11px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--text2); margin-bottom:18px; display:inline-flex; align-items:center; gap:10px; }
.v2-cta-text h2 { font-size:clamp(28px,3.4vw,42px); font-weight:800; line-height:1.12; margin-bottom:18px; color:var(--black); }
.v2-cta-text p { font-size:17px; line-height:1.65; color:var(--text2); margin-bottom:28px; max-width:460px; }
.v2-form { background:#fff; border:1px solid var(--border); border-radius:18px; padding:30px; box-shadow:0 30px 70px -40px rgba(0,0,0,0.25); }
.v2-form-row { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px; }
.v2-form label { display:flex; flex-direction:column; min-width:0; font-size:12px; font-weight:700; color:var(--text2); gap:7px; }
.v2-form input, .v2-form select { -webkit-appearance:none; -moz-appearance:none; appearance:none; width:100%; min-width:0; height:46px; font-family:inherit; font-size:14px; font-weight:500; color:var(--text); padding:0 13px; border:1px solid var(--border); border-radius:9px; background:var(--white); transition:border-color .15s, box-shadow .15s; }
.v2-form select { padding-right:38px; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%236B6B6B' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 14px center; cursor:pointer; }
.v2-form input::placeholder { color:#B4B4B4; }
.v2-form input:focus, .v2-form select:focus { outline:none; border-color:var(--lime2); box-shadow:0 0 0 3px rgba(170,255,69,0.25); }
.v2-form input.field-error, .v2-form select.field-error { border-color:#D94F3A; }
.v2-err { font-size:11px; font-weight:600; color:#D94F3A; }
.v2-form-submit { width:100%; height:auto; justify-content:center; margin-top:6px; }
.v2-form-submit:disabled { opacity:.6; cursor:default; }
.v2-form-note { font-size:12px; color:var(--muted); text-align:center; margin-top:12px; }

/* FOOTER */
.v2-footer { background:var(--white); color:var(--black); padding:40px 0; border-top:1px solid var(--border); }
.v2-footer-inner { display:flex; align-items:center; justify-content:space-between; gap:24px; flex-wrap:wrap; }
.v2-logo-foot { color:var(--black); }
.v2-foot-links { display:flex; gap:22px; flex-wrap:wrap; }
.v2-foot-links a { color:var(--muted); font-size:13px; text-decoration:none; transition:color .15s; }
.v2-foot-links a:hover { color:var(--lime-dark); }
.v2-foot-copy { font-size:12px; color:var(--muted); }

/* RESPONSIVE */
@media (max-width:980px) {
  .v2-deliver-grid, .v2-econ-grid { grid-template-columns:1fr; }
  .v2-sys-cols { grid-template-columns:1fr 1fr; }
  .v2-sys-track::before { display:none; }
  .v2-sys-dot { display:none; }
  .v2-jur-grid { grid-template-columns:repeat(3,1fr); }
  .v2-cta-grid { grid-template-columns:1fr; gap:36px; }
}
@media (max-width:760px) {
  .v2-who-grid, .v2-compare, .v2-sys-cols { grid-template-columns:1fr; }
  .v2-jur-grid { grid-template-columns:repeat(2,1fr); }
  .v2-nav-right { gap:14px; }
  .v2-navlink { display:none; }
  .v2-wrap { padding:0 20px; }
  .v2-hero { padding:120px 0 60px; }
  .v2-mock-meta { gap:8px; }
  .v2-mock-appt { display:none; }
  .v2-form-row { grid-template-columns:1fr; }
  .v2-logo-tag { display:none; }
  .v2-cmp li { font-size:16px; }
}
`;
