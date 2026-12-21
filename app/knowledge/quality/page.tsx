import Link from 'next/link';
import { getKnowledgeReleaseAudit } from '../../../lib/knowledge-articles/release-audit';

export const metadata = {
  title: 'Knowledge Library Release Audit | KINEMIX',
  description: 'Current technical coverage and integrity audit for the KINEMIX Knowledge Library.',
};

export default function KnowledgeQualityPage() {
  const audit = getKnowledgeReleaseAudit();
  const passed = audit.issues.length === 0 && audit.checksPassed === audit.checksTotal;

  return (
    <main className="knowledge-page knowledge-audit-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links knowledge-nav"><Link href="/knowledge">Knowledge Library</Link><Link href="/knowledge/curriculum">Curriculum inventory</Link><Link href="/learning">Learning Hub</Link><Link href="/">Home</Link></nav>
        <Link className="nav-cta" href="/knowledge">Back to library <span>↗</span></Link>
      </header>

      <section className="knowledge-audit-hero section-pad">
        <div className="section-kicker">KINEMIX / LH-04B9 / RELEASE READINESS</div>
        <h1>Knowledge Library<br/><em>system audit.</em></h1>
        <p>This report describes the current structured catalogue and integrity checks. It is not a claim that every curriculum topic has a completed article.</p>
        <div className={`knowledge-audit-status ${passed ? 'is-pass' : 'is-review'}`}>
          <strong>{passed ? 'CURRENT TECHNICAL CHECKS PASSED' : 'REVIEW ITEMS DETECTED'}</strong>
          <span>{audit.checksPassed} of {audit.checksTotal} automated checks passed</span>
        </div>
      </section>

      <section className="knowledge-audit-grid section-pad" aria-label="Current library counts">
        <article><strong>{audit.domainLibraries}</strong><span>DOMAIN LIBRARIES</span></article>
        <article><strong>{audit.foundationLibraries}</strong><span>FOUNDATION LIBRARIES</span></article>
        <article><strong>{audit.topics}</strong><span>CURRENT TOPIC ENTRIES</span></article>
        <article><strong>{audit.articles}</strong><span>ARTICLE RECORDS</span></article>
        <article><strong>{audit.mappedTopics}</strong><span>TOPICS WITH ARTICLE MAPPING</span></article>
        <article><strong>{audit.unmappedTopics}</strong><span>TOPICS AWAITING MAPPING</span></article>
        <article><strong>{audit.articlesWithLessons}</strong><span>ARTICLES WITH LESSON LINKS</span></article>
        <article><strong>{audit.linkedLessons}</strong><span>LINKED LESSON ROUTES</span></article>
      </section>

      <section className="knowledge-audit-detail section-pad">
        <div className="section-kicker">CONTENT READINESS</div>
        <h2>System integrity is not the same as <em>curriculum completion.</em></h2>
        <div className="knowledge-audit-two">
          <div><h3>Current article status</h3><p>{audit.draftArticles} draft article(s); {audit.publishedArticles} published article(s).</p><p>Draft content remains visibly labelled and is not represented as approved or published.</p></div>
          <div><h3>Coverage boundary</h3><p>The current collection catalogue contains 90 topic entries (six per collection). The recovered LH-02 curriculum target is 81 modules and 810 domain chapter outlines; the supplied detailed syllabus text contains 807 chapter headings, with three source gaps flagged in the LH-05A inventory. The six foundation libraries contain 62 recovered foundation topics.</p><p>Additional curriculum import, article authoring, technical review and educational review remain required.</p></div>
        </div>
        <div className="knowledge-audit-actions">
          <Link className="btn primary" href="/knowledge">Explore Knowledge Library ↗</Link>
          <Link className="btn outline" href="/knowledge/articles/introduction-to-electrical-quantities">Open Electronics pilot ↗</Link>
        </div>
      </section>

      <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/knowledge">Knowledge Library ↗</Link></div><div className="footer-bottom"><span>© 2026 KINEMIX · RELEASE AUDIT</span><span>EXPLORE. UNDERSTAND. CONNECT.</span><Link href="/">BACK TO HOME ↑</Link></div></footer>
    </main>
  );
}
