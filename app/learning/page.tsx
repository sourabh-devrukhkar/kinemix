import Link from 'next/link';
import { domains } from '../../lib/domains';

const paths = [
  { number: '01', level: 'FOUNDATION', title: 'Build your engineering foundations', description: 'Start with mechanics, circuits, programming and the mathematics that connects them.', tags: 'Beginner · Guided route' },
  { number: '02', level: 'INTEGRATION', title: 'Connect the disciplines', description: 'Bring sensors, actuators, embedded systems and control together in working systems.', tags: 'Intermediate · Systems thinking' },
  { number: '03', level: 'MAKING', title: 'Learn by building', description: 'Turn concepts into prototypes through practical briefs, experiments and design iterations.', tags: 'All levels · Project-led' },
];

export default function LearningHubPage() {
  return (
    <main className="learning-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links learning-nav">
          <Link href="/">Home</Link><Link href="/knowledge">Knowledge Library</Link><Link href="#domains">Domains</Link><Link href="/learning/pathways">Cross-domain pathways</Link><Link href="#approach">How to learn</Link>
        </nav>
        <Link className="nav-cta" href="/#mentor">Meet KIN <span>↗</span></Link>
      </header>

      <section className="learning-hero">
        <div className="learning-hero-grid" />
        <div className="learning-hero-copy">
          <div className="section-kicker"><span className="learning-pulse" /> KINEMIX / LEARNING HUB</div>
          <h1>Learn deeply.<br/><em>Build boldly.</em></h1>
          <p>A connected engineering academy for curious minds — from first principles to advanced systems, research and real-world projects.</p>
          <div className="learning-actions"><Link className="btn primary" href="#domains">Explore domains <span>↘</span></Link><Link className="btn outline" href="/lessons/EL-M01-C01-L01">Try the pilot lesson <span>↗</span></Link></div>
          <div className="learning-proof"><span>01 / UNDERSTAND</span><span>02 / EXPERIMENT</span><span>03 / CREATE</span></div>
        </div>
        <div className="learning-orbit-art" aria-label="Abstract engineering learning illustration">
          <div className="learning-orbit orbit-a"/><div className="learning-orbit orbit-b"/><div className="learning-orbit orbit-c"/>
          <div className="learning-core"><b>KM</b><span>LEARN / BUILD / REPEAT</span></div>
          <span className="learning-coordinate coord-a">SYSTEMS<br/>THINKING / 001</span><span className="learning-coordinate coord-b">MECHANICS × INTELLIGENCE</span>
        </div>
      </section>

      <section className="learning-intro section-pad" id="approach">
        <div className="section-kicker">01 — A CONNECTED WAY TO LEARN</div>
        <div className="learning-intro-grid"><h2>Go beyond<br/><em>the syllabus.</em></h2><p>Build understanding step by step, connect ideas across engineering disciplines, and put knowledge to work. KINEMIX combines structured study with practical exploration.</p></div>
        <div className="learning-pillars">
          <article><span>01</span><b>Understand the why</b><p>Clear explanations, first principles and worked examples.</p></article>
          <article><span>02</span><b>Explore the how</b><p>Diagrams, demonstrations, tools and interactive practice.</p></article>
          <article><span>03</span><b>Make it real</b><p>Engineering challenges and projects that connect concepts.</p></article>
        </div>
      </section>

      <section className="learning-domains section-pad" id="domains">
        <div className="section-head"><div><div className="section-kicker">02 — THE KNOWLEDGE MAP</div><h2>Choose your<br/><em>starting point.</em></h2></div><p>Nine connected disciplines form the learning landscape. Explore one deeply or move between them as your interests grow.</p></div>
        <div className="learning-domain-grid">
          {domains.map((domain, index) => <Link className="learning-domain-card" href={`/domains/${domain.slug}`} key={domain.slug}>
            <div className="learning-domain-top"><span>{domain.icon}</span><small>DOMAIN / {String(index + 1).padStart(2, '0')}</small></div>
            <h3>{domain.title}</h3><div className="learning-domain-tags">{domain.tags}</div><p>{domain.desc}</p><b>Explore domain <span>↗</span></b>
          </Link>)}
        </div>
      </section>

      <section className="learning-paths section-pad" id="paths">
        <div className="section-head"><div><div className="section-kicker">03 — FIND YOUR MOMENTUM</div><h2>Three ways to<br/><em>move forward.</em></h2></div><p>Use these broad routes to orient your learning. Detailed curricula and lesson sequences will be added in subsequent releases.</p></div>
        <div className="learning-path-grid">{paths.map((path) => <article key={path.number}><span className="learning-path-number">{path.number}</span><small>{path.level}</small><h3>{path.title}</h3><p>{path.description}</p><div>{path.tags}</div></article>)}</div>
      </section>

      <section className="learning-paths section-pad learning-cross-domain">
        <div className="section-head"><div><div className="section-kicker">04 — CONNECTED ENGINEERING ROUTES</div><h2>Explore cross-domain<br/><em>pathways.</em></h2></div><p>Discover eight interdisciplinary pathway concepts that connect the nine KINEMIX engineering domains.</p></div>
        <div className="learning-path-grid">
          <article><span className="learning-path-number">08</span><small>PATHWAY CONCEPTS</small><h3>Eight connected routes</h3><p>Explore robotics, smart manufacturing, embedded systems, AI, IoT, control and more.</p><div><Link href="/learning/pathways">Explore all pathways ↗</Link></div></article>
          <article><span className="learning-path-number">09</span><small>ENGINEERING DOMAINS</small><h3>One connected ecosystem</h3><p>Move between disciplines and understand how mechanical, electronic and intelligent systems interact.</p><div><Link href="/knowledge/curriculum">View master curriculum ↗</Link></div></article>
          <article><span className="learning-path-number">DRAFT</span><small>TRANSPARENT PROGRESS</small><h3>Sequences under development</h3><p>Pathway concepts are visible now; detailed chapter sequences will be published after review.</p><div><Link href="/learning/pathways">View pathway status ↗</Link></div></article>
        </div>
      </section>

      <section className="learning-library-connect section-pad">
        <div className="section-head"><div><div className="section-kicker">05 — KNOWLEDGE TO PRACTICE</div><h2>Move between<br/><em>learning resources.</em></h2></div><p>Connect interdisciplinary pathways with domain knowledge, the master curriculum, articles and guided lessons.</p></div>
        <div className="learning-library-grid">
          <Link href="/learning/pathways"><span>01 / CROSS-DOMAIN</span><h3>Learning pathways</h3><p>Explore eight interdisciplinary routes across KINEMIX domains.</p><b>Explore pathways ↗</b></Link>
          <Link href="/knowledge"><span>02 / REFERENCE</span><h3>Knowledge Library</h3><p>Browse nine domain collections and six shared foundation libraries.</p><b>Browse knowledge ↗</b></Link>
          <Link href="/knowledge/curriculum"><span>03 / STRUCTURE</span><h3>Master curriculum</h3><p>Explore the curriculum inventory and its recorded chapter outlines.</p><b>View curriculum ↗</b></Link>
          <Link href="/lessons/EL-M01-C01-L01"><span>04 / GUIDED STUDY</span><h3>Pilot lesson</h3><p>Open the available Electronics lesson and its guided learning experience.</p><b>Start lesson ↗</b></Link>
        </div>
      </section>
      <section className="learning-kin section-pad">
        <div className="learning-kin-symbol"><span>K</span><i>✳</i></div>
        <div><div className="section-kicker">04 — YOUR ENGINEERING COMPANION</div><h2>Meet <em>KIN.</em></h2><p>Your future AI learning companion is being developed to help unpack complex ideas, guide project thinking and support your engineering journey.</p><Link className="btn outline" href="/#mentor">Discover KIN <span>↗</span></Link></div>
      </section>
      <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/">Back to KINEMIX ↗</Link></div><div className="footer-bottom"><span>© 2026 KINEMIX · LEARNING HUB</span><span>LEARN DEEPLY. BUILD BOLDLY.</span><Link href="/">BACK TO HOME ↑</Link></div></footer>
    </main>
  );
}
