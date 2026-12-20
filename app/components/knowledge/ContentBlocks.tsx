import type { ReactNode } from 'react';
import type { KnowledgeTextBlock } from '../../../lib/knowledge-articles/types';

type SharedProps = {
  heading?: string;
  children: ReactNode;
};

function BlockFrame({ heading, children }: SharedProps) {
  return (
    <section className="kb-block">
      {heading ? <h3 className="kb-block-heading">{heading}</h3> : null}
      {children}
    </section>
  );
}

export function TextBlock({ text }: { text?: string }) {
  return <p className="kb-text">{text || ''}</p>;
}

export function HeadingBlock({ heading, text }: { heading?: string; text?: string }) {
  return (
    <div className="kb-inline-heading">
      {heading ? <h3>{heading}</h3> : null}
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function ListBlock({ heading, items, text }: { heading?: string; items?: string[]; text?: string }) {
  const values = items?.length ? items : text ? [text] : [];
  return (
    <BlockFrame heading={heading}>
      <ul className="kb-list">
        {values.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
      </ul>
    </BlockFrame>
  );
}

export function EquationBlock({ heading, expression, caption }: { heading?: string; expression?: string; caption?: string }) {
  return (
    <BlockFrame heading={heading}>
      <div className="kb-equation" role="math">{expression || 'Equation not provided'}</div>
      {caption ? <p className="kb-caption">{caption}</p> : null}
    </BlockFrame>
  );
}

export function TableBlock({ heading, columns, rows, caption }: { heading?: string; columns?: string[]; rows?: string[][]; caption?: string }) {
  return (
    <BlockFrame heading={heading}>
      <div className="kb-table-wrap">
        <table className="kb-table">
          {caption ? <caption>{caption}</caption> : null}
          {columns?.length ? (
            <thead><tr>{columns.map((column, index) => <th key={`${index}-${column}`} scope="col">{column}</th>)}</tr></thead>
          ) : null}
          <tbody>
            {(rows || []).map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </BlockFrame>
  );
}

export function CodeBlock({ heading, language, text, caption }: { heading?: string; language?: string; text?: string; caption?: string }) {
  return (
    <BlockFrame heading={heading}>
      <pre className="kb-code"><code data-language={language || 'text'}>{text || ''}</code></pre>
      {caption ? <p className="kb-caption">{caption}</p> : null}
    </BlockFrame>
  );
}

export function CalloutBlock({ heading, text, tone }: { heading?: string; text?: string; tone?: 'info' | 'tip' | 'warning' | 'success' }) {
  const variant = tone || 'info';
  return (
    <aside className={`kb-callout kb-callout-${variant}`}>
      {heading ? <h3>{heading}</h3> : null}
      <p>{text || ''}</p>
    </aside>
  );
}

export function ImageBlock({ heading, source, alt, caption }: { heading?: string; source?: string; alt?: string; caption?: string }) {
  return (
    <BlockFrame heading={heading}>
      {source ? <figure className="kb-figure">
        <img src={source} alt={alt || ''} loading="lazy" />
        {caption ? <figcaption>{caption}</figcaption> : null}
      </figure> : <p className="kb-empty-media">Image source has not been provided.</p>}
    </BlockFrame>
  );
}

export function DiagramBlock({ heading, source, alt, caption }: { heading?: string; source?: string; alt?: string; caption?: string }) {
  return (
    <BlockFrame heading={heading}>
      {source ? <figure className="kb-figure kb-diagram">
        <img src={source} alt={alt || 'Technical diagram'} loading="lazy" />
        {caption ? <figcaption>{caption}</figcaption> : null}
      </figure> : <p className="kb-empty-media">Diagram asset has not been provided.</p>}
    </BlockFrame>
  );
}

export function WorkedExampleBlock({ heading, text, steps, caption }: { heading?: string; text?: string; steps?: string[]; caption?: string }) {
  return (
    <BlockFrame heading={heading || 'Worked example'}>
      {text ? <p className="kb-worked-problem">{text}</p> : null}
      {steps?.length ? (
        <ol className="kb-steps">
          {steps.map((step, index) => <li key={`${index}-${step}`}><span className="kb-step-number">{String(index + 1).padStart(2, '0')}</span><span>{step}</span></li>)}
        </ol>
      ) : null}
      {caption ? <p className="kb-caption">{caption}</p> : null}
    </BlockFrame>
  );
}

export function SafetyWarningBlock({ heading, text, tone }: { heading?: string; text?: string; tone?: 'info' | 'tip' | 'warning' | 'success' }) {
  return (
    <aside className={`kb-safety kb-safety-${tone === 'warning' ? 'warning' : 'notice'}`} role="note">
      <span className="kb-safety-label">SAFETY NOTE</span>
      {heading ? <h3>{heading}</h3> : null}
      <p>{text || ''}</p>
    </aside>
  );
}

export function ContentBlockRenderer({ block }: { block: KnowledgeTextBlock }) {
  switch (block.type) {
    case 'text':
      return <TextBlock text={block.text} />;
    case 'heading':
      return <HeadingBlock heading={block.heading} text={block.text} />;
    case 'list':
      return <ListBlock heading={block.heading} items={block.items} text={block.text} />;
    case 'equation':
      return <EquationBlock heading={block.heading} expression={block.expression} caption={block.caption} />;
    case 'table':
      return <TableBlock heading={block.heading} columns={block.columns} rows={block.rows} caption={block.caption} />;
    case 'code':
      return <CodeBlock heading={block.heading} language={block.language} text={block.text} caption={block.caption} />;
    case 'callout':
      return <CalloutBlock heading={block.heading} text={block.text} tone={block.tone} />;
    case 'image':
      return <ImageBlock heading={block.heading} source={block.source} alt={block.alt} caption={block.caption} />;
    case 'diagram':
      return <DiagramBlock heading={block.heading} source={block.source} alt={block.alt} caption={block.caption} />;
    case 'worked-example':
      return <WorkedExampleBlock heading={block.heading} text={block.text} steps={block.steps} caption={block.caption} />;
    case 'safety-warning':
      return <SafetyWarningBlock heading={block.heading} text={block.text} tone={block.tone} />;
    default: {
      const exhaustiveCheck: never = block.type;
      return <p className="kb-unsupported">Unsupported content block: {exhaustiveCheck}</p>;
    }
  }
}

export function ContentBlockList({ blocks }: { blocks: KnowledgeTextBlock[] }) {
  return (
    <div className="kb-content-blocks">
      {blocks.map((block, index) => <ContentBlockRenderer key={`${block.type}-${block.id || index}`} block={block} />)}
    </div>
  );
}
