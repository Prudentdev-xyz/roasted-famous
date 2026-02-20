import { useState, useEffect, useRef } from "react";
import { Twitter, Send } from "lucide-react";

/* ── Global styles + animations injected via <style> tag ── */
const Inject = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: #ffffff; font-family: 'Archivo', sans-serif; overflow-x: hidden; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(32px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes floatY {
      0%, 100% { transform: translateY(0px); }
      50%      { transform: translateY(-14px); }
    }
    @keyframes flicker {
      0%, 100% { opacity: 1; }
      45% { opacity: 0.65; }
      50% { opacity: 1; }
      80% { opacity: 0.78; }
    }
    @keyframes marquee {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    @keyframes bounceLine {
      0%, 100% { transform: translateY(0); opacity: 1; }
      50%      { transform: translateY(8px); opacity: 0.2; }
    }

    .rf-float   { animation: floatY 5s ease-in-out infinite; }
    .rf-flicker { animation: flicker 5s ease-in-out infinite; }
    .rf-marquee { animation: marquee 28s linear infinite; }
    .rf-bounce  { animation: bounceLine 1.8s ease-in-out infinite; }

    .rf-fadeup-0 { animation: fadeUp 0.7s 0.0s ease both; }
    .rf-fadeup-1 { animation: fadeUp 0.7s 0.15s ease both; }
    .rf-fadeup-2 { animation: fadeUp 0.7s 0.28s ease both; }
    .rf-fadeup-3 { animation: fadeUp 0.7s 0.40s ease both; }
    .rf-fadeup-4 { animation: fadeUp 0.7s 0.52s ease both; }

    .rf-card-sweep { position: relative; overflow: hidden; }
    .rf-card-sweep::before {
      content: '';
      position: absolute; top: 0; left: 0; right: 0; height: 3px;
      background: linear-gradient(90deg, #3d1a06, #c4521a);
      transform: scaleX(0); transform-origin: left;
      transition: transform 0.4s ease;
    }
    .rf-card-sweep:hover::before { transform: scaleX(1); }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: #fdf8f4; }
    ::-webkit-scrollbar-thumb { background: #7a3a10; border-radius: 2px; }

    @media (max-width: 767px) {
      .rf-hide-mobile { display: none !important; }
      .rf-show-mobile { display: flex !important; }
      .rf-grid-2 { grid-template-columns: 1fr !important; }
      .rf-hero-h1 { font-size: clamp(3.5rem, 18vw, 6rem) !important; }
    }
    @media (min-width: 768px) {
      .rf-hide-desktop { display: none !important; }
    }
  `}</style>
);

/* ── Fonts ── */
const F = {
  display: "'Archivo Black', sans-serif",
  body: "'Archivo', sans-serif",
  mono: "'Space Mono', monospace",
};

/* ── Colors ── */
const C = {
  white: "#ffffff",
  cream: "#fdf8f4",
  paleBrown: "#f0e4d8",
  border: "#e8ddd5",
  mutedBrown: "#9a7a5a",
  brown: "#7a3a10",
  darkBrown: "#3d1a06",
  lightBrown: "#c4521a",
  black: "#111111",
  grey: "#555555",
  green: "#1a6e35",
};

/* ── useInView for scroll reveal ── */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ── Constants ── */
const CA = "84vpX9qjmbvnrTw1HTcmjowBoziKw7nFtByRSTnGpump";
const LINKS = {
  buy: "https://pump.fun/coin/84vpX9qjmbvnrTw1HTcmjowBoziKw7nFtByRSTnGpump",
  chart:
    "https://dexscreener.com/solana/5huT4385SmLdpa1dLHTDdW7NhiQSaGdT4pkSMjkouKwk",
  twitter: "https://x.com/RoastedFamous",
  telegram: "https://t.me/RoastedFamous",
};

/* ── Reusable Buttons ── */
function BtnBrown({ href, children, style = {} }) {
  const [h, setH] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: F.mono,
        fontSize: "0.74rem",
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "1.5px",
        textDecoration: "none",
        cursor: "pointer",
        color: C.white,
        background: h ? C.darkBrown : C.brown,
        border: `2px solid ${h ? C.darkBrown : C.brown}`,
        borderRadius: 3,
        padding: "12px 28px",
        transition: "all 0.2s ease",
        transform: h ? "translateY(-2px)" : "translateY(0)",
        boxShadow: h ? "0 8px 24px rgba(61,26,6,0.3)" : "none",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </a>
  );
}

function BtnOutline({ href, children, dark = false, style = {} }) {
  const [h, setH] = useState(false);
  const fg = dark ? C.paleBrown : C.brown;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: F.mono,
        fontSize: "0.74rem",
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "1.5px",
        textDecoration: "none",
        cursor: "pointer",
        color: h ? (dark ? C.darkBrown : C.white) : fg,
        background: h ? fg : "transparent",
        border: `2px solid ${fg}`,
        borderRadius: 3,
        padding: "12px 28px",
        transition: "all 0.2s ease",
        transform: h ? "translateY(-2px)" : "translateY(0)",
        boxShadow: h ? "0 8px 24px rgba(61,26,6,0.2)" : "none",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </a>
  );
}

/* ── NavLink ── */
function NavLink({ label, onClick }) {
  const [h, setH] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontFamily: F.body,
        fontSize: "0.82rem",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        color: h ? C.brown : C.black,
        transition: "color 0.2s",
        position: "relative",
        paddingBottom: 4,
      }}
    >
      {label}
      <span
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: C.brown,
          display: "block",
          transform: h ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left",
          transition: "transform 0.2s ease",
        }}
      />
    </button>
  );
}

/* ── NavBuyBtn ── */
function NavBuyBtn({ href, fullWidth = false }) {
  const [h, setH] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: fullWidth ? "100%" : "auto",
        fontFamily: F.mono,
        fontSize: "0.72rem",
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "1.5px",
        textDecoration: "none",
        cursor: "pointer",
        color: C.white,
        background: h ? C.darkBrown : C.brown,
        border: `2px solid ${h ? C.darkBrown : C.brown}`,
        borderRadius: 3,
        padding: "11px 24px",
        transition: "all 0.2s ease",
        transform: h ? "translateY(-1px)" : "none",
        boxShadow: h ? "0 6px 20px rgba(61,26,6,0.3)" : "none",
        whiteSpace: "nowrap",
      }}
    >
      Buy Now
    </a>
  );
}

/* ── Ticker ── */
function Ticker() {
  const items = [
    "ROASTED FAMOUS",
    "SOLANA",
    "FAIR LAUNCH",
    "ZERO TAX",
    "BURNED LP",
    "COMMUNITY OWNED",
    "PUMP.FUN",
    "NO TEAM ALLOCATION",
  ];
  const all = [...items, ...items];
  return (
    <div
      style={{ background: C.darkBrown, overflow: "hidden", padding: "11px 0" }}
    >
      <div
        className="rf-marquee"
        style={{ display: "flex", width: "max-content" }}
      >
        {all.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: F.mono,
              color: C.paleBrown,
              fontSize: "0.62rem",
              letterSpacing: "2px",
              padding: "0 28px",
              whiteSpace: "nowrap",
            }}
          >
            {item}
            <span style={{ color: C.lightBrown, margin: "0 6px" }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Navbar ── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const links = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Mission", id: "mission" },
    { label: "Token", id: "token" },
    { label: "Community", id: "community" },
  ];

  const NAV_H = 72;

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: C.white,
          borderBottom: scrolled
            ? `1px solid ${C.paleBrown}`
            : "1px solid transparent",
          boxShadow: scrolled ? "0 2px 20px rgba(61,26,6,0.08)" : "none",
          height: NAV_H,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 48px",
          transition: "box-shadow 0.3s, border-color 0.3s",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => go("home")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <img
            src="/logo.png"
            alt="Roasted Famous"
            style={{ height: 40, width: 40, objectFit: "contain" }}
          />
          <span
            style={{
              fontFamily: F.display,
              fontSize: "1.05rem",
              color: C.black,
              whiteSpace: "nowrap",
            }}
          >
            Roasted <span style={{ color: C.brown }}>Famous</span>
          </span>
        </button>

        {/* Desktop links */}
        {!isMobile && (
          <ul
            style={{
              display: "flex",
              gap: 36,
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {links.map((l) => (
              <li key={l.id}>
                <NavLink label={l.label} onClick={() => go(l.id)} />
              </li>
            ))}
          </ul>
        )}

        {/* Desktop Buy Now */}
        {!isMobile && <NavBuyBtn href={LINKS.buy} />}

        {/* Mobile hamburger */}
        {isMobile && (
          <button
            onClick={() => setOpen(!open)}
            style={{
              background: "none",
              border: `1px solid ${C.paleBrown}`,
              borderRadius: 4,
              cursor: "pointer",
              padding: "9px 11px",
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  background: C.darkBrown,
                  borderRadius: 2,
                  transition: "all 0.25s",
                  transform: open
                    ? i === 0
                      ? "rotate(45deg) translate(5px,5px)"
                      : i === 2
                        ? "rotate(-45deg) translate(5px,-5px)"
                        : "scaleX(0)"
                    : "none",
                  opacity: open && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        )}
      </nav>

      {/* Mobile drawer */}
      {isMobile && (
        <div
          style={{
            position: "fixed",
            top: NAV_H,
            left: 0,
            right: 0,
            zIndex: 999,
            background: C.white,
            borderBottom: open ? `1px solid ${C.paleBrown}` : "none",
            maxHeight: open ? 460 : 0,
            overflow: "hidden",
            transition: "max-height 0.3s ease",
            padding: open ? "20px 32px 28px" : "0 32px",
            boxShadow: open ? "0 8px 24px rgba(0,0,0,0.08)" : "none",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              style={{
                background: "none",
                border: "none",
                borderBottom: `1px solid ${C.paleBrown}`,
                cursor: "pointer",
                color: C.black,
                textAlign: "left",
                fontFamily: F.body,
                fontWeight: 600,
                fontSize: "0.95rem",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                padding: "13px 0",
              }}
            >
              {l.label}
            </button>
          ))}
          <div style={{ marginTop: 16 }}>
            <NavBuyBtn href={LINKS.buy} fullWidth />
          </div>
        </div>
      )}
    </>
  );
}

/* ── Hero ── */
function CopyCABox() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div
      style={{
        background: C.cream,
        border: `1px solid ${C.paleBrown}`,
        borderRadius: 6,
        padding: "16px 22px",
        display: "inline-flex",
        flexDirection: "column",
        gap: 10,
        textAlign: "left",
        maxWidth: 520,
        width: "100%",
      }}
    >
      <span
        style={{
          fontFamily: F.mono,
          fontSize: "0.58rem",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: C.brown,
        }}
      >
        Contract Address
      </span>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontFamily: F.mono,
            fontSize: "0.68rem",
            color: C.darkBrown,
            wordBreak: "break-all",
            flex: 1,
            minWidth: 0,
          }}
        >
          {CA}
        </span>
        <button
          onClick={copy}
          style={{
            fontFamily: F.mono,
            fontSize: "0.62rem",
            fontWeight: 700,
            letterSpacing: "1px",
            textTransform: "uppercase",
            padding: "5px 14px",
            borderRadius: 3,
            border: `1.5px solid ${C.brown}`,
            cursor: "pointer",
            whiteSpace: "nowrap",
            background: copied ? C.brown : "transparent",
            color: copied ? C.white : C.brown,
            transition: "all 0.2s",
          }}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="home"
      style={{
        background: C.white,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "100px 24px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${C.paleBrown} 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          opacity: 0.6,
          pointerEvents: "none",
        }}
      />
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          top: "38%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(196,82,26,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <div className="rf-fadeup-0 rf-float" style={{ marginBottom: 24 }}>
          <img
            src="/logo.png"
            alt="Roasted Famous"
            style={{ width: 110, height: 110, objectFit: "contain" }}
          />
        </div>

        {/* Badge */}
        <div className="rf-fadeup-1">
          <span
            style={{
              display: "inline-block",
              padding: "6px 20px",
              marginBottom: 24,
              background: C.paleBrown,
              border: `1px solid #c4a882`,
              borderRadius: 999,
              fontFamily: F.mono,
              fontSize: "0.62rem",
              letterSpacing: "2px",
              color: C.brown,
              textTransform: "uppercase",
            }}
          >
            Solana · Fair Launch · Pump.fun
          </span>
        </div>

        {/* Headline */}
        <div className="rf-fadeup-2">
          <h1
            className="rf-hero-h1"
            style={{
              fontFamily: F.display,
              fontSize: "clamp(4.5rem,14vw,9rem)",
              lineHeight: 0.9,
              letterSpacing: "-2px",
              color: C.black,
              marginBottom: 28,
            }}
          >
            ROASTED
            <br />
            <span
              className="rf-flicker"
              style={{ color: C.brown, display: "inline-block" }}
            >
              FAMOUS
            </span>
          </h1>
        </div>

        {/* Sub */}
        <div className="rf-fadeup-3">
          <p
            style={{
              fontFamily: F.body,
              maxWidth: 500,
              margin: "0 auto 40px",
              fontSize: "1.05rem",
              color: C.grey,
              lineHeight: 1.82,
            }}
          >
            The community-driven meme coin built on pure energy and collective
            belief. No gimmicks. No promises. Just a movement that's ready to
            move.
          </p>
        </div>

        {/* CTAs */}
        <div
          className="rf-fadeup-4"
          style={{
            display: "flex",
            gap: 14,
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: 40,
          }}
        >
          <BtnBrown href={LINKS.buy}>Buy Now</BtnBrown>
          <BtnOutline href={LINKS.chart}>View Chart</BtnOutline>
        </div>

        {/* CA */}
        <div
          className="rf-fadeup-4"
          style={{ width: "100%", display: "flex", justifyContent: "center" }}
        >
          <CopyCABox />
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            fontFamily: F.mono,
            fontSize: "0.52rem",
            letterSpacing: "2px",
            color: "#c4a882",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <div
          className="rf-bounce"
          style={{
            width: 1,
            height: 40,
            background: `linear-gradient(to bottom, ${C.brown}, transparent)`,
          }}
        />
      </div>
    </section>
  );
}

/* ── About ── */
const features = [
  {
    icon: "◈",
    title: "Fair Launch",
    desc: "No team allocation. No pre-sale advantage. Everyone entered on equal footing from day one.",
  },
  {
    icon: "◇",
    title: "Zero Tax",
    desc: "Every transaction is clean. What you buy is what you get — no hidden fees, ever.",
  },
  {
    icon: "◆",
    title: "Burned Liquidity",
    desc: "Liquidity is permanently burned. The floor is set in stone and cannot be pulled.",
  },
  {
    icon: "◉",
    title: "Community First",
    desc: "Every decision, every push, every move comes from the holders. This is your token.",
  },
];

function About() {
  return (
    <section id="about" style={{ background: C.cream, padding: "112px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <span
            style={{
              fontFamily: F.mono,
              fontSize: "0.62rem",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: C.brown,
              display: "block",
              marginBottom: 12,
            }}
          >
            About
          </span>
          <h2
            style={{
              fontFamily: F.display,
              fontSize: "clamp(2.2rem,5vw,3.8rem)",
              color: C.darkBrown,
              lineHeight: 1,
              marginBottom: 64,
            }}
          >
            We Are Not Just
            <br />
            Another Token
          </h2>
        </Reveal>

        <div
          className="rf-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "start",
          }}
        >
          <Reveal delay={0.1}>
            <p
              style={{
                fontFamily: F.body,
                color: C.grey,
                lineHeight: 1.85,
                marginBottom: 20,
              }}
            >
              Roasted Famous was born from the culture forged in crypto Twitter,
              shaped by the community, and powered by nothing but collective
              conviction. We are a meme coin, and we own it completely.
            </p>
            <p
              style={{
                fontFamily: F.body,
                color: C.grey,
                lineHeight: 1.85,
                marginBottom: 20,
              }}
            >
              No misleading promises, no hidden agendas. Just a community of
              like-minded individuals who showed up early, stayed consistent,
              and believe in the power of momentum.
            </p>
            <p
              style={{
                fontFamily: F.body,
                color: C.brown,
                lineHeight: 1.85,
                fontStyle: "italic",
                marginBottom: 36,
                borderLeft: `3px solid ${C.brown}`,
                paddingLeft: 18,
              }}
            >
              If you understand the culture, you already know what this is. If
              you don't welcome. You're early.
            </p>
            <BtnBrown href={LINKS.buy}>Get In Now</BtnBrown>
          </Reveal>

          <div
            className="rf-grid-2"
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
          >
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.1}>
                <div
                  className="rf-card-sweep"
                  style={{
                    background: C.white,
                    border: `1px solid ${C.paleBrown}`,
                    borderRadius: 6,
                    padding: "24px 20px",
                    transition: "all 0.3s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow =
                      "0 16px 40px rgba(61,26,6,0.08)";
                    e.currentTarget.style.borderColor = "#c4a882";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = C.paleBrown;
                  }}
                >
                  <div
                    style={{
                      fontFamily: F.mono,
                      fontSize: "1.3rem",
                      color: C.brown,
                      marginBottom: 12,
                    }}
                  >
                    {f.icon}
                  </div>
                  <h3
                    style={{
                      fontFamily: F.display,
                      fontSize: "0.88rem",
                      color: C.darkBrown,
                      marginBottom: 8,
                    }}
                  >
                    {f.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: F.body,
                      fontSize: "0.82rem",
                      color: C.grey,
                      lineHeight: 1.72,
                    }}
                  >
                    {f.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Mission ── */
function Mission() {
  return (
    <section
      id="mission"
      style={{
        background: C.darkBrown,
        padding: "112px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -80,
          top: "50%",
          transform: "translateY(-50%)",
          width: 420,
          height: 420,
          borderRadius: "50%",
          border: "1px solid #5a2a0e",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -20,
          top: "50%",
          transform: "translateY(-50%)",
          width: 280,
          height: 280,
          borderRadius: "50%",
          border: "1px solid #6b3312",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
        <Reveal>
          <span
            style={{
              fontFamily: F.mono,
              fontSize: "0.62rem",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#c4a882",
              display: "block",
              marginBottom: 12,
            }}
          >
            Mission & Vision
          </span>
          <h2
            style={{
              fontFamily: F.display,
              fontSize: "clamp(2.2rem,5vw,3.8rem)",
              color: C.white,
              lineHeight: 1,
              marginBottom: 64,
            }}
          >
            Built on Culture.
            <br />
            Driven by Community.
          </h2>
        </Reveal>

        <div
          className="rf-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            marginBottom: 56,
          }}
        >
          {[
            {
              tag: "Our Mission",
              text: "Our mission is simple create a meme coin experience that is transparent, fair, and genuinely community-owned. Roasted Famous exists to prove that a token with no false promises can still build real momentum when the community behind it is solid.",
            },
            {
              tag: "Our Vision",
              text: "We envision Roasted Famous becoming a recognized name in the meme coin space not because of hype cycles, but because of the culture we build together. A brand that outlasts the noise and stands on the strength of its people.",
            },
          ].map((card, i) => (
            <Reveal key={card.tag} delay={i * 0.12}>
              <div
                style={{
                  background: "#4f2209",
                  border: "1px solid #6b3312",
                  borderRadius: 8,
                  padding: "36px 32px",
                  height: "100%",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    background: C.brown,
                    color: C.paleBrown,
                    fontFamily: F.mono,
                    fontSize: "0.6rem",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    padding: "4px 14px",
                    borderRadius: 3,
                    marginBottom: 20,
                  }}
                >
                  {card.tag}
                </span>
                <p
                  style={{
                    fontFamily: F.body,
                    color: "#e8d5bb",
                    lineHeight: 1.85,
                  }}
                >
                  {card.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {[
              "Transparency",
              "Fairness",
              "Community",
              "Culture",
              "No Roadmap",
              "No Promises",
              "Just Vibes",
            ].map((v) => (
              <span
                key={v}
                style={{
                  fontFamily: F.mono,
                  fontSize: "0.58rem",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: C.paleBrown,
                  padding: "7px 16px",
                  background: "#5a2a0e",
                  border: "1px solid #7a3a10",
                  borderRadius: 999,
                }}
              >
                {v}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Token ── */
function TokenSection() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const rows = [
    { label: "Total Supply", value: "1,000,000,000", color: C.darkBrown },
    { label: "Tax", value: "0%", color: C.green },
    { label: "Liquidity", value: "Burned", color: C.brown },
    { label: "Network", value: "Solana", color: C.darkBrown },
    {
      label: "Launch Platform",
      value: "Pump.fun — Fair Launch",
      color: C.darkBrown,
    },
  ];

  return (
    <section id="token" style={{ background: C.cream, padding: "112px 24px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <Reveal>
          <span
            style={{
              fontFamily: F.mono,
              fontSize: "0.62rem",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: C.brown,
              display: "block",
              marginBottom: 12,
            }}
          >
            Token
          </span>
          <h2
            style={{
              fontFamily: F.display,
              fontSize: "clamp(2.2rem,5vw,3.8rem)",
              color: C.darkBrown,
              lineHeight: 1,
              marginBottom: 12,
            }}
          >
            Token Details
          </h2>
          <p style={{ fontFamily: F.body, color: C.grey, marginBottom: 52 }}>
            Everything you need to know before you get in.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            style={{
              background: C.white,
              border: `1px solid ${C.paleBrown}`,
              borderRadius: 8,
              padding: "8px 32px",
              boxShadow: "0 4px 24px rgba(61,26,6,0.05)",
            }}
          >
            <div
              style={{
                padding: "22px 0",
                borderBottom: `1px solid ${C.paleBrown}`,
              }}
            >
              <p
                style={{
                  fontFamily: F.mono,
                  fontSize: "0.58rem",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: C.brown,
                  marginBottom: 12,
                }}
              >
                Contract Address
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontFamily: F.mono,
                    fontSize: "0.7rem",
                    color: C.darkBrown,
                    wordBreak: "break-all",
                    flex: 1,
                  }}
                >
                  {CA}
                </span>
                <button
                  onClick={copy}
                  style={{
                    fontFamily: F.mono,
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    padding: "5px 14px",
                    borderRadius: 3,
                    border: `1.5px solid ${C.brown}`,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    background: copied ? C.brown : "transparent",
                    color: copied ? C.white : C.brown,
                    transition: "all 0.2s",
                  }}
                >
                  {copied ? "Copied!" : "Copy CA"}
                </button>
              </div>
            </div>

            {rows.map((r, i) => (
              <div
                key={r.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "18px 0",
                  borderBottom:
                    i < rows.length - 1 ? `1px solid ${C.paleBrown}` : "none",
                }}
              >
                <span
                  style={{
                    fontFamily: F.mono,
                    fontSize: "0.72rem",
                    color: C.brown,
                    letterSpacing: "0.5px",
                  }}
                >
                  {r.label}
                </span>
                <span
                  style={{
                    fontFamily: F.display,
                    fontSize: "0.88rem",
                    color: r.color,
                  }}
                >
                  {r.value}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: 40,
            }}
          >
            <BtnBrown href={LINKS.buy}>Buy on Pump.fun</BtnBrown>
            <BtnOutline href={LINKS.chart}>View on DexScreener</BtnOutline>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Community ── */
function Community() {
  const cards = [
    {
      icon: <Twitter />,
      name: "Follow on X",
      handle: "@RoastedFamous",
      desc: "Stay updated on announcements, market moves, and community activity. The conversation happens in real time don't miss a move.",
      cta: "Follow on X",
      link: LINKS.twitter,
    },
    {
      icon: <Send />,
      name: "Join Telegram",
      handle: "t.me/RoastedFamous",
      desc: "Get direct access to the community. Ask questions, share updates, and connect with holders from around the world.",
      cta: "Join Community",
      link: LINKS.telegram,
    },
  ];

  return (
    <section
      id="community"
      style={{ background: C.white, padding: "112px 24px" }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal style={{ textAlign: "center", marginBottom: 64 }}>
          <span
            style={{
              fontFamily: F.mono,
              fontSize: "0.62rem",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: C.brown,
              display: "block",
              marginBottom: 12,
            }}
          >
            Community
          </span>
          <h2
            style={{
              fontFamily: F.display,
              fontSize: "clamp(2.2rem,5vw,3.8rem)",
              color: C.darkBrown,
              lineHeight: 1,
              marginBottom: 20,
            }}
          >
            Join the Movement
          </h2>
          <p
            style={{
              fontFamily: F.body,
              color: C.grey,
              maxWidth: 540,
              margin: "0 auto",
              lineHeight: 1.82,
            }}
          >
            The strength of Roasted Famous is its people. This is a holder-run
            community no central authority, no team pulling strings.
          </p>
        </Reveal>

        <div
          className="rf-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            marginBottom: 64,
          }}
        >
          {cards.map((card, i) => (
            <Reveal key={card.name} delay={i * 0.12}>
              <div
                className="rf-card-sweep"
                style={{
                  background: C.cream,
                  border: `1px solid ${C.paleBrown}`,
                  borderRadius: 8,
                  padding: "36px 32px",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = C.brown;
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow =
                    "0 16px 40px rgba(61,26,6,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = C.paleBrown;
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 6,
                    background: C.darkBrown,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: F.mono,
                    color: C.white,
                    fontSize: "1.1rem",
                    marginBottom: 20,
                  }}
                >
                  {card.icon}
                </div>
                <h3
                  style={{
                    fontFamily: F.display,
                    fontSize: "1.1rem",
                    color: C.darkBrown,
                    marginBottom: 6,
                  }}
                >
                  {card.name}
                </h3>
                <p
                  style={{
                    fontFamily: F.mono,
                    fontSize: "0.62rem",
                    color: C.brown,
                    letterSpacing: "1px",
                    marginBottom: 16,
                  }}
                >
                  {card.handle}
                </p>
                <p
                  style={{
                    fontFamily: F.body,
                    color: C.grey,
                    lineHeight: 1.82,
                    fontSize: "0.9rem",
                    marginBottom: 28,
                  }}
                >
                  {card.desc}
                </p>
                <BtnOutline href={card.link}>{card.cta}</BtnOutline>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Final CTA */}
        <Reveal delay={0.2} style={{ textAlign: "center" }}>
          <div
            style={{
              background: C.darkBrown,
              borderRadius: 8,
              padding: "64px 40px",
            }}
          >
            <img
              src="/logo.png"
              alt="Roasted Famous"
              style={{
                width: 72,
                height: 72,
                objectFit: "contain",
                margin: "0 auto 24px",
              }}
            />
            <h3
              style={{
                fontFamily: F.display,
                fontSize: "clamp(1.8rem,4vw,2.8rem)",
                color: C.white,
                marginBottom: 14,
              }}
            >
              Ready to Join the Revolution?
            </h3>
            <p
              style={{
                fontFamily: F.body,
                color: "#c4a882",
                maxWidth: 440,
                margin: "0 auto 36px",
                lineHeight: 1.82,
              }}
            >
              Don't sit on the sidelines. The community is building. Get in
              while it's still early.
            </p>
            <div
              style={{
                display: "flex",
                gap: 14,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <BtnBrown
                href={LINKS.buy}
                style={{
                  background: C.white,
                  borderColor: C.white,
                  color: C.darkBrown,
                }}
              >
                Buy Now
              </BtnBrown>
              <BtnOutline href={LINKS.chart} dark>
                View Chart
              </BtnOutline>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Mission", id: "mission" },
    { label: "Token", id: "token" },
    { label: "Community", id: "community" },
  ];
  const extLinks = [
    { label: "Buy on Pump.fun", href: LINKS.buy },
    { label: "View Chart", href: LINKS.chart },
    { label: "Follow on X", href: LINKS.twitter },
    { label: "Join Telegram", href: LINKS.telegram },
  ];

  return (
    <footer style={{ background: C.darkBrown, padding: "64px 24px 40px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div
          className="rf-grid-2"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: 64,
            marginBottom: 48,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <img
                src="/logo.png"
                alt="Roasted Famous"
                style={{ height: 34, width: 34, objectFit: "contain" }}
              />
              <span
                style={{
                  fontFamily: F.display,
                  fontSize: "1.05rem",
                  color: C.white,
                }}
              >
                Roasted <span style={{ color: "#c4a882" }}>Famous</span>
              </span>
            </div>
            <p
              style={{
                fontFamily: F.body,
                color: C.mutedBrown,
                fontSize: "0.82rem",
                lineHeight: 1.82,
                maxWidth: 280,
              }}
            >
              A community-driven meme coin on Solana. Fair launched, zero tax,
              burned liquidity. Built by holders, for holders.
            </p>
          </div>

          <div>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => go(l.id)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: F.body,
                      color: C.mutedBrown,
                      fontSize: "0.84rem",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = C.paleBrown)}
                    onMouseLeave={(e) => (e.target.style.color = C.mutedBrown)}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {extLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: F.body,
                      color: C.mutedBrown,
                      fontSize: "0.84rem",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = C.paleBrown)}
                    onMouseLeave={(e) => (e.target.style.color = C.mutedBrown)}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid #5a2a0e",
            paddingTop: 28,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: F.mono,
              fontSize: "0.58rem",
              color: "#6b4020",
              letterSpacing: "1px",
            }}
          >
            © 2026 Roasted Famous. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ── App ── */
export default function App() {
  return (
    <>
      <Inject />
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Ticker />
        <Mission />
        <Ticker />
        <TokenSection />
        <Ticker />
        <Community />
      </main>
      <Footer />
    </>
  );
}
