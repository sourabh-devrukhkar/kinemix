'use client';

import { useMemo, useState } from 'react';

const domains = [
  { slug: 'mechanical-systems', icon: '⚙', title: 'Mechanical systems', tags: 'CAD · mechanisms · manufacturing', desc: 'Design the structures, motion and mechanisms that make machines move.' },
  { slug: 'electronics', icon: '⌁', title: 'Electronics', tags: 'Analog · digital · PCB design', desc: 'Understand circuits, signals, power and the hardware behind intelligent devices.' },
  { slug: 'embedded-systems', icon: '▦', title: 'Embedded systems', tags: 'Arduino · ESP32 · STM32', desc: 'Bring hardware to life with microcontrollers, firmware and connected devices.' },
  { slug: 'robotics', icon: '◎', title: 'Robotics', tags: 'Kinematics · ROS · motion', desc: 'Explore robot arms, mobile robots, navigation and intelligent machines.' },
  { slug: 'control-automation', icon: '∿', title: 'Control & automation', tags: 'PID · PLC · SCADA', desc: 'Model, control and automate dynamic systems with confidence.' },
  { slug: 'programming-ai', icon: '⌘', title: 'Programming & AI', tags: 'C++ · Python · computer vision', desc: 'Build the software and intelligence that connect machines to decisions.' },
  { slug: 'sensors-instrumentation', icon: '◈', title: 'Sensors & instrumentation', tags: 'Measurement · actuators · signals', desc: 'Give machines the ability to sense, measure and respond to the world.' },
  { slug: 'simulation-digital-twins', icon: '⬡', title: 'Simulation & digital twins', tags: 'MATLAB · Simulink · Gazebo', desc: 'Test ideas virtually, visualize behaviour and learn before you build.' },
  { slug: 'manufacturing-prototyping', icon: '✣', title: 'Manufacturing & prototyping', tags: '3D printing · CNC · fabrication', desc: 'Turn concepts into physical prototypes and practical engineering solutions.' },
];

const tracks = [
  { n: '01', title: 'Start with the fundamentals', desc: 'Build a strong base in mechanics, circuits, coding and engineering mathematics.', label: 'FOUNDATION' },
  { n: '02', title: 'Connect the disciplines', desc: 'Combine sensors, actuators, embedded code and control into working systems.', label: 'INTEGRATION' },
  { n: '03', title: 'Build something real', desc: 'Use guided projects, simulations and community feedback to bring ideas to life.', label: 'MAKING' },
];

export default function Home() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All domains');
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(() => domains.filter(d => `${d.title} ${d.tags} ${d.desc}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <main>
      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label="Kinemix home"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#domains" onClick={() => setMenuOpen(false)}>Explore</a>
          <a href="/learning" onClick={() => setMenuOpen(false)}>Learning Hub</a>
          <a href="/knowledge" onClick={() => setMenuOpen(false)}>Knowledge Library</a>
          <a href="#pathways" onClick={() => setMenuOpen(false)}>Learning paths</a>
          <a href="#lab" onClick={() => setMenuOpen(false)}>The lab</a>
          <a href="#community" onClick={() => setMenuOpen(false)}>Community</a>
        </nav>
        <a className="nav-cta" href="#mentor">Meet KIN <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> THE OPEN MECHATRONICS ECOSYSTEM</div>
          <h1>Make ideas<br /><em>move.</em></h1>
          <p className="hero-sub">A place to understand the systems, build the machines and meet the people shaping what comes next.</p>
          <div className="hero-actions"><a className="btn primary" href="#domains">Explore the ecosystem <span>↗</span></a><a className="text-link" href="#pathways">Find your starting point <span>↓</span></a></div>
          <div className="hero-note"><span className="note-line" /> BUILT FOR THE CURIOUS. OPEN TO EVERYONE.</div>
        </div>
        <div className="hero-art" aria-label="Abstract technical illustration of a robotic mechanism">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="crosshair cross-a">+</div><div className="crosshair cross-b">+</div>
          <div className="core"><div className="core-inner"><span>KM</span><small>SYS / 001</small></div></div>
          <div className="orbit-label label-top">KINEMATIC SYSTEMS <b>01</b></div>
          <div className="orbit-label label-bottom"><b>●</b> SIGNAL / MOTION / CONTROL</div>
          <div className="coordinate">X 04.82<br />Y 12.06<br />Z 08.31</div>
        </div>
        <div className="hero-bottom"><span>01 / EXPLORE</span><span>MECHANICS × ELECTRONICS × INTELLIGENCE</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="intro section-pad">
        <div className="section-kicker">01 — THE BIG PICTURE</div>
        <div className="intro-content"><h2>Engineering doesn't<br />happen in <em>silos.</em></h2><div><p>Mechatronics lives where disciplines meet. KINEMIX brings those disciplines together in one open space to learn, experiment, share and create.</p><a className="arrow-link" href="#domains">Explore the disciplines <span>↗</span></a></div></div>
        <div className="discipline-strip"><span>MECHANICS</span><b>+</b><span>ELECTRONICS</span><b>+</b><span>COMPUTING</span><b>+</b><span>CONTROL</span><b>=</b><strong>MECHATRONICS</strong></div>
      </section>

      <section className="domains section-pad" id="domains">
        <div className="section-head"><div><div className="section-kicker">02 — THE KNOWLEDGE MAP</div><h2>Explore the <em>system.</em></h2></div><p>Follow a single interest or connect the dots across the entire engineering stack.</p></div>
        <div className="domain-toolbar"><label className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search a domain, tool or topic..." /></label><span className="result-count">{filtered.length.toString().padStart(2, '0')} DOMAINS</span></div>
        <div className="domain-grid">{filtered.map((d, i) => <article className="domain-card" key={d.title}><div className="domain-card-top"><span className="domain-icon">{d.icon}</span><span className="domain-number">D / {(i + 1).toString().padStart(2, '0')}</span></div><h3>{d.title}</h3><div className="domain-tags">{d.tags}</div><p>{d.desc}</p><a href={`/domains/${d.slug}`} aria-label={`Explore ${d.title}`}>Explore domain <span>↗</span></a></article>)}</div>
        {filtered.length === 0 && <div className="empty-state">No matching domains yet. Try another keyword.</div>}
        <div className="domain-foot"><span>MORE CONNECTIONS. MORE POSSIBILITIES.</span><span>THE MAP IS ALWAYS EXPANDING ↗</span></div>
      </section>

      <section className="mentor section-pad" id="mentor">
        <div className="mentor-visual"><div className="mentor-ring ring-a"/><div className="mentor-ring ring-b"/><div className="mentor-orb"><span>K</span><i>✳</i></div><div className="mentor-status"><span className="pulse"/> KIN IS ON STANDBY</div><div className="mentor-code">KN / AI<br/>MENTOR MODULE<br/>BUILD 0.1</div></div>
        <div className="mentor-copy"><div className="section-kicker">03 — YOUR ENGINEERING COMPANION</div><div className="kin-label">MEET <b>KIN</b> <span>AI MENTOR</span></div><h2>Curiosity has<br />a new <em>co-pilot.</em></h2><p>Stuck on a circuit? Exploring robot kinematics? KIN is being built to help you break down complex ideas, reason through problems and take your next step.</p><div className="mentor-capabilities"><span>CONCEPT EXPLAINER</span><span>PROJECT GUIDE</span><span>CODE COMPANION</span><span>DEBUGGING PARTNER</span></div><a className="btn outline" href="mailto:hello@kinemix.in?subject=KIN%20AI%20Mentor">Get notified about KIN <span>↗</span></a><small className="prototype-note">AI mentor integration is planned for a later build milestone.</small></div>
      </section>

      <section className="pathways section-pad" id="pathways"><div className="section-head"><div><div className="section-kicker">04 — FIND YOUR MOMENTUM</div><h2>Learn it. Link it.<br /><em>Make it.</em></h2></div><p>No fixed starting line. Choose a path that matches where you are today.</p></div><div className="path-list">{tracks.map(t => <article className="path-row" key={t.n}><span className="path-num">{t.n}</span><div><span className="path-label">{t.label}</span><h3>{t.title}</h3><p>{t.desc}</p></div><span className="path-arrow">↗</span></article>)}</div></section>

      <section className="lab section-pad" id="lab"><div className="section-kicker">05 — BEYOND THE SCREEN</div><div className="lab-content"><div><h2>Test the theory.<br /><em>Feel the motion.</em></h2><p>A growing playground for engineering intuition: simulations, interactive experiments, challenges and small wins that make complex systems click.</p><a className="btn primary" href="mailto:hello@kinemix.in?subject=Kinemix%20Lab">Follow the lab build <span>↗</span></a></div><div className="lab-panel"><div className="panel-top"><span>SIM / 0001</span><span>DC MOTOR RESPONSE</span><span className="live-dot">● CONCEPT</span></div><div className="wave"><svg viewBox="0 0 520 190" role="img" aria-label="Illustrative motor response waveform"><path d="M0 35H520 M0 80H520 M0 125H520 M0 170H520" stroke="rgba(130,190,190,.16)" strokeDasharray="3 6"/><path d="M0 160 C30 160 38 24 78 24 S125 105 170 105 S220 67 265 67 S315 90 360 90 S410 79 455 79 S490 82 520 82" fill="none" stroke="#7ce4cf" strokeWidth="2.5"/><path d="M0 160 C30 160 38 24 78 24 S125 105 170 105 S220 67 265 67 S315 90 360 90 S410 79 455 79 S490 82 520 82 L520 190 L0 190Z" fill="url(#fade)" opacity=".18"/><defs><linearGradient id="fade" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#7ce4cf"/><stop offset="1" stopColor="#7ce4cf" stopOpacity="0"/></linearGradient></defs></svg></div><div className="panel-bottom"><span>RESPONSE / RPM</span><span>TIME →</span></div><div className="lab-readouts"><div><small>INPUT</small><b>12.0 <i>V</i></b></div><div><small>SETPOINT</small><b>1500 <i>RPM</i></b></div><div><small>CONTROL</small><b>PID <i>LOOP</i></b></div></div></div></div></section>

      <section className="community section-pad" id="community"><div className="community-mark">↗</div><div className="section-kicker">06 — BETTER, TOGETHER</div><h2>Build with people<br />who <em>get it.</em></h2><p>Share what you're making. Find collaborators. Ask better questions. Turn a solo experiment into a shared breakthrough.</p><a className="btn outline" href="mailto:hello@kinemix.in?subject=Join%20the%20Kinemix%20community">Join the early community <span>↗</span></a><div className="community-meta"><span>OPEN KNOWLEDGE</span><span>SHARED PROGRESS</span><span>REAL-WORLD CURIOSITY</span></div></section>

      <footer className="footer"><div className="footer-main"><a className="brand" href="#top"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></a><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><a className="footer-mail" href="mailto:hello@kinemix.in">hello@kinemix.in ↗</a></div><div className="footer-bottom"><span>© 2026 KINEMIX · EARLY BUILD</span><span>MADE FOR THE LOVE OF MAKING THINGS MOVE.</span><a href="#top">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}
