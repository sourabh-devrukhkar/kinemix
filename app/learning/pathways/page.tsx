import Link from 'next/link';
import { getCurriculumLearningPathways, getCurriculumPathwayCatalogSummary } from '../../../lib/curriculum-mapping/pathways';
import inventory from '../../../content/curriculum/lh05a-master-inventory.json';

export const metadata = {
  title: 'Cross-Domain Learning Pathways | KINEMIX',
  description: 'Explore interdisciplinary learning pathways across the KINEMIX engineering curriculum.',
};

const domainNames = new Map(inventory.domains.map((domain) => [domain.id, domain.title]));

function statusLabel(status: string) {
  return status === 'in-development' ? 'In development' : status === 'review' ? 'Under review' : status === 'published' ? 'Available' : 'Draft';
}

export default function LearningPathwaysPage() {
  const pathways = getCurriculumLearningPathways();
  const summary = getCurriculumPathwayCatalogSummary();

  return (
    <main className="learning-page pathway-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links learning-nav"><Link href="/learning">Learning Hub</Link><Link href="/knowledge">Knowledge Library</Link><Link href="/knowledge/curriculum">Curriculum</Link></nav>
        <Link className="nav-cta" href="/learning">Back to hub <span>↗</span></Link>
      </header>

      <section className="pathway-hero section-pad">
        <div className="section-kicker">KINEMIX / LEARNING HUB / PATHWAYS</div>
        <h1>Connect the<br/><em>disciplines.</em></h1>
        <p>Explore eight approved cross-domain pathway concepts that connect engineering disciplines into larger systems. Each pathway will gain its detailed chapter sequence as curriculum mapping and review progress.</p>
        <div className="pathway-stats">
          <article><strong>{summary.total}</strong><span>PATHWAY CONCEPTS</span></article>
          <article><strong>{summary.published}</strong><span>AVAILABLE PATHWAYS</span></article>
          <article><strong>{summary.draft}</strong><span>IN DRAFT</span></article>
        </div>
      </section>

      <section className="pathway-catalog section-pad">
        <div className="section-head"><div><div className="section-kicker">01 — CROSS-DOMAIN CATALOG</div><h2>Choose a direction<br/><em>to explore.</em></h2></div><p>These are pathway definitions, not yet complete guided courses. Check each pathway's status before planning your study.</p></div>
        <div className="pathway-card-grid">
          {pathways.map((pathway, index) => (
            <article className="pathway-card" key={pathway.id}>
              <div className="pathway-card-top"><span>{pathway.id}</span><small className={`pathway-status status-${pathway.status}`}>{statusLabel(pathway.status)}</small></div>
              <h3>{pathway.title}</h3>
              <p>{pathway.summary}</p>
              <div className="pathway-domain-tags">{pathway.domainIds.map((id) => <span key={id}>{domainNames.get(id) ?? id}</span>)}</div>
              <Link href={`/learning/pathways/${pathway.slug}`}>Explore pathway <span>↗</span></Link>
            </article>
          ))}
        </div>
        <p className="pathway-catalog-note">Pathway definitions are based on the approved LH-02C architecture. Draft status means the detailed learning sequence and supporting requirements have not yet been approved.</p>
      </section>

      <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/knowledge/curriculum">Master curriculum ↗</Link></div><div className="footer-bottom"><span>© 2026 KINEMIX · LH-05B7</span><span>CONNECT. EXPLORE. BUILD.</span><Link href="/learning">BACK TO LEARNING HUB ↑</Link></div></footer>
    </main>
  );
}
