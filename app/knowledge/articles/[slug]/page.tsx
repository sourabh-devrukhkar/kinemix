import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContentBlockList } from '../../../components/knowledge';
import { getKnowledgeArticleBySlug, getKnowledgeArticleById, getKnowledgeArticleSlugs } from '../../../../lib/knowledge-articles/loader';
import { groupArticleRelationships } from '../../../../lib/knowledge-articles/relationships';

type ArticlePageProps = { params: { slug: string } };

export function generateStaticParams() {
  // Include draft records in the static preview, with their status clearly disclosed.
  return getKnowledgeArticleSlugs({ includeUnpublished: true }).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: ArticlePageProps) {
  const article = getKnowledgeArticleBySlug(params.slug, { includeUnpublished: true });
  if (!article) return { title: 'Article not found | KINEMIX' };
  return {
    title: `${article.title} | KINEMIX Knowledge`,
    description: article.summary,
  };
}

const levelLabels = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

const reviewStatusLabels: Record<string, string> = {
  pending: 'Pending',
  'in-review': 'In review',
  passed: 'Passed',
  'changes-requested': 'Changes requested',
};

const reviewKindLabels: Record<string, string> = {
  technical: 'Technical review',
  educational: 'Educational review',
};

const statusLabels: Record<string, string> = {
  draft: 'Draft · not yet reviewed',
  'technical-review': 'Under technical review',
  'educational-review': 'Under educational review',
  approved: 'Approved · awaiting publication',
  published: 'Published',
  revision: 'Under revision',
};

export default function KnowledgeArticlePage({ params }: ArticlePageProps) {
  const article = getKnowledgeArticleBySlug(params.slug, { includeUnpublished: true });
  if (!article) notFound();

  const relationshipGroups = groupArticleRelationships(article.relationships).map((group) => ({
    ...group,
    items: group.items.map((relationship) => ({
      relationship,
      article: getKnowledgeArticleById(relationship.articleId, { includeUnpublished: true }),
    })),
  }));
  const hasRelationships = article.relationships.length > 0;

  return (
    <main className="knowledge-page kb-article-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links knowledge-nav">
          <Link href="/">Home</Link>
          <Link href="/learning">Learning Hub</Link>
          <Link href="/knowledge">Knowledge Library</Link>
        </nav>
        <Link className="nav-cta" href="/knowledge">All knowledge <span>↗</span></Link>
      </header>

      <article className="kb-article">
        <div className="kb-article-topline">
          <Link className="knowledge-back" href="/knowledge">← BACK TO KNOWLEDGE LIBRARY</Link>
          <span className={`kb-status kb-status-${article.status}`}>{statusLabels[article.status] || article.status}</span>
        </div>

        <header className="kb-article-hero">
          <div className="section-kicker">KINEMIX / KNOWLEDGE ARTICLE / {article.id}</div>
          <div className="kb-article-meta">
            <span>{levelLabels[article.level]}</span>
            {article.estimatedMinutes ? <span>{article.estimatedMinutes} MIN READ</span> : null}
            <span>VERSION {article.version}</span>
          </div>
          <h1>{article.title}</h1>
          {article.subtitle ? <p className="kb-article-subtitle">{article.subtitle}</p> : null}
          <p className="kb-article-summary">{article.summary}</p>
          {article.tags.length ? <div className="kb-article-tags">{article.tags.map((tag) => <span key={tag}>{tag}</span>)}</div> : null}
        </header>

        {article.status !== 'published' ? (
          <aside className="kb-draft-notice" role="note">
            <strong>CONTENT STATUS: {statusLabels[article.status] || article.status}</strong>
            <p>This article is available as a learning-system preview. It has not been approved for formal publication. Content may change during technical and educational review.</p>
          </aside>
        ) : null}

        <div className="kb-article-layout">
          <aside className="kb-article-sidebar">
            <div className="kb-sidebar-card">
              <span className="kb-sidebar-label">IN THIS ARTICLE</span>
              <nav aria-label="Article sections">
                {article.sections.map((section, index) => (
                  <a href={`#${section.id}`} key={section.id}><span>{String(index + 1).padStart(2, '0')}</span>{section.title}</a>
                ))}
              </nav>
            </div>
            {article.learningOutcomes.length ? (
              <div className="kb-sidebar-card">
                <span className="kb-sidebar-label">LEARNING OUTCOMES</span>
                <ul>{article.learningOutcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
              </div>
            ) : null}
            {article.prerequisites.length ? (
              <div className="kb-sidebar-card">
                <span className="kb-sidebar-label">PREREQUISITES</span>
                <ul>{article.prerequisites.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ) : null}
          </aside>

          <div className="kb-article-content">
            {article.sections.map((section, index) => (
              <section className="kb-article-section" id={section.id} key={section.id}>
                <div className="kb-section-index">SECTION {String(index + 1).padStart(2, '0')}</div>
                <h2>{section.title}</h2>
                {section.summary ? <p className="kb-section-summary">{section.summary}</p> : null}
                <ContentBlockList blocks={section.blocks} />
              </section>
            ))}

            <section className="kb-article-section kb-quality-section">
              <div className="kb-section-index">CONTENT QUALITY &amp; TRACEABILITY</div>
              <h2>Review and revision record</h2>
              <p className="kb-section-summary">Review states and revision details are recorded explicitly. A draft or pending review is not presented as technical approval.</p>
              {article.quality?.contributors?.length ? (
                <div className="kb-quality-subsection">
                  <h3>Contributors</h3>
                  <ul>{article.quality.contributors.map((person, index) => (
                    <li key={`${person.role}-${person.name}-${index}`}><strong>{person.name}</strong> — {person.role.replace(/-/g, ' ')}{person.affiliation ? ` · ${person.affiliation}` : ''}</li>
                  ))}</ul>
                </div>
              ) : null}
              <div className="kb-quality-review-grid">
                {(['technical', 'educational'] as const).map((kind) => {
                  const review = article.quality?.reviews?.find((item) => item.kind === kind);
                  return (
                    <div className="kb-quality-card" key={kind}>
                      <span>{reviewKindLabels[kind]}</span>
                      <strong>{review ? reviewStatusLabels[review.status] : 'Not recorded'}</strong>
                      {review?.reviewer ? <small>Reviewer: {review.reviewer}</small> : null}
                      {review?.reviewedAt ? <small>Reviewed: {review.reviewedAt}</small> : null}
                      {review?.notes ? <p>{review.notes}</p> : null}
                    </div>
                  );
                })}
              </div>
              {article.quality?.publishedAt ? <p className="kb-quality-date">Published: {article.quality.publishedAt}</p> : null}
              {article.quality?.nextReviewDueAt ? <p className="kb-quality-date">Next review due: {article.quality.nextReviewDueAt}</p> : null}
              {article.quality?.revisionHistory?.length ? (
                <div className="kb-quality-subsection">
                  <h3>Version history</h3>
                  <ol>{article.quality.revisionHistory.map((revision, index) => (
                    <li key={`${revision.version}-${revision.date}-${index}`}><strong>v{revision.version}</strong> · {revision.date} — {revision.summary}{revision.author ? ` (${revision.author})` : ''}</li>
                  ))}</ol>
                </div>
              ) : <p className="kb-quality-muted">No revision history has been recorded yet.</p>}
              {article.reviewedAt ? <p className="kb-quality-date">Last reviewed: {article.reviewedAt}</p> : null}
            </section>

            <section className="kb-article-section kb-article-references">
                <div className="kb-section-index">FURTHER READING</div>
                <h2>References</h2>
                <ol>{article.references.map((reference) => (
                  <li key={reference.id}>
                    {reference.url ? <a href={reference.url} target="_blank" rel="noreferrer">{reference.title}</a> : reference.title}
                    {reference.author ? ` — ${reference.author}` : ''}
                    {reference.publisher ? `, ${reference.publisher}` : ''}
                    {reference.year ? ` (${reference.year})` : ''}
                  </li>
                ))}</ol>
                {!article.references.length ? <p className="kb-quality-muted">No external references have been recorded for this draft yet.</p> : null}
              </section>

            <section className="kb-article-section kb-relationship-section">
              <div className="kb-section-index">KEEP EXPLORING</div>
              <h2>Connected knowledge</h2>
              <p className="kb-section-summary">Explore prerequisite, related, foundation, application and advanced topics. Connections appear here as their target articles are added and verified.</p>
              {hasRelationships ? relationshipGroups.filter((group) => group.items.length > 0).map((group) => (
                <div className="kb-relationship-group" key={group.type}>
                  <h3>{group.title}</h3>
                  <div className="kb-related-grid">
                    {group.items.map(({ relationship, article: related }) => (
                      related ? (
                        <Link className="kb-related-card" href={`/knowledge/articles/${related.slug}`} key={`${relationship.type}-${related.id}`}>
                          <span>{relationship.label || group.title}</span>
                          <strong>{related.title}</strong>
                          <small>{relationship.description || related.summary}</small>
                          <b>Open article ↗</b>
                        </Link>
                      ) : (
                        <div className="kb-related-card kb-related-pending" key={`${relationship.type}-${relationship.articleId}`}>
                          <span>{relationship.label || group.title}</span>
                          <strong>{relationship.articleId}</strong>
                          <small>{relationship.description || 'This topic is mapped, but its article is not available yet.'}</small>
                          <b>Article coming later</b>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )) : (
                <div className="kb-relationship-empty">
                  <strong>Topic connections are being mapped.</strong>
                  <p>This article's prerequisite and cross-domain relationships will appear here after they have been added and reviewed. No connections are assumed automatically.</p>
                </div>
              )}
            </section>

            <section className="kb-article-footer">
              <div>
                <span className="kb-section-index">CONTINUE LEARNING</span>
                <h2>Take the next step.</h2>
                <p>Explore the Electronics collection or continue with the related pilot lesson.</p>
              </div>
              <div className="kb-article-footer-actions">
                <Link className="btn outline" href="/knowledge/domains/electronics">Electronics collection ↗</Link>
                {article.lessonIds.map((lessonId) => <Link className="btn primary" href={`/lessons/${lessonId}`} key={lessonId}>Open related lesson ↗</Link>)}
              </div>
            </section>
          </div>
        </div>
      </article>

      <footer className="footer">
        <div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/knowledge">Knowledge Library ↗</Link></div>
        <div className="footer-bottom"><span>© 2026 KINEMIX · KNOWLEDGE LIBRARY</span><span>EXPLORE. UNDERSTAND. CONNECT.</span><Link href="/knowledge">BACK TO LIBRARY ↑</Link></div>
      </footer>
    </main>
  );
}
