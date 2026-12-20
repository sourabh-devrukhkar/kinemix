import Link from 'next/link';
import { notFound } from 'next/navigation';
import { domains } from '../../../lib/domains';

export function generateStaticParams() {
  return domains.map((domain) => ({ slug: domain.slug }));
}

export default function DomainPage({ params }: { params: { slug: string } }) {
  const domain = domains.find((item) => item.slug === params.slug);
  if (!domain) notFound();

  const related = domain.related
    .map((title) => domains.find((item) => item.title === title))
    .filter((item): item is (typeof domains)[number] => Boolean(item));

  return (
    <main className="domain-detail-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links domain-detail-nav">
          <Link href="/#domains">Explore</Link>
          <Link href="/knowledge">Knowledge Library</Link>
          <Link href="/#pathways">Learning paths</Link>
          <Link href="/#lab">The lab</Link>
          <Link href="/#community">Community</Link>
        </nav>
        <Link className="nav-cta" href="/#mentor">Meet KIN <span>↗</span></Link>
      </header>

      <section className="domain-hero section-pad">
        <div className="section-kicker">KINEMIX KNOWLEDGE MAP / DOMAIN PROFILE</div>
        <Link className="domain-back" href="/#domains">← BACK TO ALL DOMAINS</Link>
        <div className="domain-hero-grid">
          <div>
            <div className="domain-detail-icon">{domain.icon}</div>
            <div className="domain-detail-number">DOMAIN / {String(domains.indexOf(domain) + 1).padStart(2, '0')}</div>
            <h1>{domain.title}</h1>
            <div className="domain-detail-tags">{domain.tags}</div>
            <p>{domain.intro}</p>
            <div className="domain-detail-actions">
              <a className="btn primary" href="#learning-levels">Explore learning levels <span>↓</span></a>
              <Link className="btn outline" href="/#pathways">View learning paths <span>↗</span></Link>
            </div>
          </div>
          <div className="domain-technical-card">
            <div className="domain-tech-top"><span>KM / DOMAIN NODE</span><span>ACTIVE MAP ↗</span></div>
            <div className="domain-tech-orbit"><div className="domain-tech-core">{domain.icon}</div></div>
            <div className="domain-tech-bottom"><span>MECHANICS</span><b>×</b><span>ELECTRONICS</span><b>×</b><span>INTELLIGENCE</span></div>
          </div>
        </div>
      </section>

      <section className="domain-topics section-pad">
        <div className="section-head"><div><div className="section-kicker">01 — KNOW THE TERRITORY</div><h2>Topics within<br/><em>this domain.</em></h2></div><p>A map of concepts and tools to help you understand the discipline and find your next learning step.</p></div>
        <div className="domain-topic-grid">
          {domain.topics.map((topic, index) => <article className="domain-topic" key={topic}><span>{String(index + 1).padStart(2, '0')}</span><h3>{topic}</h3><i>↗</i></article>)}
        </div>
      </section>

      <section className="domain-levels section-pad" id="learning-levels">
        <div className="section-kicker">02 — BUILD YOUR KNOWLEDGE</div>
        <h2>Learn at your<br/><em>own momentum.</em></h2>
        <div className="domain-level-grid">
          <article><span className="level-index">LEVEL 01 / FOUNDATION</span><h3>Beginner</h3><p>Build a clear understanding of the essential ideas.</p><ul>{domain.beginner.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article><span className="level-index">LEVEL 02 / APPLICATION</span><h3>Intermediate</h3><p>Connect concepts and apply them to practical systems.</p><ul>{domain.intermediate.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article><span className="level-index">LEVEL 03 / DEEP DIVE</span><h3>Advanced</h3><p>Explore complex methods, design decisions and system trade-offs.</p><ul>{domain.advanced.map((item) => <li key={item}>{item}</li>)}</ul></article>
        </div>
        <p className="domain-note">Learning materials are being developed. These topic maps are the starting structure, not a claim that full courses are already available.</p>
      </section>

      <section className="domain-projects section-pad">
        <div className="section-head"><div><div className="section-kicker">03 — LEARN BY MAKING</div><h2>Ideas into<br/><em>real projects.</em></h2></div><p>Use these project prompts to connect theory with hands-on engineering practice.</p></div>
        <div className="domain-project-list">{domain.projects.map((project, index) => <article key={project}><span>PROJECT / {String(index + 1).padStart(2, '0')}</span><h3>{project}</h3><b>↗</b></article>)}</div>
      </section>

      <section className="domain-related section-pad">
        <div className="section-kicker">04 — CONNECT THE DISCIPLINES</div>
        <h2>Nothing works<br/><em>in isolation.</em></h2>
        <p className="domain-related-intro">Explore the neighbouring disciplines that often come together with {domain.title.toLowerCase()}.</p>
        <div className="related-grid">{related.map((item) => <Link href={`/domains/${item.slug}`} className="related-card" key={item.slug}><span>{item.icon}</span><div><h3>{item.title}</h3><p>{item.tags}</p></div><b>↗</b></Link>)}</div>
        <Link className="btn outline" href="/#domains">← Explore all domains</Link>
      </section>

      <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/#mentor">Meet KIN ↗</Link></div><div className="footer-bottom"><span>© 2026 KINEMIX · EARLY BUILD</span><span>MADE FOR THE LOVE OF MAKING THINGS MOVE.</span><Link href="/">BACK TO HOME ↑</Link></div></footer>
    </main>
  );
}
