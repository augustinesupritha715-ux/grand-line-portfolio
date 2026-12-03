import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Flag,
  BookOpen,
  Map,
  Swords,
  Anchor,
  Github,
  Linkedin,
  Mail,
  FileDown,
  Sparkles,
  FastForward,
  PhoneCall,
  Lock,
  Unlock,
} from 'lucide-react';

// ==========================================
// SOURCE OF TRUTH — EDIT YOUR DETAILS HERE
// ==========================================
const PROFILE = {
  name: "Augustine Supritha .L",
  title: "Full-Stack Developer & Grand Line Navigator",
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    details: "Focused on software engineering, web technologies, databases, and application design.",
  },
  internship: {
    company: "Zephyr",
    role: "Developer Intern",
    details: "Hands-on experience building real-world web features, collaborating in agile sprints, and writing clean, maintainable code.",
  },
  project: {
    name: "GLAMZI",
    tagline: "Featured Grand Line Treasure",
    description:
      "A modern, user-focused web platform designed with clean UI, responsive layouts, and smooth shopping/discovery flows.",
    tech: ["React", "JavaScript", "CSS3", "Vite", "Responsive UI"],
    githubUrl: "https://github.com/augustinesupritha715-ux", // Replace with GLAMZI repo link
    liveUrl: "#", // Replace with live URL when deployed
  },
  skills: [
    { name: "React & Vite", category: "Frontend Haki", level: "90%" },
    { name: "JavaScript (ES6+)", category: "Frontend Haki", level: "88%" },
    { name: "HTML5 & CSS3", category: "Frontend Haki", level: "92%" },
    { name: "Node.js & APIs", category: "Armament Backend", level: "80%" },
    { name: "SQL & Databases", category: "Armament Backend", level: "82%" },
    { name: "Git & GitHub", category: "Navigator Tools", level: "88%" },
  ],
  contact: {
    email: "augustinesupritha715@gmail.com",
    github: "https://github.com/augustinesupritha715-ux",
    linkedin: "#", // Add your LinkedIn URL here
    resumeUrl: "#", // Put your resume.pdf in /public and set "/resume.pdf"
  },
};

const EPISODES = [
  { id: 0, label: "EP 00: Signal" },
  { id: 1, label: "EP 01: Flag" },
  { id: 2, label: "EP 02: Dreamer" },
  { id: 3, label: "EP 03: GLAMZI" },
  { id: 4, label: "EP 04: 3-Sword" },
  { id: 5, label: "EP 05: Finale" },
];

const EASTER_EGGS = [
  "🍖 Luffy tried to eat your CSS Grid. He says it tastes like flexbox.",
  "🧭 Zoro was supposed to fix a bug in index.html, ended up in node_modules.",
  "💰 Nami calculated your developer value: Priceless (plus 300% interest).",
  "🦌 Chopper: 'Calling me a good developer doesn't make me happy, you idiot! ~♪'",
];

export default function App() {
  const [episode, setEpisode] = useState(0);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [bounty, setBounty] = useState(100000000);
  const [chestOpen, setChestOpen] = useState(false);
  const [slashed, setSlashed] = useState(false);
  const [easterMsg, setEasterMsg] = useState("");

  const goToEpisode = (ep) => {
    setRecruiterMode(false);
    setEpisode(ep);
    setBounty((prev) => Math.max(prev, (ep + 1) * 300000000));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerEasterEgg = () => {
    const random = EASTER_EGGS[Math.floor(Math.random() * EASTER_EGGS.length)];
    setEasterMsg(random);
    setBounty((prev) => prev + 50000000);
  };

  return (
    <div>
      {/* Subtle storm lightning on prologue/flag */}
      {(episode === 0 || episode === 1) && !recruiterMode && (
        <div className="lightning-overlay" />
      )}

      {/* Permanent HUD Navigation */}
      <nav className="hud-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <span
            className="cinzel"
            style={{ color: 'var(--gold)', fontWeight: 900, cursor: 'pointer' }}
            onClick={() => goToEpisode(0)}
          >
            ⚓ THE GRAND LINE
          </span>
          <span className="bounty-badge">
            ฿ {bounty.toLocaleString()}
          </span>
        </div>

        {/* Interactive Island Map */}
        {!recruiterMode && (
          <div className="island-nav">
            {EPISODES.map((ep) => (
              <button
                key={ep.id}
                className={`island-pill ${episode === ep.id ? 'active' : ''}`}
                onClick={() => goToEpisode(ep.id)}
              >
                {ep.label}
              </button>
            ))}
          </div>
        )}

        {/* Permanent Skip for Recruiters */}
        <button
          className="btn btn-outline"
          style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
          onClick={() => setRecruiterMode(!recruiterMode)}
        >
          <FastForward size={15} />
          {recruiterMode ? "Return to Adventure" : "Skip the Adventure"}
        </button>
      </nav>

      {/* ==========================================
          RECRUITER QUICK-VIEW MODE
         ========================================== */}
      {recruiterMode ? (
        <main className="scene" style={{ alignItems: 'stretch', maxWidth: 1050, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h1 className="cinzel" style={{ fontSize: '2.5rem', color: 'var(--gold)' }}>
              {PROFILE.name}
            </h1>
            <p style={{ color: '#cbd5e1' }}>{PROFILE.title}</p>
          </div>

          <div className="grid-2" style={{ marginBottom: '2rem' }}>
            <div className="glass-card">
              <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '0.6rem' }}>
                Education
              </h3>
              <p><strong>{PROFILE.education.degree}</strong></p>
              <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '0.4rem' }}>
                {PROFILE.education.details}
              </p>
            </div>
            <div className="glass-card">
              <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '0.6rem' }}>
                Internship Experience
              </h3>
              <p><strong>{PROFILE.internship.role} — {PROFILE.internship.company}</strong></p>
              <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '0.4rem' }}>
                {PROFILE.internship.details}
              </p>
            </div>
          </div>

          <div className="glass-card" style={{ marginBottom: '2rem' }}>
            <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '0.6rem' }}>
              Featured Project: {PROFILE.project.name}
            </h3>
            <p style={{ color: '#cbd5e1', marginBottom: '0.8rem' }}>{PROFILE.project.description}</p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              {PROFILE.project.tech.map((t, i) => (
                <span key={i} className="bounty-badge">{t}</span>
              ))}
            </div>
            <a href={PROFILE.project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-gold">
              <Github size={16} /> View Project
            </a>
          </div>

          <div className="glass-card" style={{ marginBottom: '2rem' }}>
            <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '0.8rem' }}>
              Technical Skills
            </h3>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {PROFILE.skills.map((s, i) => (
                <span key={i} className="bounty-badge">{s.name}</span>
              ))}
            </div>
          </div>

          <div className="glass-card" style={{ textAlign: 'center' }}>
            <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>
              Contact & Resume
            </h3>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={`mailto:${PROFILE.contact.email}`} className="btn btn-crimson"><Mail size={16} /> Email</a>
              <a href={PROFILE.contact.github} target="_blank" rel="noreferrer" className="btn btn-outline"><Github size={16} /> GitHub</a>
              <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline"><Linkedin size={16} /> LinkedIn</a>
              <a href={PROFILE.contact.resumeUrl} download className="btn btn-gold"><FileDown size={16} /> Download Resume</a>
            </div>
          </div>
        </main>
      ) : (
        /* ==========================================
           CINEMATIC 5-EPISODE ANIME MOVIE EXPERIENCE
           ========================================== */
        <AnimatePresence mode="wait">
          {/* EPISODE 00 — THE MYSTERIOUS TRANSMISSION */}
          {episode === 0 && (
            <motion.section
              key="ep0"
              className="scene"
              style={{ background: 'radial-gradient(circle, #0d1326, #02040a)', textAlign: 'center' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.7 }}
            >
              <motion.div
                animate={{ rotate: [-6, 6, -6] }}
                transition={{ repeat: Infinity, duration: 0.5 }}
                style={{ color: 'var(--gold)', marginBottom: '1rem' }}
              >
                <PhoneCall size={52} />
              </motion.div>
              <p style={{ color: 'var(--crimson)', letterSpacing: '4px', fontSize: '0.85rem', fontWeight: 700 }}>
                PURU PURU PURU... *KACHA*
              </p>
              <h1 className="glitch" style={{ fontSize: 'clamp(1.8rem, 5vw, 3.4rem)', margin: '1.2rem 0' }}>
                A NEW DEVELOPER HAS ENTERED THE GRAND LINE...
              </h1>
              <p style={{ color: '#94a3b8', maxWidth: 540, marginBottom: '2.2rem' }}>
                Incoming encrypted transmission detected from the New World.
                Subject identified: <strong style={{ color: 'var(--gold)' }}>{PROFILE.name}</strong>.
              </p>
              <button className="btn btn-crimson" onClick={() => goToEpisode(1)}>
                <Sparkles size={18} /> Answer Transmission
              </button>
            </motion.section>
          )}

          {/* EPISODE 01 — THE PIRATE FLAG (CURTAIN SPLIT TRANSITION) */}
          {episode === 1 && (
            <motion.section
              key="ep1"
              className="scene"
              style={{ background: 'radial-gradient(circle at top, #182848, #050a18)', textAlign: 'center' }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p style={{ color: 'var(--gold)', letterSpacing: '3px', fontSize: '0.85rem' }}>
                EPISODE 01 — THE PIRATE FLAG
              </p>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                style={{
                  margin: '2rem 0',
                  padding: '2.5rem 3.5rem',
                  background: 'var(--pirate-black)',
                  border: '4px solid var(--gold)',
                  borderRadius: '8px',
                  boxShadow: '0 0 50px rgba(245, 197, 24, 0.25)',
                }}
              >
                <Flag size={64} color="#f5c518" style={{ marginBottom: '0.8rem' }} />
                <h2 className="cinzel" style={{ fontSize: '2rem', color: '#fff' }}>
                  {PROFILE.name.toUpperCase()}
                </h2>
                <p style={{ color: 'var(--gold)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                  {PROFILE.title}
                </p>
              </motion.div>
              <button className="btn btn-gold" onClick={() => goToEpisode(2)}>
                <Compass size={18} /> Tear Open the Flag & Set Sail
              </button>
            </motion.section>
          )}

          {/* EPISODE 02 — THE DREAMER (LUFFY + WANTED POSTER + LOGBOOK) */}
          {episode === 2 && (
            <motion.section
              key="ep2"
              className="scene"
              style={{ background: 'linear-gradient(180deg, #0c1836, #071024)' }}
              initial={{ x: '100vw', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100vw', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 65, damping: 14 }}
            >
              <p style={{ color: 'var(--gold)', letterSpacing: '3px', fontSize: '0.85rem' }}>
                EPISODE 02 — THE DREAMER
              </p>
              <h2 className="cinzel" style={{ fontSize: '2.2rem', margin: '0.5rem 0 1.5rem', textAlign: 'center' }}>
                Captain&apos;s Logbook & Bounty
              </h2>

              <div className="dialogue-box">
                <div className="dialogue-speaker">👒 LUFFY (CRASHING INTO THE SCENE)</div>
                <p>
                  &ldquo;WAIT! You&apos;re a Full-Stack Developer?! So... you can build the entire ship?!
                  Can you build me a MEAT WEBSITE?!&rdquo;
                </p>
              </div>

              <div className="grid-2" style={{ marginTop: '1.8rem', alignItems: 'center' }}>
                {/* Wanted Poster */}
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <motion.div whileHover={{ rotate: 0, scale: 1.03 }} className="wanted-poster" style={{ rotate: '-2deg' }}>
                    <div className="cinzel" style={{ fontSize: '2rem', fontWeight: 900, borderBottom: '2px solid var(--ink)' }}>
                      WANTED
                    </div>
                    <div className="wanted-photo">
                      <Anchor size={36} />
                      <span className="cinzel" style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
                        CAPTAIN PHOTO
                      </span>
                    </div>
                    <div className="cinzel" style={{ fontSize: '0.8rem', letterSpacing: '3px' }}>DEAD OR ALIVE</div>
                    <div className="cinzel" style={{ fontSize: '1.35rem', fontWeight: 900, margin: '0.3rem 0' }}>
                      {PROFILE.name.toUpperCase()}
                    </div>
                    <div className="cinzel" style={{ color: 'var(--crimson)', fontWeight: 900, fontSize: '1.15rem' }}>
                      ฿ {bounty.toLocaleString()}
                    </div>
                  </motion.div>
                </div>

                {/* Captain's Logbook */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <div className="glass-card">
                    <h3 className="cinzel" style={{ color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <BookOpen size={18} /> Education
                    </h3>
                    <p style={{ fontWeight: 600, marginTop: '0.5rem' }}>{PROFILE.education.degree}</p>
                    <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                      {PROFILE.education.details}
                    </p>
                  </div>

                  <div className="glass-card">
                    <h3 className="cinzel" style={{ color: 'var(--gold)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Compass size={18} /> Internship — {PROFILE.internship.company}
                    </h3>
                    <p style={{ fontWeight: 600, marginTop: '0.5rem' }}>{PROFILE.internship.role}</p>
                    <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                      {PROFILE.internship.details}
                    </p>
                  </div>
                </div>
              </div>

              <button className="btn btn-gold" style={{ marginTop: '2.5rem' }} onClick={() => goToEpisode(3)}>
                 Follow Nami&apos;s Treasure Map →
              </button>
            </motion.section>
          )}

          {/* EPISODE 03 — THE LOST TREASURE (NAMI + GLAMZI CHEST) */}
          {episode === 3 && (
            <motion.section
              key="ep3"
              className="scene"
              style={{ background: 'radial-gradient(circle at center, #1b2a4a, #050a18)' }}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.55 }}
            >
              <p style={{ color: 'var(--gold)', letterSpacing: '3px', fontSize: '0.85rem' }}>
                EPISODE 03 — THE LOST TREASURE
              </p>
              <h2 className="cinzel" style={{ fontSize: '2.2rem', margin: '0.5rem 0 1.2rem', textAlign: 'center' }}>
                The Map Leads to {PROFILE.project.name}
              </h2>

              <div className="dialogue-box">
                <div className="dialogue-speaker">🍊 NAMI (UNFOLDING THE MAP)</div>
                <p>
                  &ldquo;Wait! Before we celebrate the treasure, show me its value! Click the chest to inspect GLAMZI.&rdquo;
                </p>
              </div>

              {!chestOpen ? (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setChestOpen(true);
                    setBounty((prev) => prev + 250000000);
                  }}
                  className="glass-card"
                  style={{
                    marginTop: '2rem',
                    padding: '3rem',
                    textAlign: 'center',
                    cursor: 'pointer',
                    border: '2px dashed var(--gold)',
                    maxWidth: 460,
                  }}
                >
                  <Lock size={48} color="#f5c518" style={{ marginBottom: '1rem' }} />
                  <h3 className="cinzel" style={{ color: 'var(--gold)' }}>LOCKED TREASURE CHEST</h3>
                  <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                    Click to unlock the {PROFILE.project.name} Project Showcase (+฿ 250M Bounty)
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="glass-card"
                  style={{
                    marginTop: '2rem',
                    maxWidth: 720,
                    border: '2px solid var(--gold)',
                    boxShadow: '0 0 40px rgba(245, 197, 24, 0.2)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--emerald)', marginBottom: '0.5rem' }}>
                    <Unlock size={20} /> <strong>TREASURE UNLOCKED</strong>
                  </div>
                  <h3 className="cinzel" style={{ fontSize: '1.9rem', color: 'var(--gold)' }}>
                    {PROFILE.project.name}
                  </h3>
                  <p style={{ color: '#cbd5e1', margin: '0.8rem 0 1.2rem' }}>
                    {PROFILE.project.description}
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                    {PROFILE.project.tech.map((t, i) => (
                      <span key={i} className="bounty-badge">{t}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <a href={PROFILE.project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-gold">
                      <Github size={16} /> View Code
                    </a>
                    <button className="btn btn-crimson" onClick={() => goToEpisode(4)}>
                      <Swords size={16} /> Next Episode: The 3-Sword Mystery →
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.section>
          )}

          {/* EPISODE 04 — THE THREE-SWORD MYSTERY (ZORO + SKILLS + CONTACT) */}
          {episode === 4 && (
            <motion.section
              key="ep4"
              className="scene"
              style={{ background: 'linear-gradient(160deg, #071b16, #050a18)' }}
              initial={{ opacity: 0, rotate: -2 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p style={{ color: 'var(--emerald)', letterSpacing: '3px', fontSize: '0.85rem' }}>
                EPISODE 04 — THE THREE-SWORD MYSTERY
              </p>
              <h2 className="cinzel" style={{ fontSize: '2.2rem', margin: '0.5rem 0 1.2rem', textAlign: 'center' }}>
                Skills & Contact Details
              </h2>

              <div className="dialogue-box" style={{ borderLeftColor: 'var(--emerald)' }}>
                <div className="dialogue-speaker" style={{ color: 'var(--emerald)' }}>
                  ⚔️ ZORO (WALKED IN FROM THE WRONG DIRECTION)
                </div>
                <p>
                  &ldquo;Oi... where am I? I was looking for the kitchen. Wait—is this the contact page?
                  Fine, let me slice these panels open.&rdquo;
                </p>
              </div>

              {!slashed ? (
                <button
                  className="btn btn-crimson"
                  style={{ marginTop: '2rem', padding: '1rem 2rem', fontSize: '1rem' }}
                  onClick={() => {
                    setSlashed(true);
                    setBounty((prev) => prev + 300000000);
                  }}
                >
                  <Swords size={20} /> Unleash Three-Sword Style!
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ width: '100%', maxWidth: 1050, marginTop: '1.5rem' }}
                >
                  <div className="slash-line" />
                  <div className="grid-3" style={{ margin: '1.5rem 0' }}>
                    {PROFILE.skills.map((skill, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ x: idx % 2 === 0 ? -40 : 40, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: idx * 0.08 }}
                        className="glass-card"
                      >
                        <span style={{ fontSize: '0.75rem', color: 'var(--emerald)', fontWeight: 700 }}>
                          {skill.category}
                        </span>
                        <h3 className="cinzel" style={{ color: 'var(--gold)', margin: '0.3rem 0' }}>
                          {skill.name}
                        </h3>
                        <div style={{ height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 4, marginTop: '0.6rem' }}>
                          <div style={{ width: skill.level, height: '100%', background: 'var(--emerald)', borderRadius: 4 }} />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="slash-line" />

                  {/* Contact Panel */}
                  <div className="glass-card" style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <h3 className="cinzel" style={{ color: 'var(--gold)', marginBottom: '1rem' }}>
                      Direct Den Den Mushi Channels
                    </h3>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                      <a href={`mailto:${PROFILE.contact.email}`} className="btn btn-crimson">
                        <Mail size={16} /> {PROFILE.contact.email}
                      </a>
                      <a href={PROFILE.contact.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                        <Github size={16} /> GitHub
                      </a>
                      <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline">
                        <Linkedin size={16} /> LinkedIn
                      </a>
                      <a href={PROFILE.contact.resumeUrl} download className="btn btn-gold">
                        <FileDown size={16} /> Resume
                      </a>
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <button className="btn btn-gold" onClick={() => goToEpisode(5)}>
                      Proceed to Episode 05: The Final Logbook →
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.section>
          )}

          {/* EPISODE 05 — THE FINAL LOGBOOK (CHOPPER + SUNSET FINALE) */}
          {episode === 5 && (
            <motion.section
              key="ep5"
              className="scene"
              style={{ background: 'linear-gradient(180deg, #1b122c, #4a1d1f, #0c1836)', textAlign: 'center' }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p style={{ color: 'var(--gold)', letterSpacing: '3px', fontSize: '0.85rem' }}>
                EPISODE 05 — THE FINAL LOGBOOK
              </p>
              <h2 className="cinzel" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', margin: '0.6rem 0 1.2rem' }}>
                To Be Continued... With Your Team
              </h2>

              <div className="dialogue-box">
                <div className="dialogue-speaker">🦌 CHOPPER (TEARS OF JOY)</div>
                <p>
                  &ldquo;YOU DID IT!! YOU COMPLETED THE GRAND LINE!
                  {PROFILE.name} is ready to join your crew and build something unforgettable!&rdquo;
                </p>
              </div>

              <div className="glass-card" style={{ maxWidth: 640, marginTop: '1.5rem' }}>
                <p style={{ color: '#e2e8f0', marginBottom: '1.5rem' }}>
                  Thank you for sailing through my portfolio. Whether you&apos;re hiring a developer,
                  looking for a collaborator, or want to talk about web engineering, my Den Den Mushi is always open.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <a href={`mailto:${PROFILE.contact.email}`} className="btn btn-gold">
                    <Mail size={16} /> Let&apos;s Work Together
                  </a>
                  <button className="btn btn-outline" onClick={triggerEasterEgg}>
                    <Sparkles size={16} /> Secret Easter Egg
                  </button>
                </div>
                {easterMsg && (
                  <p style={{ marginTop: '1rem', color: 'var(--gold)', fontSize: '0.9rem' }}>
                    {easterMsg}
                  </p>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}