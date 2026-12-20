import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getKnowledgeTopicById, getKnowledgeTopicIds } from '../../../../lib/knowledge-articles/catalog';
import { getKnowledgeLessonsForTopic } from '../../../../lib/knowledge-articles/learning-links';

export function generateStaticParams() {
  return getKnowledgeTopicIds().map((topicId) => ({ topicId }));
}

export function generateMetadata({ params }: { params: { topicId: string } }) {
  const topic = getKnowledgeTopicById(params.topicId);
  return topic
    ? { title: `${topic.title} | KINEMIX Knowledge`, description: topic.description }
    : { title: 'Topic not found | KINEMIX' };
}

const statusLabels: Record<string, string> = {
  draft: 'Draft',
  'technical-review': 'Technical review',
  'educational-review': 'Educational review',
  approved: 'Approved',
  published: 'Published',
  revision: 'Revision required',
};

export default function KnowledgeTopicPage({ params }: { params: { topicId: string } }) {
  const topic = getKnowledgeTopicById(params.topicId);
  if (!topic) notFound();

  const lessonLinks = getKnowledgeLessonsForTopic(topic.id);\n  const collectionHref = topic.collectionKind === 'domain'
    ? `/knowledge/domains/${topic.collectionSlug}`
    : `/knowledge/foundations/${topic.collectionSlug}`;

  return (
    <main className="knowledge-page knowledge-topic-detail-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links knowledge-nav"><Link href="/knowledge">Knowledge Library</Link><Link href="/learning">Learning Hub</Link><Link href="/">Home</Link></nav>
        <Link className="nav-cta" href="/knowledge">All collections <span>↗</span></Link>
      </header>

      <section className="knowledge-detail-hero section-pad">
        <div className="section-kicker">KINEMIX KNOWLEDGE LIBRARY / TOPIC</div>
        <Link className="knowledge-back" href={collectionHref}>← BACK TO {topic.collectionKind === 'domain' ? 'DOMAIN' : 'FOUNDATION'} COLLECTION</Link>
        <div className="knowledge-detail-index">{topic.collectionKind === 'domain' ? 'ENGINEERING DOMAIN' : 'SHARED FOUNDATION'} / TOPIC</div>
        <h1>{topic.title}</h1>
        <div className="knowledge-detail-tags">{topic.collectionTitle}</div>
        <p>{topic.description}</p>
      </section>

      <section className="knowledge-topic-integration section-pad">
        <div className="section-kicker">TOPIC CONTENT &amp; COVERAGE</div>
        <h2>Learn the <em>connected concept.</em></h2>
        <p className="knowledge-topic-intro">This topic is part of the existing KINEMIX collection map. Articles appear here when they have been explicitly mapped to this topic; no missing content is assumed to exist.</p>
        {topic.articles.length ? (
          <div className="knowledge-topic-article-grid">
            {topic.articles.map((article) => (
              <Link className="knowledge-topic-article-card" href={`/knowledge/articles/${article.slug}`} key={article.id}>
                <span className={`kb-status kb-status-${article.status}`}>{statusLabels[article.status] || article.status}</span>
                <small>{article.id} · VERSION {article.version}</small>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
                <b>Open knowledge article ↗</b>
              </Link>
            ))}
          </div>
        ) : (
          <div className="knowledge-topic-empty">
            <strong>Article not mapped yet</strong>
            <p>This topic is listed in the collection map, but no knowledge article has been connected to it yet. Content mapping and article development are part of the ongoing library expansion.</p>
          </div>
        )}
        {lessonLinks.length > 0 ? (
          <section className="knowledge-topic-lessons" aria-labelledby="topic-lessons-heading">
            <div className="section-kicker">CONNECTED LEARNING</div>
            <h2 id="topic-lessons-heading">Lessons for this topic</h2>
            <div className="knowledge-topic-lesson-grid">
              {lessonLinks.map((item) => (
                <Link className="knowledge-topic-lesson-card" href={item.href} key={`${item.article.id}-${item.lessonId}`}>
                  <span>{item.article.title}</span>
                  <strong>{item.lessonId}</strong>
                  <b>Open lesson ↗</b>
                </Link>
              ))}
            </div>
          </section>
        ) : (
          <div className="knowledge-topic-empty knowledge-topic-lesson-empty">
            <strong>No lesson is linked yet</strong>
            <p>Lessons will appear here when a verified article-to-lesson connection is recorded.</p>
          </div>
        )}
        <div className="knowledge-topic-next-links">
          <Link className="btn outline" href={collectionHref}>Explore {topic.collectionTitle} ↗</Link>
          <Link className="btn outline" href="/knowledge">All Knowledge Libraries ↗</Link>
        </div>
      </section>

      <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/knowledge">Knowledge Library ↗</Link></div><div className="footer-bottom"><span>© 2026 KINEMIX · KNOWLEDGE LIBRARY</span><span>EXPLORE. UNDERSTAND. CONNECT.</span><Link href="/">BACK TO HOME ↑</Link></div></footer>
    </main>
  );
}
