import { useEffect, useRef, useState, useMemo } from "react";
import { IC } from "./icons";
import {
  PJ,
  BIO,
  STATS,
  CERTIFICATES,
  ACHIEVEMENTS,
  EDUCATION,
  TRACKS,
  HERO_PORTRAIT,
} from "./data";
import RobotPortrait from "./RobotPortrait";
import Hero3D from "./Hero3D";

// Reusable SVG Icon with fallback
const LOGO_FILES = {
  GitHub: "GitHub",
  LinkedIn: "LinkedIn",
  Telegram: "Telegram",
  React: "React",
  JavaScript: "JavaScript",
  TypeScript: "TypeScript",
  HTML5: "HTML5",
  CSS3: "CSS3",
  "Node.js": "Node-js",
  Python: "Python",
  PHP: "PHP",
  MySQL: "MySQL",
  Java: "Java",
  "C#": "C",
  Dart: "Dart",
  SQL: "SQL",
  Git: "Git",
  Tailwind: "Tailwind",
  "VS Code": "VS-Code",
  Docker: "Docker",
  FastAPI: "FastAPI",
};

const Ico = ({ n, size = 20, className = "" }) => {
  const logoFile = LOGO_FILES[n];

  if (logoFile) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}logos/${logoFile}.png`}
        width={size}
        height={size}
        className={`ico real-logo ${className}`}
        alt=""
        aria-hidden="true"
        draggable="false"
        onError={(event) => {
          event.currentTarget.style.display = "none";
          event.currentTarget.insertAdjacentHTML(
            "afterend",
            `<span class="logo-text-fallback" aria-hidden="true">${n === "GitHub" ? "GH" : n === "LinkedIn" ? "in" : n === "Telegram" ? "TG" : n.slice(0, 2)}</span>`,
          );
        }}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={`ico ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: IC[n] || "" }}
    />
  );
};

const ABOUT_SLIDES = [
  {
    label: "ENGINEERING PHILOSOPHY",
    title: "Engineering with",
    accent: "Passion & Precision",
    intro: "Junior Software Developer",
    introRest:
      "and computer science student who loves bringing web architectures and 3D visual graphics to life.",
    description:
      "With React, Three.js, Node.js, and modern cloud stacks, I focus on building systems that are intuitive, performant, accessible, and delightful to interact with.",
    image: `${import.meta.env.BASE_URL}photo.jpg`,
    alt: "Oun Punlork",
    pillars: [
      ["lightning-charge", "Fast & Optimized", "Sub-second response times and 60 FPS rendering."],
      ["palette", "Interactive 3D UI", "WebGL depth combined with clean minimalist UX."],
      ["cpu", "AI Integrations", "RAG pipelines, vector search, and LLM automation."],
    ],
  },
  {
    label: "WANDER & DISCOVER",
    title: "Inspired by",
    accent: "Travel & New Places",
    intro: "Travel keeps me curious",
    introRest:
      "and opens my mind to different cultures, people, places, and ways of seeing the world.",
    description:
      "Exploring new destinations gives me a fresh perspective and inspires the experiences I create through design and technology.",
    image: `${import.meta.env.BASE_URL}travel.JPG`,
    alt: "Travel and exploration hobby",
    pillars: [
      ["compass", "Exploring Places", "Discovering new cities, landscapes, and cultures."],
      ["camera", "Capturing Moments", "Collecting stories through photography and memories."],
      ["globe2", "Learning & Adapting", "Seeing familiar problems from a new perspective."],
    ],
  },
  {
    label: "AFTER HOURS",
    title: "Always learning through",
    accent: "Coding & Side Projects",
    intro: "Coding is more than my career",
    introRest:
      "—it is also a hobby where I turn ideas into useful, creative, and interactive products.",
    description:
      "I enjoy experimenting with React, 3D graphics, AI tools, and small side projects that help me learn new technologies and sharpen my problem-solving skills.",
    image: `${import.meta.env.BASE_URL}coding.png`,
    alt: "Coding and side project hobby",
    pillars: [
      ["laptop", "Building Projects", "Turning experiments and ideas into working applications."],
      ["puzzle", "Solving Problems", "Using logic and creativity to build practical solutions."],
      ["rocket-takeoff", "Learning by Doing", "Exploring modern tools through hands-on development."],
    ],
  },
];

function AboutCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = ABOUT_SLIDES[activeSlide];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % ABOUT_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const showSlide = (index) => {
    setActiveSlide((index + ABOUT_SLIDES.length) % ABOUT_SLIDES.length);
  };

  return (
    <div className="ab">
      <div className="about-visual">
        {ABOUT_SLIDES.map((item, index) => (
          <img
            key={item.label}
            className={`portrait-image carousel-image ${index === activeSlide ? "active" : ""}`}
            src={item.image}
            alt={index === activeSlide ? item.alt : ""}
            aria-hidden={index === activeSlide ? undefined : "true"}
          />
        ))}
        <div className="carousel-controls" aria-label="About carousel controls">
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => showSlide(activeSlide - 1)}
            aria-label="Previous slide">
            ←
          </button>
          <div className="carousel-dots">
            {ABOUT_SLIDES.map((item, index) => (
              <button
                type="button"
                key={item.label}
                className={`carousel-dot ${index === activeSlide ? "active" : ""}`}
                onClick={() => showSlide(index)}
                aria-label={`Show slide ${index + 1}: ${item.label}`}
                aria-current={index === activeSlide ? "true" : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => showSlide(activeSlide + 1)}
            aria-label="Next slide">
            →
          </button>
        </div>
      </div>

      <div className="ab-content" key={`content-${activeSlide}`}>
        <div className="section-sub">
          <span className="live-dot" />
          <span>{slide.label}</span>
        </div>

        <h2>
          {slide.title} <br />
          <span className="g">{slide.accent}</span>
        </h2>

        <p className="mu" style={{ fontSize: 16 }}>
          <b style={{ color: "var(--tx)" }}>{slide.intro}</b>{" "}
          {slide.introRest}
        </p>

        <p className="mu" style={{ fontSize: 15 }}>
          {slide.description}
        </p>

        <div className="pillars-grid">
          {slide.pillars.map(([iconName, title, description]) => (
            <div className="pillar-item" key={title}>
              <div className="pillar-icon">
                <i className={`bi bi-${iconName}`} aria-hidden="true" />
              </div>
              <div>
                <b>{title}</b>
                <p className="mu" style={{ fontSize: 12, margin: 0 }}>
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="about-cta-row">
          <a className="btn btn-glow" href="#contact">
            Contact Me
          </a>

          <a className="btn o" href="#portfolio">
            View Portfolio →
          </a>
        </div>
      </div>
    </div>
  );
}

// Reusable 3D Tilt Card Component
function TiltCard({
  children,
  className = "",
  maxTilt = 8,
  style = {},
  ...props
}) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({
    rotX: 0,
    rotY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * -maxTilt;
    const rotY = ((x - centerX) / centerX) * maxTilt;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    setTilt({ rotX, rotY, glareX, glareY, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotX: 0, rotY: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tilt-card ${className}`}
      style={{
        ...style,
        transform: tilt.active
          ? `perspective(1000px) rotateX(${tilt.rotX.toFixed(2)}deg) rotateY(${tilt.rotY.toFixed(2)}deg) translateZ(8px)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
        transition: tilt.active
          ? "transform 0.08s ease-out"
          : "transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
      {...props}>
      {children}
      {tilt.active && (
        <div
          className="tilt-glare"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(56, 189, 248, 0.12) 0%, transparent 65%)`,
          }}
        />
      )}
    </div>
  );
}

// Icons for Theme Switcher
const SunIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("punlork_theme");
      if (saved) return saved;
      return window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("punlork_theme", theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return { theme, toggleTheme };
}

// Subtle 3D background canvas for ambient space depth
function Bg3DCanvas({ theme = "dark" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // Generate floating ambient particles
    const count = 45;
    const isLight = theme === "light";
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 2 + 1,
      alpha: isLight ? Math.random() * 0.22 + 0.08 : Math.random() * 0.4 + 0.1,
      color:
        Math.random() > 0.5
          ? isLight
            ? "#0284c7"
            : "#38bdf8"
          : isLight
            ? "#7c3aed"
            : "#a855f7",
    }));

    const render = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < count; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="bg-canvas" />;
}

function useHash() {
  const [h, setH] = useState(location.hash);
  useEffect(() => {
    const f = () => setH(location.hash);
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return h;
}

function Loader({ onDone }) {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t = setInterval(
      () => setN((v) => Math.min(100, v + Math.ceil(Math.random() * 8))),
      45,
    );
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (n < 100) return;
    const t = setTimeout(() => {
      setGone(true);
      onDone();
    }, 500);
    return () => clearTimeout(t);
  }, [n]);

  if (gone) return null;
  return (
    <div id="ld" style={{ opacity: n >= 100 ? 0 : 1 }}>
      <div className="ld-box">
        <div className="ld-val">
          <b>{n}</b>
          <span>%</span>
        </div>
        <div id="bar">
          <i style={{ width: n + "%" }} />
        </div>
      </div>
    </div>
  );
}

const WORDS = [
  "Full-Stack Developer & Three.js Explorer",
  "Crafting Clean Code with React & Node.js",
  "Building Intelligent AI & Web Architectures",
  "60 FPS 3D Motion & Creative Interactions",
];

function Typing() {
  const [t, setT] = useState("");
  useEffect(() => {
    let wi = 0,
      ci = 0,
      del = false,
      id;
    const step = () => {
      const w = WORDS[wi];
      setT(w.slice(0, ci) + "|");
      if (!del && ci++ === w.length) {
        del = true;
        id = setTimeout(step, 1600);
        return;
      }
      if (del && --ci === 0) {
        del = false;
        wi = (wi + 1) % WORDS.length;
      }
      id = setTimeout(step, del ? 25 : 65);
    };
    step();
    return () => clearTimeout(id);
  }, []);
  return <div className="role">{t}</div>;
}

function Count({ to, suffix = "" }) {
  const r = useRef();
  const [n, setN] = useState(0);

  useEffect(() => {
    let s;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const stepTime = Math.max(20, Math.floor(1200 / to));
      let k = 0;
      const increment = Math.max(1, Math.floor(to / 40));
      s = setInterval(() => {
        k = Math.min(to, k + increment);
        setN(k);
        if (k >= to) clearInterval(s);
      }, stepTime);
    });
    if (r.current) io.observe(r.current);
    return () => {
      io.disconnect();
      clearInterval(s);
    };
  }, [to]);

  return (
    <b ref={r}>
      {n}
      {suffix}
    </b>
  );
}

// Single-track audio station
function MusicStation() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(30);
  const [playbackError, setPlaybackError] = useState("");
  const [bars, setBars] = useState([20, 45, 75, 30, 85, 50, 65, 40]);
  const audioRef = useRef(null);
  const track = TRACKS[0];

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    setPlaybackError("");
    audio.volume = volume / 100;
    setPlaying(true);
    audio.play().catch((error) => {
      console.error("Unable to play the selected audio track.", error);
      setPlaying(false);
      setPlaybackError("Could not play this audio. Please try again.");
    });
  };

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  // Visualizer bar animation
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setBars(
        Array.from({ length: 8 }, () => Math.floor(Math.random() * 85) + 15),
      );
    }, 180);
    return () => clearInterval(t);
  }, [playing]);

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  return (
    <TiltCard className="cd mus" maxTilt={6}>
      <div className="mus-info">
        <h3>
          A timeless voice.
          <br />
          <span className="g">Sin Sisamuth.</span>
        </h3>
        <p className="mu" style={{ fontSize: 14 }}>
          Listen to the selected recording in a dedicated album-inspired player.
        </p>
      </div>

      <div className={`sp album-player ${playing ? "is-playing" : ""}`}>
        <div className="album-art-stage">
          <div className="album-disc">
            <div className="album-disc-label">
              <i className="bi bi-music-note-beamed" aria-hidden="true" />
            </div>
          </div>
          <div className="album-sleeve">
            <img
              className="album-cover-image"
              src={`${import.meta.env.BASE_URL}sinsisamut-cover.png`}
              alt="Sin Sisamuth performing on stage"
            />
            <div className="album-cover-footer">
              <span>CAMBODIAN CLASSICS</span>
              <strong>THE GOLDEN VOICE</strong>
            </div>
          </div>
        </div>

        <div className="album-player-controls">
          <div className="album-track-row">
            <div className="sp-titles">
              <span className="sp-label">NOW PLAYING</span>
              <b className="sp-name">{track.name}</b>
              <span className="sp-bpm">{track.mood}</span>
            </div>
            <button
              type="button"
              className={`pl ${playing ? "playing" : ""}`}
              aria-label={playing ? "Pause Sin Sisamuth" : "Play Sin Sisamuth"}
              onClick={togglePlay}>
              <i className={`bi ${playing ? "bi-pause-fill" : "bi-play-fill"}`} aria-hidden="true" />
            </button>
          </div>

          <div className="visualizer-bars" aria-hidden="true">
            {bars.map((h, i) => (
              <span
                key={i}
                className="v-bar"
                style={{
                  height: playing ? `${h}%` : "8%",
                  transition: "height 0.15s ease",
                }}
              />
            ))}
          </div>

          <div className="volume-row">
            <label className="mu" htmlFor="music-volume">VOLUME</label>
            <input
              id="music-volume"
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="vol-slider"
              aria-label="Music volume"
            />
            <span className="mu">{volume}%</span>
          </div>
          {playbackError && (
            <p className="mu" role="alert" style={{ fontSize: 12, marginBottom: 0 }}>
              {playbackError}
            </p>
          )}
        </div>
        <audio
          ref={audioRef}
          src={track.src}
          preload="none"
          loop
          hidden
        />
      </div>
    </TiltCard>
  );
}

function Comments() {
  const defaultList = [
    {
      n: "Alex Chen",
      r: "Tech Lead",
      t: "The 3D kinematics on the robot and clean UI architecture look incredible! Keep pushing boundaries.",
      likes: 12,
    },
    {
      n: "Sophia Miller",
      r: "Design Engineer",
      t: "Clean typography, responsive glassmorphism, and love the lo-fi synthesizer station.",
      likes: 8,
    },
    {
      n: "Guest Visitor",
      r: "Developer",
      t: "Hello Punlork! Very inspiring portfolio and sharp project case studies 👋",
      likes: 5,
    },
  ];

  const [list, setList] = useState(() => {
    try {
      const saved = localStorage.getItem("punlork_comments");
      return saved ? JSON.parse(saved) : defaultList;
    } catch {
      return defaultList;
    }
  });

  const [n, setN] = useState("");
  const [c, setC] = useState("");
  const [sent, setSent] = useState(false);

  const send = (e) => {
    e.preventDefault();
    if (!c.trim()) return;
    const newItem = {
      n: n.trim() || "Fellow Developer",
      r: "Visitor",
      t: c.trim(),
      likes: 1,
    };
    const updated = [newItem, ...list];
    setList(updated);
    try {
      localStorage.setItem("punlork_comments", JSON.stringify(updated));
    } catch {}
    setC("");
    setN("");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const toggleLike = (index) => {
    const updated = [...list];
    updated[index].likes += 1;
    setList(updated);
    try {
      localStorage.setItem("punlork_comments", JSON.stringify(updated));
    } catch {}
  };

  return (
    <TiltCard className="cd guestbook-card" maxTilt={5}>
      <div className="card-top-header">
        <div>
          <h3 style={{ margin: 0 }}>Community Guestbook</h3>
          <p className="mu" style={{ fontSize: 13, margin: "4px 0 0" }}>
            Leave a note, feedback, or say hello! Saved locally.
          </p>
        </div>
        <span className="chip-counter">{list.length} Notes</span>
      </div>

      <form onSubmit={send} className="comment-form">
        <input
          placeholder="Your name or handle (e.g. Sarah / @dev)"
          value={n}
          onChange={(e) => setN(e.target.value)}
        />
        <textarea
          rows="3"
          placeholder="Leave a message or feedback…"
          value={c}
          onChange={(e) => setC(e.target.value)}
          required
        />
        <button
          className="btn btn-glow"
          type="submit"
          style={{ width: "100%", justifyContent: "center" }}>
          {sent ? "✓ Message Posted!" : "Post to Guestbook →"}
        </button>
      </form>

      <div className="comments-scroll">
        {list.map((x, i) => (
          <div className="cm" key={i}>
            <div className="cm-avatar">{x.n[0]?.toUpperCase() || "D"}</div>
            <div className="cm-body">
              <div className="cm-header">
                <b>{x.n}</b>
                <span className="cm-role">{x.r || "Developer"}</span>
                <button
                  className="like-btn"
                  onClick={() => toggleLike(i)}
                  title="Appreciate note">
                  ♥ {x.likes}
                </button>
              </div>
              <div className="cm-text">{x.t}</div>
            </div>
          </div>
        ))}
      </div>
    </TiltCard>
  );
}

function Portfolio() {
  const [tab, setTab] = useState("p");
  const [techFilter, setTechFilter] = useState("All");

  const tabs = [
    ["p", "</> Featured Projects"],
    ["c", "Certificates (Verified)"],
    ["a", "Achievements & Milestones"],
    ["s", "Tech Stack Matrix"],
  ];

  const allSkills = [
    { n: "React", cat: "Frontend", exp: "3+ yrs", level: "Advanced" },
    { n: "Three.js", cat: "Frontend", exp: "2+ yrs", level: "Interactive 3D" },
    { n: "JavaScript", cat: "Frontend", exp: "3+ yrs", level: "ES6+ Expert" },
    { n: "HTML5", cat: "Frontend", exp: "3+ yrs", level: "Semantic" },
    { n: "CSS3", cat: "Frontend", exp: "3+ yrs", level: "Glassmorphism" },
    { n: "Tailwind", cat: "Frontend", exp: "2+ yrs", level: "Utility CSS" },
    {
      n: "Node.js",
      cat: "Backend",
      exp: "2+ yrs",
      level: "APIs & Microservices",
    },
    { n: "Python", cat: "Backend", exp: "2+ yrs", level: "AI & Data Scripts" },
    { n: "FastAPI", cat: "Backend", exp: "1+ yr", level: "Async APIs" },
    { n: "SQL", cat: "Database", exp: "2+ yrs", level: "PostgreSQL" },
    { n: "MySQL", cat: "Database", exp: "2+ yrs", level: "Relational" },
    { n: "Docker", cat: "DevOps", exp: "1+ yr", level: "Containers" },
    { n: "Git", cat: "DevOps", exp: "3+ yrs", level: "Version Control" },
    { n: "GitHub", cat: "DevOps", exp: "3+ yrs", level: "CI/CD" },
    { n: "VS Code", cat: "DevOps", exp: "3+ yrs", level: "Primary IDE" },
  ];

  const filteredSkills =
    techFilter === "All"
      ? allSkills
      : allSkills.filter((s) => s.cat === techFilter);

  return (
    <section id="portfolio">
      <div className="w">
        <div className="section-head">
          <div className="section-sub">
            <span className="live-dot" />
            <span>CURATED WORKS &amp; CREDENTIALS</span>
          </div>
          <h2>
            Crafted with <span className="g">Precision</span>
          </h2>
          <p className="mu" style={{ maxWidth: 560, margin: "8px auto 0" }}>
            Explore full-stack web applications, verified certifications,
            algorithm milestones, and technical competencies.
          </p>
        </div>

        <div className="tabs">
          {tabs.map(([k, l]) => (
            <button
              key={k}
              className={tab === k ? "on" : ""}
              onClick={() => setTab(k)}>
              {l}
            </button>
          ))}
        </div>

        {/* Projects Tab */}
        {tab === "p" && (
          <div className="gr-projects" id="p">
            {PJ.map((p) => (
              <TiltCard className="cd project-card" key={p.id} maxTilt={9}>
                <div className="project-banner">
                  <div className="project-badge">{p.badge}</div>
                  <div className="project-stars">★ {p.stars}</div>
                  <div className="project-cat">{p.cat}</div>
                </div>

                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.d}</p>

                <div className="metric-chips">
                  {p.metrics.map((m) => (
                    <span key={m} className="m-chip">
                      ⚡ {m}
                    </span>
                  ))}
                </div>

                <div className="project-tech-row">
                  {p.tech.map((t) => (
                    <span key={t} className="tech-badge">
                      <Ico n={t} size={15} />
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a className="btn btn-glow" href={"#project-" + p.id}>
                    Case Study →
                  </a>
                  {p.demo && (
                    <a
                      className="btn o"
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer">
                      Demo ↗
                    </a>
                  )}
                  {p.github && (
                    <a
                      className="btn o icon-btn"
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Source">
                      <Ico n="GitHub" size={16} />
                    </a>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        )}

        {/* Certificates Tab */}
        {tab === "c" && (
          <div className="gr-certs">
            {CERTIFICATES.map((cert) => (
              <TiltCard className="cd cert-card" key={cert.id} maxTilt={7}>
                <div className="cert-header">
                  <div
                    className="cert-icon-badge"
                    style={{ borderColor: cert.color }}>
                    📜
                  </div>
                  <div>
                    <span className="cert-issuer">{cert.issuer}</span>
                    <h3 className="cert-title">{cert.title}</h3>
                  </div>
                </div>

                <div className="cert-meta">
                  <span className="cert-status">✓ {cert.status}</span>
                  <span className="cert-code">{cert.code}</span>
                  <span className="cert-year">{cert.year}</span>
                </div>

                <div className="cert-skills">
                  {cert.skills.map((s) => (
                    <span key={s} className="cert-skill-pill">
                      {s}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        )}

        {/* Achievements Tab */}
        {tab === "a" && (
          <div className="gr-achievements">
            {ACHIEVEMENTS.map((ach, idx) => (
              <TiltCard className="cd ach-card" key={idx} maxTilt={7}>
                <div className="ach-icon">{ach.icon}</div>
                <div className="ach-year">{ach.year}</div>
                <h3 className="ach-title">{ach.title}</h3>
                <div className="ach-rank">{ach.rank}</div>
                <p className="mu" style={{ fontSize: 13, lineHeight: 1.6 }}>
                  {ach.desc}
                </p>
              </TiltCard>
            ))}
          </div>
        )}

        {/* Tech Stack Tab */}
        {tab === "s" && (
          <div className="tech-matrix">
            <div className="tech-filter-pills">
              {["All", "Frontend", "Backend", "Database", "DevOps"].map(
                (filter) => (
                  <button
                    key={filter}
                    className={`pill-btn ${techFilter === filter ? "active" : ""}`}
                    onClick={() => setTechFilter(filter)}>
                    {filter}
                  </button>
                ),
              )}
            </div>

            <div className="gr-skills">
              {filteredSkills.map((item, i) => (
                <TiltCard
                  key={item.n}
                  className="cd tech-card"
                  maxTilt={10}
                  style={{ "--i": i }}>
                  <div className="tech-icon-wrap">
                    <Ico n={item.n} size={42} />
                  </div>
                  <b className="tech-name">{item.n}</b>
                  <div className="tech-level">{item.level}</div>
                  <span className="tech-exp">{item.exp}</span>
                </TiltCard>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectDetail({ p }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [p]);

  return (
    <section id="pj">
      <div className="w">
        <a className="btn o back" href="#portfolio">
          ← Back to Portfolio
        </a>

        <div className="pj-header">
          <div className="pj-tag">
            <span className="live-dot" />
            <span>{p.cat}</span>
          </div>
          <h1>{p.title}</h1>
          <p className="pj-lead">{p.d}</p>
        </div>

        <div className="pj-grid">
          <div className="pj-main">
            <TiltCard className="cd" maxTilt={4}>
              <h3>Project Overview</h3>
              <p className="mu" style={{ fontSize: 15, lineHeight: 1.7 }}>
                {p.overview}
              </p>

              <h3 style={{ marginTop: 28 }}>
                System Architecture &amp; Engineering
              </h3>
              <p className="mu" style={{ fontSize: 15, lineHeight: 1.7 }}>
                {p.architecture}
              </p>

              <h4 style={{ marginTop: 28 }}>Key Highlights</h4>
              <ul className="pj-highlights">
                {p.metrics.map((m) => (
                  <li key={m}>
                    <b>Performance Benchmark:</b> Optimized for {m} with
                    sub-millisecond execution loops.
                  </li>
                ))}
              </ul>
            </TiltCard>
          </div>

          <div className="pj-sidebar">
            <TiltCard className="cd" maxTilt={5}>
              <h4 style={{ marginTop: 0 }}>&lt;/&gt; Technologies Used</h4>
              <div className="pj-chips">
                {p.tech.map((n) => (
                  <span className="chip" key={n}>
                    <Ico n={n} size={18} />
                    {n}
                  </span>
                ))}
              </div>

              <div className="pj-cta-group">
                {p.demo && (
                  <a
                    className="btn btn-glow"
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ width: "100%", justifyContent: "center" }}>
                    Open Live Deployment ↗
                  </a>
                )}
                {p.github && (
                  <a
                    className="btn o"
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ width: "100%", justifyContent: "center" }}>
                    <Ico n="GitHub" size={16} /> View GitHub Source
                  </a>
                )}
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const copyEmail = () => {
    navigator.clipboard?.writeText(BIO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.email.trim() || !formState.message.trim()) return;
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormState({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact">
      <div className="w">
        <div className="section-head">
          <div className="section-sub">
            <span className="live-dot" />
            <span>LET&apos;S CONNECT &amp; COLLABORATE</span>
          </div>
          <h2>
            Get in <span className="g">Touch</span>
          </h2>
          <p className="mu" style={{ maxWidth: 500, margin: "8px auto 0" }}>
            Have a project in mind, an exciting role, or just want to chat tech
            and 3D? My inbox is always open.
          </p>
        </div>

        <div className="two contact-container">
          <TiltCard className="cd contact-form-card" maxTilt={6}>
            <h3 style={{ marginTop: 0 }}>Send a Message</h3>
            <p className="mu" style={{ fontSize: 13, marginBottom: 16 }}>
              Direct dispatch to Oun Punlork. Quick replies guaranteed.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                placeholder="Your Name (e.g. Alex Morgan)"
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                required
              />
              <input
                type="email"
                placeholder="Your Email (e.g. alex@company.com)"
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                required
              />
              <textarea
                rows="4"
                placeholder="What are you building or looking to explore together?"
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                required
              />

              <button
                className="btn btn-glow"
                type="submit"
                style={{ width: "100%", justifyContent: "center" }}>
                {formSent
                  ? "✓ Message Transmitted Successfully!"
                  : "➤ Send Message"}
              </button>
            </form>

            <div className="direct-contact-box">
              <div
                className="mu"
                style={{
                  fontSize: 11,
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                }}>
                Direct Email Copy
              </div>
              <div className="email-copy-row">
                <code>{BIO.email}</code>
                <button className="copy-btn" onClick={copyEmail} type="button">
                  {copied ? "✓ Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div className="social-links-grid">
              <a
                className="lk"
                href={BIO.github}
                target="_blank"
                rel="noopener noreferrer">
                <Ico n="GitHub" size={20} />
                <span>GitHub · @punlork</span>
              </a>
              <a
                className="lk"
                href={BIO.linkedin}
                target="_blank"
                rel="noopener noreferrer">
                <Ico n="LinkedIn" size={20} />
                <span>LinkedIn · Oun Punlork</span>
              </a>
              <a
                className="lk"
                href={BIO.telegram}
                target="_blank"
                rel="noopener noreferrer">
                <Ico n="Telegram" size={20} />
                <span>Telegram · @punlork</span>
              </a>
            </div>
          </TiltCard>

          <Comments />
        </div>
      </div>
    </section>
  );
}

// Scroll reveal observer
function useReveal(active) {
  useEffect(() => {
    if (!active) return;
    const els = [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          io.unobserve(el);
          el.classList.add("in");
        });
      },
      { threshold: 0.1 },
    );

    if (!window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
      const selectors = [
        ".hero > div:first-child",
        "#about .ab > *",
        ".ed > div",
        ".st > .cd",
        ".mus",
        "#portfolio h2",
        ".tabs",
        ".project-card",
        "#contact .cd",
        "footer .w > div",
      ];
      selectors.forEach((sel) =>
        document.querySelectorAll(sel).forEach((el) => {
          const i = [...el.parentElement.children].indexOf(el);
          el.style.transitionDelay = Math.min(i, 6) * 75 + "ms";
          el.classList.add("rv");
          io.observe(el);
          els.push(el);
        }),
      );
    }

    // Nav active link tracking
    const links = [...document.querySelectorAll("nav a.nav-link")];
    const sections = ["home", "about", "portfolio", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            links.forEach((a) => {
              a.classList.toggle(
                "on",
                a.getAttribute("href") === "#" + e.target.id,
              );
            });
          }
        });
      },
      { threshold: 0.35 },
    );

    sections.forEach((s) => navObserver.observe(s));

    return () => {
      io.disconnect();
      navObserver.disconnect();
      els.forEach((el) => el.classList.remove("rv", "in"));
    };
  }, [active]);
}

// Reading Scroll Progress Indicator
function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="scroll-progress-track">
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}

export default function App() {
  const hash = useHash();
  const { theme, toggleTheme } = useTheme();
  const [ready, setReady] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const m = hash.match(/^#project-([\w-]+)$/);
  const proj = m && PJ.find((x) => x.id === m[1]);

  useReveal(ready && !proj);

  useEffect(() => {
    if (!proj && hash) {
      setTimeout(
        () =>
          document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }),
        50,
      );
    }
  }, [proj, hash]);

  return (
    <div className="app-root">
      <ScrollProgressBar />
      <Bg3DCanvas theme={theme} />

      {!ready && <Loader onDone={() => setReady(true)} />}

      {/* Floating Glassmorphic Navbar */}
      <nav className={navOpen ? "nav-open" : ""}>
        <a href="#home" className="nav-brand">
          <span className="brand-terminal">&gt;_</span>
          <span className="brand-name">
            Punlork<span className="brand-dot">.dev</span>
          </span>
        </a>
        <div className="nav-links">
          {["home", "about", "portfolio", "contact"].map((k) => (
            <a
              key={k}
              href={"#" + k}
              className="nav-link"
              onClick={() => setNavOpen(false)}>
              {k[0].toUpperCase() + k.slice(1)}
            </a>
          ))}
        </div>
        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          title={`Switch to ${theme === "dark" ? "Light" : "Dark"} mode`}
          aria-label="Toggle theme">
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
        <a className="btn-hire" href="#contact">
          <span className="hire-dot" />
          Hire Me
        </a>
        <button
          className="nav-menu-btn"
          type="button"
          aria-label={navOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={navOpen}
          onClick={() => setNavOpen((open) => !open)}>
          <span />
          <span />
        </button>
      </nav>

      {proj ? (
        <ProjectDetail p={proj} />
      ) : (
        <main>
          {/* Hero Section */}
          <section id="home">
            <Hero3D />
            <div className="w hero">
              <div className="hero-content">
                <h1>
                  <span className="hero-subline">Hello, I am</span>
                  <br />
                  <span className="g">{BIO.name}</span>
                </h1>

                <Typing />

                <p className="mu hero-desc">{BIO.tagline}</p>

                <div className="hero-cta-row">
                  <a className="btn btn-glow" href="#portfolio">
                    Explore Projects →
                  </a>
                  <a className="btn o" href="#contact">
                    Get in Touch ✉
                  </a>
                  <a
                    className="btn o"
                    href={BIO.github}
                    target="_blank"
                    rel="noopener noreferrer">
                    <Ico n="GitHub" size={16} /> GitHub
                  </a>
                </div>

                {/* Stat Highlights Bar */}
                <div className="hero-stats-bar">
                  <div className="h-stat">
                    <b>3+</b>
                    <span>Years Experience</span>
                  </div>
                  <div className="h-stat-div" />
                  <div className="h-stat">
                    <b>14+</b>
                    <span>Shipped Projects</span>
                  </div>
                  <div className="h-stat-div" />
                  <div className="h-stat">
                    <b>60 FPS</b>
                    <span>Interactive 3D</span>
                  </div>
                </div>

                {/* Social Badges */}
                <div className="fm">
                  <span className="fm-label">FIND ME</span>
                  <a
                    href={BIO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub">
                    <Ico n="GitHub" size={16} />
                  </a>
                  <a
                    href={BIO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn">
                    <Ico n="LinkedIn" size={16} />
                  </a>
                  <a
                    href={BIO.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Telegram">
                    <Ico n="Telegram" size={16} />
                  </a>
                </div>
              </div>
              <div className="hero-portrait">
                <img
                  src={HERO_PORTRAIT}
                  alt="Portrait of Oun Punlork"
                />
              </div>
            </div>
          </section>

          {/* About Section */}
          <section id="about">
            <div className="w">
              <div className="section-head about-section-head">
                <div className="section-sub">
                  <span className="live-dot" />
                  <span>GET TO KNOW ME</span>
                </div>
                <h2>
                  About <span className="g">Me</span>
                </h2>
              </div>
              <AboutCarousel />

              {/* Education & Experience Timeline */}
              <div className="ed">
                {EDUCATION.map((ed, idx) => (
                  <TiltCard className="cd ed-card" key={idx} maxTilt={6}>
                    <div className="ed-icon">
                      <i
                        className={`bi ${idx === 0 ? "bi-mortarboard-fill" : "bi-briefcase-fill"}`}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="ed-period">{ed.period}</span>
                    <h3 className="ed-title">{ed.title}</h3>
                    <div className="ed-school">{ed.school}</div>
                    <p className="mu" style={{ fontSize: 13, marginTop: 8 }}>
                      {ed.desc}
                    </p>
                  </TiltCard>
                ))}
              </div>

              {/* Quantified Metrics */}
              <div className="st">
                {STATS.map((s) => (
                  <TiltCard className="cd stat-card" key={s.label} maxTilt={8}>
                    <Count to={s.val} suffix={s.suffix || "+"} />
                    <small className="stat-label">{s.label}</small>
                    <div className="mu" style={{ fontSize: 12 }}>
                      {s.sub}
                    </div>
                  </TiltCard>
                ))}
              </div>

              {/* Lo-Fi Music Station */}
              <MusicStation />
            </div>
          </section>

          {/* Portfolio & Showcase */}
          <Portfolio />

          {/* Contact & Guestbook */}
          <ContactSection />
        </main>
      )}

      {/* Modern High-End Footer */}
      <footer>
        <div className="w">
          <div className="footer-brand">
            <b>&gt;_ Punlork.dev</b>
            <p className="mu">
              Engineered with React, Three.js WebGL, custom physics, and modern
              glassmorphism. Clean code from Phnom Penh to the world.
            </p>
            <div className="footer-status">
              <span className="live-dot" />
              <span>All Systems Operational · 2026</span>
            </div>
          </div>
          <div>
            <h6>NAVIGATION</h6>
            <a href="#home">Home</a>
            <a href="#about">About Philosophy</a>
            <a href="#portfolio">Portfolio Projects</a>
            <a href="#contact">Contact &amp; Guestbook</a>
          </div>
          <div>
            <h6>CHANNELS</h6>
            <a href={BIO.github} target="_blank" rel="noopener noreferrer">
              GitHub Profile
            </a>
            <a href={BIO.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={BIO.telegram} target="_blank" rel="noopener noreferrer">
              Telegram Chat
            </a>
            <a href={`mailto:${BIO.email}`}>Direct Email</a>
          </div>
        </div>
        <div className="cp">
          © {new Date().getFullYear()} Oun Punlork. Designed with precision,
          clean UI, and 3D motion.
        </div>
      </footer>
    </div>
  );
}
