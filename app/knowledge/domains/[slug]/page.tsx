import { knowledgeDomains } from '../../../../lib/knowledge';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getKnowledgeTopicEntries } from '../../../../lib/knowledge-articles/catalog';
import { getCurriculumLearningPathwaysByDomain } from '../../../../lib/curriculum-mapping/pathways';

const COLLECTIONS = knowledgeDomains.map((item) => ({ ...item, kind: 'domain' as const }));
const DOMAIN_IDS: Record<string, string> = {
  'mechanical-engineering': 'ME',
  electronics: 'EL',
  'electrical-engineering': 'EE',
  'computer-science': 'CS',
  robotics: 'RB',
  automation: 'AU',
  'artificial-intelligence': 'AI',
  'control-systems': 'CT',
  'internet-of-things': 'IOT',
};

export function generateStaticParams() {
  return COLLECTIONS.map((item) => ({ slug: item.slug }));
}

export default function CollectionPage({ params }: { params: { slug: string } }) {
  const collection = COLLECTIONS.find((item) => item.slug === params.slug);
  if (!collection) notFound();
  const isFoundation = false;
  const topicEntries = getKnowledgeTopicEntries().filter((topic) => topic.collectionKind === 'domain' && topic.collectionSlug === collection.slug);
  return (
    <main className="knowledge-page knowledge-detail-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links knowledge-nav"><Link href="/knowledge">Knowledge Library</Link><Link href="/learning">Learning Hub</Link><Link href="/">Home</Link></nav>
        <Link className="nav-cta" href="/knowledge">All collections <span>↗</span></Link>
      </header>
      <section className="knowledge-detail-hero section-pad">
        <div className="section-kicker">KINEMIX KNOWLEDGE LIBRARY / {isFoundation ? 'SHARED FOUNDATION' : 'DOMAIN COLLECTION'}</div>
        <Link className="knowledge-back" href="/knowledge">← BACK TO KNOWLEDGE LIBRARY</Link>
        <div className="knowledge-detail-symbol">{collection.icon}</div>
        <div className="knowledge-detail-index">{isFoundation ? 'FOUNDATION LIBRARY' : 'ENGINEERING DOMAIN'} / COLLECTION</div>
        <h1>{collection.title}</h1><div className="knowledge-detail-tags">{collection.tags}</div><p>{collection.desc}</p>
      </section>
      <section className="knowledge-pathway-connect section-pad">
        <div className="section-head"><div><div className="section-kicker">CONNECTED LEARNING</div><h2>Pathways that include<br/><em>this domain.</em></h2></div><p>Explore interdisciplinary routes that list this discipline as a participating domain. Pathway sequences remain in draft until mapped and reviewed.</p></div>
        <div className="knowledge-pathway-grid">
          {getCurriculumLearningPathwaysByDomain(DOMAIN_IDS[collection.slug] ?? '').map((pathway) => (
            <Link className="knowledge-pathway-card" href={`/learning/pathways/${pathway.slug}`} key={pathway.id}>
              <span>{pathway.id} · DRAFT</span><h3>{pathway.title}</h3><p>{pathway.summary}</p><b>Explore pathway ↗</b>
            </Link>
          ))}
        </div>
        <Link className="knowledge-back" href="/learning/pathways">VIEW ALL CROSS-DOMAIN PATHWAYS →</Link>
      </section>
      <section className="knowledge-topic-section section-pad">
        <div className="section-head"><div><div className="section-kicker">01 — COLLECTION MAP</div><h2>Explore the<br/><em>topic areas.</em></h2></div><p>This is the initial topic map. Detailed articles, references and learning activities will be added in subsequent LH-04 milestones.</p></div>
        <div className="knowledge-topic-grid">{topicEntries.map((topic, index) => <Link className="knowledge-topic-card knowledge-topic-link" href={`/knowledge/topics/${topic.id}`} key={topic.id}><span>{String(index + 1).padStart(2, '0')}</span><h3>{topic.title}</h3><small>{topic.articles.length ? `${topic.articles.length} ARTICLE MAPPED` : 'TOPIC / ARTICLE MAPPING IN PROGRESS'}</small><b>Open topic ↗</b></Link>)}</div>
      </section>
      <section className="knowledge-detail-levels section-pad"><div className="section-kicker">02 — LEARNING PROGRESSION</div><h2>Three levels.<br/><em>One connected journey.</em></h2><div className="knowledge-level-grid"><article><span>LEVEL 01</span><h3>Beginner</h3><p>Terminology, intuition and essential principles.</p></article><article><span>LEVEL 02</span><h3>Intermediate</h3><p>Analysis, calculations and practical application.</p></article><article><span>LEVEL 03</span><h3>Advanced</h3><p>Specialist methods, deeper theory and research connections.</p></article></div></section>
      <section className="knowledge-detail-cta section-pad"><h2>Keep connecting<br/><em>your knowledge.</em></h2><p>Explore the complete library or continue into the KINEMIX Learning Hub.</p><div><Link className="btn primary" href="/knowledge">All collections ↗</Link><Link className="btn outline" href="/learning">Learning Hub ↗</Link></div></section>
      <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/knowledge">Knowledge Library ↗</Link></div><div className="footer-bottom"><span>© 2026 KINEMIX · KNOWLEDGE LIBRARY</span><span>EXPLORE. UNDERSTAND. CONNECT.</span><Link href="/">BACK TO HOME ↑</Link></div></footer>
    </main>
  );
}
