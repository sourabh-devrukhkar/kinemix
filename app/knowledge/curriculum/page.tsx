import Link from 'next/link';
import inventory from '../../../content/curriculum/lh05a-master-inventory.json';

export const metadata = {
  title: 'Master Curriculum Inventory | KINEMIX',
  description: 'Recovered LH-02 curriculum inventory for nine engineering domains and six shared foundations.',
};

export default function CurriculumInventoryPage() {
  const { counts, domains, foundations, reconciliation } = inventory;
  return (
    <main className="knowledge-page curriculum-inventory-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links knowledge-nav"><Link href="/knowledge">Knowledge Library</Link><Link href="/learning">Learning Hub</Link><Link href="/knowledge/quality">System audit</Link></nav>
        <Link className="nav-cta" href="/knowledge">Back to library <span>↗</span></Link>
      </header>
      <section className="curriculum-inventory-hero section-pad">
        <div className="section-kicker">KINEMIX / LH-05A / RECOVERED CURRICULUM</div>
        <h1>Master curriculum<br/><em>inventory.</em></h1>
        <p>Recovered from the supplied LH-02A, LH-02B and LH-02C conversation history. Original chapter titles and outline topics are retained; missing source entries are flagged rather than invented.</p>
        <div className="curriculum-inventory-stats">
          <article><strong>{counts.engineeringDomains}</strong><span>ENGINEERING DOMAINS</span></article>
          <article><strong>{counts.expectedDomainModules}</strong><span>PLANNED MODULES</span></article>
          <article><strong>{counts.capturedDomainChapterOutlines}</strong><span>CHAPTER OUTLINES RECOVERED</span></article>
          <article><strong>{counts.foundationTopics}</strong><span>FOUNDATION TOPICS</span></article>
        </div>
      </section>
      <section className="curriculum-inventory-reconciliation section-pad">
        <div className="section-kicker">SOURCE RECONCILIATION</div>
        <h2>Three chapter entries need <em>confirmation.</em></h2>
        <p>The LH-02B completion summary states 810 chapter outlines. The detailed lists in the supplied history contain 807 chapter headings. The following three chapter slots are absent from that source and have not been filled with guessed content.</p>
        <div className="curriculum-gap-list">{reconciliation.gaps.map((gap) => <article key={`${gap.domain}-${gap.missingChapterNumber}`}><strong>{gap.domain}</strong><span>Module {String(gap.moduleNumber).padStart(2, '0')} · {gap.moduleTitle}</span><b>Chapter {gap.missingChapterNumber} — source entry not recovered</b></article>)}</div>
        <p className="curriculum-inventory-note">This is a source-reconciliation issue, not a change to the approved 81-module / 810-chapter curriculum target.</p>
      </section>
      <section className="curriculum-inventory-downloads section-pad">
        <div className="section-kicker">DOWNLOAD INVENTORY FILES</div>
        <div className="curriculum-download-grid">
          <a href="/downloads/lh05a-domain-chapter-inventory.csv" download><strong>Domain chapter inventory</strong><span>807 recovered chapter titles and their outline topics · CSV</span></a>
          <a href="/downloads/lh05a-foundation-topic-inventory.csv" download><strong>Foundation topic inventory</strong><span>All 62 recovered foundation topics · CSV</span></a>
          <a href="/downloads/lh05a-reconciliation-gaps.csv" download><strong>Source reconciliation gaps</strong><span>Three missing chapter slots requiring confirmation · CSV</span></a>
          <a href="/downloads/lh05a-master-inventory.json" download><strong>Complete structured inventory</strong><span>Modules, chapters, outline bullets and foundations · JSON</span></a>
        </div>
      </section>
      <section className="curriculum-inventory-domains section-pad">
        <div className="section-kicker">01 — NINE ENGINEERING DOMAINS</div><h2>Recovered syllabus <em>structure.</em></h2>
        {domains.map((domain) => <details className="curriculum-domain-details" key={domain.id}>
          <summary><span>{domain.title}</span><small>{domain.moduleCountInSource} modules · {domain.chapterCountInSource} chapter outlines recovered</small></summary>
          <div className="curriculum-module-list">{domain.modules.map((module) => <details className="curriculum-module-details" key={module.id}>
            <summary><span>Module {String(module.number).padStart(2, '0')} — {module.title}</span><small>{module.chapterCountInSource}/10 chapters recovered{module.level ? ` · ${module.level}` : ''}</small></summary>
            {module.learningObjective && <p className="curriculum-module-objective"><strong>Learning objective:</strong> {module.learningObjective}</p>}
            {module.prerequisites && <p className="curriculum-module-objective"><strong>Prerequisites:</strong> {module.prerequisites}</p>}
            <div className="curriculum-chapter-list">{module.chapters.map((chapter) => <details className="curriculum-chapter-details" key={chapter.id}>
              <summary><span>Chapter {chapter.number} — {chapter.title}</span><small>{chapter.outlineTopics.length} outline topics</small></summary>
              <p className="curriculum-module-objective">{chapter.outlineTopics.length} original outline topics captured. See the downloadable CSV or JSON for the full outline.</p>
            </details>)}{module.missingChapterNumbers.map((missing) => <div className="curriculum-missing-chapter" key={missing}>Chapter {module.number}.{missing} — not present in supplied source; needs confirmation.</div>)}</div>
          </details>)}</div>
        </details>)}
      </section>
      <section className="curriculum-inventory-foundations section-pad">
        <div className="section-kicker">02 — SIX SHARED FOUNDATIONS</div><h2>Shared foundations <em>catalogued.</em></h2>
        <div className="curriculum-foundation-grid">{foundations.map((foundation) => <article key={foundation.id}><div><small>{foundation.id}</small><span>{foundation.topicCount} topics</span></div><h3>{foundation.title}</h3><ul>{foundation.topics.map((topic) => <li key={topic.id}><b>{topic.id}</b> {topic.title}</li>)}</ul><p><strong>Primary connections:</strong> {foundation.primaryConnections}</p></article>)}</div>
      </section>
      <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/knowledge">Knowledge Library ↗</Link></div><div className="footer-bottom"><span>© 2026 KINEMIX · LH-05A INVENTORY</span><span>RECOVER. MAP. VERIFY.</span><Link href="/">BACK TO HOME ↑</Link></div></footer>
    </main>
  );
}
