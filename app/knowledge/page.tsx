import Link from 'next/link';
import { knowledgeDomains, foundationLibraries } from '../../lib/knowledge';
import { getKnowledgeTopicCoverage } from '../../lib/knowledge-articles/catalog';

export const metadata = {
  title: 'Knowledge Library | KINEMIX',
  description: 'Explore connected engineering knowledge across nine domains and six shared foundations.',
};

export default function KnowledgeLibraryPage() {
  const topicCoverage = getKnowledgeTopicCoverage();
  return (
    <main className="knowledge-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links knowledge-nav"><Link href="/">Home</Link><Link href="/learning">Learning Hub</Link><Link href="/#domains">Domains</Link><Link href="/lessons/EL-M01-C01-L01">Pilot lesson</Link><Link href="/knowledge/quality">System audit</Link><Link href="/knowledge/curriculum">Curriculum inventory</Link></nav>
        <Link className="nav-cta" href="/learning">Learning Hub <span>↗</span></Link>
      </header>

      <section className="knowledge-hero">
        <div className="knowledge-hero-grid" />
        <div className="knowledge-hero-copy">
          <div className="section-kicker"><span className="knowledge-pulse" /> KINEMIX / KNOWLEDGE SYSTEM</div>
          <h1>Explore engineering<br/><em>knowledge.</em></h1>
          <p>A connected reference space for the principles, methods and ideas behind intelligent machines — from shared foundations to specialist engineering domains.</p>
          <div className="knowledge-hero-actions"><a className="btn primary" href="#domains">Explore collections <span>↘</span></a><Link className="btn outline" href="/lessons/EL-M01-C01-L01">Open pilot lesson <span>↗</span></Link></div>
          <div className="knowledge-hero-meta"><span>09 / DOMAIN COLLECTIONS</span><span>06 / SHARED FOUNDATIONS</span><span>OPEN KNOWLEDGE MAP</span></div>
        </div>
        <div className="knowledge-hero-art" aria-label="Abstract connected knowledge nodes">
          <div className="knowledge-orbit orbit-one"/><div className="knowledge-orbit orbit-two"/><div className="knowledge-orbit orbit-three"/>
          <div className="knowledge-node node-a">MECHANICS</div><div className="knowledge-node node-b">ELECTRONICS</div><div className="knowledge-node node-c">INTELLIGENCE</div><div className="knowledge-node node-core">KM<br/><small>KNOW / CONNECT</small></div>
          <span className="knowledge-art-label">SYSTEMS / 009</span>
        </div>
      </section>

      <section className="knowledge-intro section-pad">
        <div className="section-kicker">01 — A CONNECTED REFERENCE</div>
        <div className="knowledge-intro-grid"><h2>Understand the parts.<br/><em>Connect the system.</em></h2><p>Engineering ideas build on one another. Start with a concept, explore its foundations, and follow its connections into other disciplines and practical applications.</p></div>
        <div className="knowledge-stat-row"><div><b>09</b><span>DOMAIN COLLECTIONS</span></div><div><b>06</b><span>FOUNDATION LIBRARIES</span></div><div><b>03</b><span>LEARNING LEVELS</span></div><div><b>∞</b><span>ROOM TO CONNECT</span></div></div>
      </section>

      <section className="knowledge-collections section-pad" id="domains">
        <div className="section-head"><div><div className="section-kicker">02 — SPECIALIST COLLECTIONS</div><h2>Explore the<br/><em>domains.</em></h2></div><p>Nine connected areas of engineering knowledge. Each collection introduces its territory and provides a starting map of important topics.</p></div>
        <div className="knowledge-card-grid">{knowledgeDomains.map((item, index) => <Link className="knowledge-card" href={`/knowledge/domains/${item.slug}`} key={item.slug}><div className="knowledge-card-top"><span className="knowledge-icon">{item.icon}</span><small>DOMAIN / {String(index + 1).padStart(2, '0')}</small></div><h3>{item.title}</h3><div className="knowledge-card-tags">{item.tags}</div><p>{item.desc}</p><div className="knowledge-card-bottom"><span>{item.topics.length} TOPIC AREAS</span><b>Explore collection ↗</b></div></Link>)}</div>
      </section>

      <section className="knowledge-foundations section-pad" id="foundations">
        <div className="section-head"><div><div className="section-kicker">03 — SHARED FOUNDATIONS</div><h2>Build from<br/><em>first principles.</em></h2></div><p>These six collections contain reusable foundations that support learning across multiple engineering domains.</p></div>
        <div className="knowledge-foundation-grid">{foundationLibraries.map((item, index) => <Link className="knowledge-foundation-card" href={`/knowledge/foundations/${item.slug}`} key={item.slug}><div className="knowledge-foundation-top"><span>{item.icon}</span><small>FOUNDATION / {String(index + 1).padStart(2, '0')}</small></div><h3>{item.title}</h3><div>{item.tags}</div><p>{item.desc}</p><b>Explore foundation ↗</b></Link>)}</div>
      </section>

      <section className="knowledge-coverage section-pad">
        <div className="section-kicker">04 — LIBRARY INTEGRATION</div>
        <div className="knowledge-coverage-grid">
          <div><h2>Every topic gets<br/><em>a learning path.</em></h2><p>Existing domain and foundation topic maps now open dedicated topic pages. Mapped articles are shown with their real publication status; topics without articles remain visible as work in progress.</p></div>
          <div className="knowledge-coverage-stats">
            <div><strong>{topicCoverage.total}</strong><span>TOPIC AREAS IN CURRENT COLLECTION MAPS</span></div>
            <div><strong>{topicCoverage.mapped}</strong><span>TOPIC ENTRIES WITH AN ARTICLE MAPPING</span></div>
            <div><strong>{topicCoverage.unmapped}</strong><span>TOPIC ENTRIES AWAITING ARTICLE MAPPING</span></div>
            <small>These are the 90 topic areas currently listed in the six-item-per-collection maps, not the full 900 chapter outlines from the master curriculum.</small>
          </div>
        </div>
      </section>

      <section className="knowledge-levels section-pad">
        <div className="section-kicker">05 — LEARN AT YOUR LEVEL</div><h2>From first principles<br/>to <em>advanced thinking.</em></h2>
        <div className="knowledge-level-grid"><article><span>LEVEL 01 / FOUNDATION</span><h3>Beginner</h3><p>Build intuition, understand terminology and learn the essential principles with guided examples.</p></article><article><span>LEVEL 02 / APPLICATION</span><h3>Intermediate</h3><p>Apply theory, work through calculations and connect concepts to engineering systems.</p></article><article><span>LEVEL 03 / SPECIALIZATION</span><h3>Advanced</h3><p>Explore deeper analysis, specialist methods, system trade-offs and research directions.</p></article></div>
      </section>

      <section className="knowledge-connect section-pad"><div><div className="section-kicker">06 — KNOWLEDGE IN MOTION</div><h2>Read it. Learn it.<br/><em>Put it to work.</em></h2><p>The Knowledge Library is designed to connect with KINEMIX lessons, learning pathways, virtual labs and projects as those experiences grow.</p><div className="knowledge-connect-links"><Link className="btn primary" href="/learning">Visit Learning Hub ↗</Link><Link className="btn outline" href="/lessons/EL-M01-C01-L01">Try Electronics lesson ↗</Link><Link className="btn outline" href="/knowledge/articles/introduction-to-electrical-quantities">Preview pilot knowledge article ↗</Link><Link className="btn outline" href="/knowledge/quality">Knowledge system audit ↗</Link><Link className="btn outline" href="/knowledge/curriculum">Master curriculum inventory ↗</Link></div></div><div className="knowledge-connect-panel"><span>KNOWLEDGE FLOW / 001</span><b>CONCEPT</b><i>↓</i><b>UNDERSTANDING</b><i>↓</i><b>APPLICATION</b><i>↓</i><b>ENGINEERING OUTCOME</b></div></section>

      <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/learning">Back to Learning Hub ↗</Link></div><div className="footer-bottom"><span>© 2026 KINEMIX · KNOWLEDGE LIBRARY</span><span>EXPLORE. UNDERSTAND. CONNECT.</span><Link href="/">BACK TO HOME ↑</Link></div></footer>
    </main>
  );
}
