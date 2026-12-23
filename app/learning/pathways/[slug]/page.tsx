import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCurriculumLearningPathways, getCurriculumLearningPathwayBySlug } from '../../../../lib/curriculum-mapping/pathways';
import inventory from '../../../../content/curriculum/lh05a-master-inventory.json';
import { knowledgeDomains } from '../../../../lib/knowledge';
import { getCurriculumContentLinksForChapter } from '../../../../lib/curriculum-mapping/content-links';

export const dynamicParams = false;

export function generateStaticParams() {
  return getCurriculumLearningPathways().map((pathway) => ({ slug: pathway.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const pathway = getCurriculumLearningPathwayBySlug(params.slug);
  return { title: pathway ? `${pathway.title} | KINEMIX` : 'Learning Pathway | KINEMIX' };
}

const domainNames = new Map(inventory.domains.map((domain) => [domain.id, domain.title]));
const domainSlugs: Record<string, string> = {
  ME: 'mechanical-engineering', EL: 'electronics', EE: 'electrical-engineering',
  CS: 'computer-science', RB: 'robotics', AU: 'automation',
  AI: 'artificial-intelligence', CT: 'control-systems', IOT: 'internet-of-things',
};

function statusLabel(status: string) {
  return status === 'in-development' ? 'In development' : status === 'review' ? 'Under review' : status === 'published' ? 'Available' : 'Draft';
}

export default function LearningPathwayDetailPage({ params }: { params: { slug: string } }) {
  const pathway = getCurriculumLearningPathwayBySlug(params.slug);
  if (!pathway) notFound();

  return (
    <main className="learning-page pathway-page">
      <header className="nav-wrap">
        <Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link>
        <nav className="nav-links learning-nav"><Link href="/learning">Learning Hub</Link><Link href="/knowledge">Knowledge Library</Link><Link href="/learning/pathways">All pathways</Link></nav>
        <Link className="nav-cta" href="/learning/pathways">Pathway catalog <span>↗</span></Link>
      </header>

      <section className="pathway-detail-hero section-pad">
        <div className="section-kicker">KINEMIX / PATHWAY {pathway.id}</div>
        <div className="pathway-detail-status"><span className={`pathway-status status-${pathway.status}`}>{statusLabel(pathway.status)}</span><span>VERSION {pathway.version}</span></div>
        <h1>{pathway.title}</h1>
        <p>{pathway.description ?? pathway.summary}</p>
      </section>

      <section className="pathway-detail-content section-pad">
        <div className="pathway-detail-section">
          <div className="section-kicker">01 — CONNECTED DOMAINS</div>
          <h2>Disciplines in this <em>pathway.</em></h2>
          <div className="pathway-domain-list">{pathway.domainIds.map((id) => {
            const slug = domainSlugs[id];
            return <div key={id}><span>{id}</span><strong>{domainNames.get(id) ?? id}</strong>{slug ? <Link href={`/knowledge/domains/${slug}`}>Open knowledge collection ↗</Link> : null}</div>;
          })}</div>
        </div>

        <div className="pathway-detail-section">
          <div className="section-kicker">02 — LEARNING SEQUENCE</div>
          <h2>The route will be <em>mapped.</em></h2>
          {pathway.steps.length ? (
            <ol className="pathway-step-list">{[...pathway.steps].sort((a, b) => a.order - b.order).map((step) => <li key={step.id}><span>STEP {String(step.order).padStart(2, '0')}</span><strong>{step.label ?? step.chapterId}</strong><p>{step.rationale ?? step.chapterId}</p>
              {getCurriculumContentLinksForChapter(step.chapterId).length ? <div className="pathway-resource-links"><span>LINKED LEARNING RESOURCES</span>{getCurriculumContentLinksForChapter(step.chapterId).map((resource) => <Link href={resource.href} key={`${resource.kind}-${resource.targetId}`}>{resource.title} · {resource.available ? 'Available' : 'Under review'} ↗</Link>)}</div> : null}
            </li>)}</ol>
          ) : <div className="pathway-pending"><strong>Detailed sequence not published yet.</strong><p>The pathway concept is recorded, but its chapter order is still awaiting curriculum mapping and review. No sequence has been assumed or invented.</p></div>}
        </div>

        <div className="pathway-detail-grid">
          <article><div className="section-kicker">ENTRY REQUIREMENTS</div><h3>{pathway.entryRequirements.length ? 'Recorded requirements' : 'Not specified yet'}</h3>{pathway.entryRequirements.length ? <ul>{pathway.entryRequirements.map((item) => <li key={item}>{item}</li>)}</ul> : <p>Prerequisites will appear here after they are formally mapped and reviewed.</p>}</article>
          <article><div className="section-kicker">ASSESSMENTS</div><h3>{pathway.assessments.length ? 'Planned assessments' : 'Not specified yet'}</h3>{pathway.assessments.length ? <ul>{pathway.assessments.map((item) => <li key={item.id}>{item.title}</li>)}</ul> : <p>Assessment activities have not yet been assigned to this pathway.</p>}</article>
          <article><div className="section-kicker">PROJECTS</div><h3>{pathway.projectIds.length ? 'Linked projects' : 'Not specified yet'}</h3>{pathway.projectIds.length ? <ul>{pathway.projectIds.map((item) => <li key={item}>{item}</li>)}</ul> : <p>Project assignments will be added after the pathway design is reviewed.</p>}</article>
        </div>
        <p className="pathway-catalog-note">KINEMIX learning milestones are internal learning indicators, not formal or accredited qualifications.</p>
        <Link className="btn outline pathway-back-link" href="/learning/pathways">← Back to all pathways</Link>
      </section>

      <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><span className="brand-mark">K<span>✳</span></span><span>KINEMIX</span></Link><p>Where mechanics meets intelligence.<br/>An open space for the curious and the builders.</p><Link className="footer-mail" href="/knowledge/curriculum">Master curriculum ↗</Link></div><div className="footer-bottom"><span>© 2026 KINEMIX · LH-05B7</span><span>CONNECT. EXPLORE. BUILD.</span><Link href="/learning/pathways">ALL PATHWAYS ↑</Link></div></footer>
    </main>
  );
}
