import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  FastForward,
  Compass,
  Mail,
  FileDown,
  Sparkles,
  BookOpen,
  Briefcase,
  ChevronRight,
  RotateCcw,
  Phone,
  MessageCircle,
  Map,
} from 'lucide-react';

// ==========================================
// SOURCE OF TRUTH — EDIT YOUR DETAILS HERE
// ==========================================
const PROFILE = {
  name: "Augustine Supritha .L",
  title: "Full-Stack Developer & Grand Line Navigator",
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    details:
      "Focused on software engineering, modern web technologies, databases, and full-stack application development.",
  },
  internship: {
    company: "Zephyr",
    role: "Developer Intern",
    details:
      "Built and shipped real-world web features, collaborated in agile sprints, and crafted clean, responsive UI components.",
  },
  project: {
    name: "GLAMZI",
    tagline: "Grand Line Featured Treasure",
    description:
      "A modern, user-focused web platform built with responsive layouts, clean UI/UX, and seamless product discovery flows.",
    tech: ["React", "JavaScript (ES6+)", "CSS3", "Vite", "Responsive UI"],
    githubUrl: "https://github.com/augustinesupritha715-ux", // Update with GLAMZI repo URL
    liveUrl: "#", // Update with GLAMZI live URL when deployed
  },
  skills: [
    { name: "React & Vite", category: "Frontend Haki", level: "92%" },
    { name: "JavaScript (ES6+)", category: "Frontend Haki", level: "90%" },
    { name: "HTML5 & CSS3", category: "Frontend Haki", level: "94%" },
    { name: "Node.js & REST APIs", category: "Backend Armament", level: "82%" },
    { name: "SQL & Databases", category: "Backend Armament", level: "84%" },
    { name: "Git & GitHub", category: "Navigator Log Pose", level: "90%" },
  ],
  contact: {
    email: "augustinesupritha715@gmail.com",
    phone: "+91 00000 00000", // Replace with your phone number
    whatsapp: "https://wa.me/910000000000", // Replace with your WhatsApp link
    github: "https://github.com/augustinesupritha715-ux",
    linkedin: "#", // Replace with your LinkedIn profile URL
    resumeUrl: "#", // Place resume.pdf inside /public and set "/resume.pdf"
  },
};

const EPISODES = [
  { id: 1, label: "EP 01: Pirate Flag" },
  { id: 2, label: "EP 02: Luffy's Dream" },
  { id: 3, label: "EP 03: Nami's Map" },
  { id: 4, label: "EP 04: Zoro's Slash" },
  { id: 5, label: "EP 05: Chopper's Log" },
];

const EASTER_EGGS = [
  "🍖 Luffy tried to eat your React components. He says useState tastes like meat!",
  "🧭 Zoro got lost looking for the footer and ended up in node_modules.",
  "💰 Nami valued your developer skills at ฿ 5,000,000,000 (plus 10% navigator fee).",
  "🦌 Chopper: 'Calling this portfolio awesome doesn't make me happy, you idiot! ~♪'",
];

// ==========================================
// BUILT-IN ANIME MOVIE SOUND EFFECTS
// ==========================================
function useMovieSFX(muted) {
  const ctxRef = useRef(null);

  const playSFX = (type) => {
    if (muted || typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;

    if (type === 'split') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.55);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.62);
    } else if (type === 'stretch') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.25);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'treasure') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.15, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.42);
      });
    } else if (type === 'slash') {
      [0, 0.11, 0.22].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1500, now + offset);
        osc.frequency.exponentialRampToValueAtTime(160, now + offset + 0.14);
        gain.gain.setValueAtTime(0.18, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.16);
      });
    }
  };

  return playSFX;
}

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function App() {
  const [episode, setEpisode] = useState(1);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [bounty, setBounty] = useState(300000000);

  // Interactive episode states
  const [flagSplitting, setFlagSplitting] = useState(false);
  const [luffyPulled, setLuffyPulled] = useState(false);
  const [mapOpened, setMapOpened] = useState(false);
  const [slashing, setSlashing] = useState(false);
  const [zoroRevealed, setZoroRevealed] = useState(false);
  const [easterMsg, setEasterMsg] = useState("");

  const playSFX = useMovieSFX(muted);

  const goToEpisode = (ep) => {
    setRecruiterMode(false);
    setEpisode(ep);
    setBounty((prev) => Math.max(prev, ep * 300000000));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Episode 01: Click anywhere on flag to split from center
  const handleSplitFlag = () => {
    if (flagSplitting) return;
    playSFX('split');
    setFlagSplitting(true);
    setTimeout(() => {
      setFlagSplitting(false);
      goToEpisode(2);
    }, 750);
  };

  // Episode 02: Luffy stretches arm to pull next section
  const handleLuffyStretch = () => {
    playSFX('stretch');
    setLuffyPulled(true);
    setBounty((prev) => prev + 200000000);
  };

  // Episode 03: Nami opens treasure map
  const handleOpenMap = () => {
    playSFX('treasure');
    setMapOpened(true);
    setBounty((prev) => prev + 300000000);
  };

  // Episode 04: Zoro three-sword style slash
  const handleZoroSlash = () => {
    playSFX('slash');
    setSlashing(true);
    setTimeout(() => {
      setSlashing(false);
      setZoroRevealed(true);
      setBounty((prev) => prev + 400000000);
    }, 550);
  };

  const triggerEasterEgg = () => {
    playSFX('treasure');
    const random = EASTER_EGGS[Math.floor(Math.random() * EASTER_EGGS.length)];
    setEasterMsg(random);
    setBounty((prev) => prev + 50000000);
  };

  return (
    <div>
      {/* Zoro Three-Sword Slash Screen Effect */}
      {slashing && (
        <div className="slash-screen">
          <svg width="100%" height="100%" viewBox="0 0 1000 600" preserveAspectRatio="none">
            <motion.line
              x1="40" y1="560" x2="960" y2="40"
              stroke="#10b981" strokeWidth="16" strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 0 }}
              transition={{ duration: 0.45 }}
            />
            <motion.line
              x1="140" y1="590" x2="990" y2="150"
              stroke="#ffffff" strokeWidth="9" strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            />
            <motion.line
              x1="10" y1="420" x2="860" y2="10"
              stroke="#10b981" strokeWidth="12" strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
            />
          </svg>
        </div>
      )}

      {/* Permanent Top HUD Bar */}
      <nav className="hud-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <span
            className="cinzel"
            style={{ color: 'var(--gold)', fontWeight: 900, cursor: 'pointer', fontSize: '1.05rem' }}
            onClick={() => goToEpisode(1)}
          >
            ⚓ THE GRAND LINE
          </span>
          <span className="bounty-pill">฿ {bounty.toLocaleString()}</span>
        </div>

        {!recruiterMode && (
          <div className="island-nav">
            {EPISODES.map((ep) => (
              <button
                key={ep.id}
                className={`island-btn ${episode === ep.id ? 'active' : ''}`}
                onClick={() => goToEpisode(ep.id)}
              >
                {ep.label}
              </button>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            className="btn btn-outline"
            style={{ padding: '0.4rem 0.65rem' }}
            onClick={() => setMuted(!muted)}
            title={muted ? "Unmute SFX" : "Mute SFX"}
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <button
            className="btn btn-outline"
            style={{ padding: '0.4rem 0.85rem', fontSize: '0.78rem' }}
            onClick={() => setRecruiterMode(!recruiterMode)}
          >
            <FastForward size={14} />
            {recruiterMode ? "Return to Story" : "Skip the Adventure"}
          </button>
        </div>
      </nav>

      {/* ==========================================
          RECRUITER QUICK-VIEW MODE
         ========================================== */}
      {recruiterMode ? (
        <main className="scene">
          <div className="scene-content" style={{ alignItems: 'stretch' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <span className="episode-kicker">Recruiter Executive View</span>
              <h1 className="scene-heading">{PROFILE.name}</h1>
              <p style={{ color: '#cbd5e1' }}>{PROFILE.title}</p>
            </div>

            <div className="hero-split" style={{ marginBottom: '1.5rem' }}>
              <div className="glass-panel">
                <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '0.5rem' }}>Education</h3>
                <p><strong>{PROFILE.education.degree}</strong></p>
                <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '0.35rem' }}>{PROFILE.education.details}</p>
              </div>
              <div className="glass-panel">
                <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '0.5rem' }}>Internship Experience</h3>
                <p><strong>{PROFILE.internship.role} — {PROFILE.internship.company}</strong></p>
                <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '0.35rem' }}>{PROFILE.internship.details}</p>
              </div>
            </div>

            <div className="glass-panel" style={{ marginBottom: '1.5rem' }}>
              <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '0.5rem' }}>
                Featured Project: {PROFILE.project.name}
              </h3>
              <p style={{ color: '#cbd5e1', marginBottom: '0.9rem' }}>{PROFILE.project.description}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.1rem' }}>
                {PROFILE.project.tech.map((t, i) => (
                  <span key={i} className="bounty-pill">{t}</span>
                ))}
              </div>
              <a href={PROFILE.project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-gold">
                <GithubIcon size={16} /> View Source on GitHub
              </a>
            </div>

            <div className="glass-panel" style={{ textAlign: 'center' }}>
              <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>Contact & Resume</h3>
              <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href={`mailto:${PROFILE.contact.email}`} className="btn btn-crimson"><Mail size={16} /> Email</a>
                <a href={PROFILE.contact.github} target="_blank" rel="noreferrer" className="btn btn-outline"><GithubIcon size={16} /> GitHub</a>
                <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline"><LinkedinIcon size={16} /> LinkedIn</a>
                <a href={PROFILE.contact.resumeUrl} download className="btn btn-gold"><FileDown size={16} /> Resume</a>
              </div>
            </div>
          </div>
        </main>
      ) : (
        /* ==========================================
           5-EPISODE ANIME ADVENTURE STORYLINE
           ========================================== */
        <AnimatePresence mode="sync">
          {/* EPISODE 01 — THE PIRATE FLAG */}
          {episode === 1 && (
            <motion.section
              key="ep1"
              className="scene"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <img src="/images/ep1-flag.png" alt="" className="scene-bg" />
              <div className="scene-vignette" />

              <div className="scene-content" style={{ textAlign: 'center' }}>
                <span className="episode-kicker">Episode 01 — The Pirate Flag</span>
                <h1 className="scene-heading">{PROFILE.name}</h1>
                <p style={{ color: '#e2e8f0', maxWidth: 620, marginBottom: '0.5rem' }}>
                  {PROFILE.title} • Click anywhere on the Jolly Roger to split the flag open from the centre!
                </p>

                {/* Interactive Center-Splitting Flag */}
                <div className="flag-split-wrapper" onClick={handleSplitFlag}>
                  <div className="flag-center-glow">ENTER THE GRAND LINE</div>

                  <motion.div
                    className="flag-half left"
                    animate={flagSplitting ? { x: '-105%', opacity: 0 } : { x: 0, opacity: 1 }}
                    transition={{ duration: 0.65, ease: 'easeInOut' }}
                  >
                    <img src="/images/ep1-flag.png" alt="Straw Hat Jolly Roger Left" />
                  </motion.div>

                  <motion.div
                    className="flag-half right"
                    animate={flagSplitting ? { x: '105%', opacity: 0 } : { x: 0, opacity: 1 }}
                    transition={{ duration: 0.65, ease: 'easeInOut' }}
                  >
                    <img src="/images/ep1-flag.png" alt="Straw Hat Jolly Roger Right" />
                  </motion.div>
                </div>

                <button className="btn btn-gold" onClick={handleSplitFlag}>
                  <Compass size={18} /> Split the Flag & Enter the Grand Line
                </button>
              </div>
            </motion.section>
          )}

          {/* EPISODE 02 — LUFFY'S DREAM */}
          {episode === 2 && (
            <motion.section
              key="ep2"
              className="scene"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <img src="/images/ep2-luffy.png" alt="" className="scene-bg" />
              <div className="scene-vignette" />

              <div className="scene-content">
                <span className="episode-kicker">Episode 02 — Luffy&apos;s Dream</span>
                <h2 className="scene-heading">Captain&apos;s Introduction, Education & Voyage</h2>

                <div className="hero-split">
                  {/* Left: Luffy on Going Merry Artwork */}
                  <div>
                    <div className="anime-frame">
                      <img src="/images/ep2-luffy.png" alt="Luffy on the Going Merry at sunset" />
                    </div>
                    <div className="anime-dialogue" style={{ marginTop: '1rem' }}>
                      <div className="cinzel" style={{ color: 'var(--gold)', fontWeight: 900, fontSize: '0.82rem' }}>
                        👒 MONKEY D. LUFFY
                      </div>
                      <p style={{ fontSize: '0.92rem', marginTop: '0.2rem' }}>
                        &ldquo;Shishishi! Welcome aboard the Going Merry! Tap below and I&apos;ll stretch my arm to pull {PROFILE.name}&apos;s developer logbook into view!&rdquo;
                      </p>
                    </div>
                    {!luffyPulled && (
                      <button className="btn btn-crimson" style={{ width: '100%' }} onClick={handleLuffyStretch}>
                        Gomu Gomu no... Pull Logbook Into View!
                      </button>
                    )}
                  </div>

                  {/* Right: Pulled Section (Wanted Poster + Education + Internship) */}
                  <motion.div
                    initial={{ x: 140, opacity: 0.25 }}
                    animate={luffyPulled ? { x: 0, opacity: 1 } : { x: 40, opacity: 0.85 }}
                    transition={{ type: 'spring', stiffness: 90, damping: 14 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                  >
                    <div className="wanted-poster">
                      <div className="cinzel" style={{ fontSize: '1.9rem', fontWeight: 900, borderBottom: '2px solid #3b230e' }}>
                        WANTED
                      </div>
                      <img src="/images/ep2-luffy.png" alt="Navigator Bounty" />
                      <div className="cinzel" style={{ fontSize: '0.75rem', letterSpacing: '3px', fontWeight: 700 }}>
                        DEAD OR ALIVE
                      </div>
                      <div className="cinzel" style={{ fontSize: '1.05rem', fontWeight: 900, margin: '0.25rem 0' }}>
                        {PROFILE.name.toUpperCase()}
                      </div>
                      <div className="cinzel" style={{ color: '#9e1b24', fontWeight: 900, fontSize: '1.15rem' }}>
                        ฿ {bounty.toLocaleString()}
                      </div>
                    </div>

                    <div className="glass-panel">
                      <h3 className="cinzel" style={{ color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem' }}>
                        <BookOpen size={18} /> Education — {PROFILE.education.degree}
                      </h3>
                      <p style={{ color: '#cbd5e1', fontSize: '0.88rem', marginTop: '0.3rem' }}>
                        {PROFILE.education.details}
                      </p>
                    </div>

                    <div className="glass-panel">
                      <h3 className="cinzel" style={{ color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem' }}>
                        <Briefcase size={18} /> Internship — {PROFILE.internship.company} ({PROFILE.internship.role})
                      </h3>
                      <p style={{ color: '#cbd5e1', fontSize: '0.88rem', marginTop: '0.3rem' }}>
                        {PROFILE.internship.details}
                      </p>
                    </div>
                  </motion.div>
                </div>

                <button className="btn btn-gold" style={{ marginTop: '2rem' }} onClick={() => goToEpisode(3)}>
                  Next: Episode 03 — Nami&apos;s Treasure Map <ChevronRight size={18} />
                </button>
              </div>
            </motion.section>
          )}

          {/* EPISODE 03 — NAMI'S TREASURE MAP */}
          {episode === 3 && (
            <motion.section
              key="ep3"
              className="scene"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <img src="/images/ep3-nami.png" alt="" className="scene-bg" />
              <div className="scene-vignette" />

              <div className="scene-content">
                <span className="episode-kicker">Episode 03 — Nami&apos;s Treasure Map</span>
                <h2 className="scene-heading">Grand Line Treasure: {PROFILE.project.name}</h2>

                <div className="hero-split">
                  <div>
                    <div className="anime-frame">
                      <img src="/images/ep3-nami.png" alt="Nami holding treasure map at sunset" />
                    </div>
                    <div className="anime-dialogue" style={{ marginTop: '1rem' }}>
                      <div className="cinzel" style={{ color: 'var(--gold)', fontWeight: 900, fontSize: '0.82rem' }}>
                        🍊 NAMI (NAVIGATOR)
                      </div>
                      <p style={{ fontSize: '0.92rem', marginTop: '0.2rem' }}>
                        &ldquo;My Log Pose points straight to {PROFILE.project.name}! Open the treasure map to inspect its features and tech stack.&rdquo;
                      </p>
                    </div>
                  </div>

                  <div>
                    {!mapOpened ? (
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        onClick={handleOpenMap}
                        className="glass-panel"
                        style={{
                          textAlign: 'center',
                          padding: '3rem 2rem',
                          border: '2px dashed var(--gold)',
                          cursor: 'pointer',
                        }}
                      >
                        <h3 className="cinzel" style={{ fontSize: '1.4rem', color: 'var(--gold)' }}>
                          UNROLL NAMI&apos;S TREASURE MAP
                        </h3>
                        <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '0.4rem' }}>
                          Click to reveal the {PROFILE.project.name} project (+฿ 300M Bounty)
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="glass-panel"
                        style={{ border: '2px solid var(--gold)' }}
                      >
                        <span className="bounty-pill" style={{ marginBottom: '0.7rem' }}>
                          ✨ GRAND LINE TREASURE DISCOVERED
                        </span>
                        <h3 className="cinzel" style={{ fontSize: '2rem', color: 'var(--gold)' }}>
                          {PROFILE.project.name}
                        </h3>
                        <p style={{ color: '#e2e8f0', margin: '0.7rem 0 1.1rem' }}>
                          {PROFILE.project.description}
                        </p>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.4rem' }}>
                          {PROFILE.project.tech.map((t, i) => (
                            <span key={i} className="bounty-pill">{t}</span>
                          ))}
                        </div>
                        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                          <a href={PROFILE.project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-gold">
                            <GithubIcon size={16} /> Live / GitHub Project
                          </a>
                          <button className="btn btn-crimson" onClick={() => goToEpisode(4)}>
                            Episode 04: Zoro&apos;s Slash <ChevronRight size={18} />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* EPISODE 04 — ZORO'S THREE-SWORD STYLE */}
          {episode === 4 && (
            <motion.section
              key="ep4"
              className="scene"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <img src="/images/ep4-zoro.png" alt="" className="scene-bg" />
              <div className="scene-vignette" />

              <div className="scene-content">
                <span className="episode-kicker" style={{ color: 'var(--emerald)' }}>
                  Episode 04 — Zoro&apos;s Three-Sword Style
                </span>
                <h2 className="scene-heading">Haki Skills & Professional Contact</h2>

                <div className="hero-split" style={{ marginBottom: '1.5rem' }}>
                  <div className="anime-frame" style={{ borderColor: 'var(--emerald)' }}>
                    <img src="/images/ep4-zoro.png" alt="Zoro three-sword style green energy" />
                  </div>

                  <div>
                    <div className="anime-dialogue" style={{ borderLeftColor: 'var(--emerald)' }}>
                      <div className="cinzel" style={{ color: 'var(--emerald)', fontWeight: 900, fontSize: '0.82rem' }}>
                        ⚔️ RORONOA ZORO
                      </div>
                      <p style={{ fontSize: '0.92rem', marginTop: '0.2rem' }}>
                        &ldquo;Santoryu... Three-Sword Style! One slash for skills, one for Resume & GitHub, and one for direct contact.&rdquo;
                      </p>
                    </div>

                    {!zoroRevealed && (
                      <button
                        className="btn btn-crimson"
                        style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
                        onClick={handleZoroSlash}
                      >
                        ⚔️ Unleash Three-Sword Style Slash!
                      </button>
                    )}
                  </div>
                </div>

                {zoroRevealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ width: '100%' }}
                  >
                    <div className="grid-3" style={{ marginBottom: '1.4rem' }}>
                      {PROFILE.skills.map((skill, idx) => (
                        <div key={idx} className="glass-panel">
                          <span style={{ fontSize: '0.72rem', color: 'var(--emerald)', fontWeight: 700, textTransform: 'uppercase' }}>
                            {skill.category}
                          </span>
                          <h3 className="cinzel" style={{ color: 'var(--gold)', margin: '0.3rem 0', fontSize: '1.05rem' }}>
                            {skill.name}
                          </h3>
                          <div style={{ height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 4, marginTop: '0.5rem' }}>
                            <div style={{ width: skill.level, height: '100%', background: 'var(--emerald)', borderRadius: 4 }} />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="glass-panel" style={{ textAlign: 'center', borderColor: 'var(--emerald)' }}>
                      <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>
                        Resume, GitHub, LinkedIn, Phone & WhatsApp
                      </h3>
                      <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href={PROFILE.contact.resumeUrl} download className="btn btn-gold">
                          <FileDown size={16} /> Resume
                        </a>
                        <a href={PROFILE.contact.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                          <GithubIcon size={16} /> GitHub
                        </a>
                        <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
                          <LinkedinIcon size={16} /> LinkedIn
                        </a>
                        <a href={`tel:${PROFILE.contact.phone}`} className="btn btn-outline">
                          <Phone size={16} /> {PROFILE.contact.phone}
                        </a>
                        <a href={PROFILE.contact.whatsapp} target="_blank" rel="noreferrer" className="btn btn-crimson">
                          <MessageCircle size={16} /> WhatsApp
                        </a>
                        <a href={`mailto:${PROFILE.contact.email}`} className="btn btn-outline">
                          <Mail size={16} /> Email
                        </a>
                      </div>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '1.6rem' }}>
                      <button className="btn btn-gold" onClick={() => goToEpisode(5)}>
                        Next: Episode 05 — Chopper&apos;s Final Logbook <ChevronRight size={18} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.section>
          )}

          {/* EPISODE 05 — CHOPPER'S FINAL LOGBOOK */}
          {episode === 5 && (
            <motion.section
              key="ep5"
              className="scene"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <img src="/images/ep5-chopper.png" alt="" className="scene-bg" />
              <div className="scene-vignette" />

              <div className="scene-content">
                <span className="episode-kicker">Episode 05 — Chopper&apos;s Final Logbook</span>
                <h2 className="scene-heading">To Be Continued... With Your Crew</h2>

                <div className="hero-split">
                  <div className="anime-frame">
                    <img src="/images/ep5-chopper.png" alt="Chopper opening the final adventure logbook" />
                  </div>

                  <div className="glass-panel">
                    <div className="anime-dialogue">
                      <div className="cinzel" style={{ color: 'var(--gold)', fontWeight: 900, fontSize: '0.82rem' }}>
                        🦌 TONY TONY CHOPPER
                      </div>
                      <p style={{ fontSize: '0.94rem', marginTop: '0.2rem' }}>
                        &ldquo;You made it across the Grand Line! Here is the final logbook entry—let&apos;s set sail on your next big project together!&rdquo;
                      </p>
                    </div>

                    <p style={{ color: '#e2e8f0', marginBottom: '1.4rem', fontSize: '0.96rem' }}>
                      Thank you for exploring {PROFILE.name}&apos;s portfolio. Ready to collaborate or hire? Send a message anytime!
                    </p>

                    <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                      <a href={`mailto:${PROFILE.contact.email}`} className="btn btn-gold">
                        <Mail size={16} /> Contact Me
                      </a>
                      <button className="btn btn-outline" onClick={triggerEasterEgg}>
                        <Sparkles size={16} /> Crew Easter Egg
                      </button>
                      <button className="btn btn-outline" onClick={() => goToEpisode(1)}>
                        <RotateCcw size={16} /> Replay Adventure
                      </button>
                    </div>

                    {easterMsg && (
                      <p style={{ marginTop: '1rem', color: 'var(--gold)', fontSize: '0.9rem' }}>
                        {easterMsg}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}