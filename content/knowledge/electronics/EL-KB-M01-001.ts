import type { KnowledgeArticle } from '../../../lib/knowledge-articles/types';

/** Starter article record for the LH-03 Electronics pilot. */
const article: KnowledgeArticle = {
  schemaVersion: 1,
  id: 'EL-KB-M01-001',
  slug: 'introduction-to-electrical-quantities',
  title: 'Introduction to Electrical Quantities',
  subtitle: 'Charge, voltage, current, resistance and power',
  summary: 'An introductory reference connecting the main electrical quantities used to describe simple circuits.',
  domainId: 'electronics',
  moduleId: 'EL-M01',
  chapterId: 'EL-M01-C01',
  level: 'beginner',
  estimatedMinutes: 35,
  tags: ['electricity', 'voltage', 'current', 'resistance', 'power', 'circuits'],
  learningOutcomes: [
    'Identify electric charge, voltage, current and resistance.',
    'Describe the relationship between voltage, current and resistance using Ohm’s law.',
    'Recognise the purpose of common electrical measuring instruments.',
  ],
  prerequisites: ['Basic arithmetic', 'SI units and prefixes'],
  relationships: [],
  sections: [
    {
      id: 'electrical-quantities-overview',
      title: 'Electrical quantities at a glance',
      summary: 'The fundamental quantities used to describe a simple electrical circuit.',
      blocks: [
        { type: 'text', text: 'Electrical circuits are described using measurable quantities. Charge describes an electrical property of matter; current describes the rate of flow of charge; voltage describes energy transferred per unit charge; and resistance describes opposition to current.' },
        { type: 'table', columns: ['Quantity', 'Symbol', 'SI unit', 'Unit symbol'], rows: [['Charge', 'Q', 'coulomb', 'C'], ['Current', 'I', 'ampere', 'A'], ['Voltage', 'V', 'volt', 'V'], ['Resistance', 'R', 'ohm', 'Ω'], ['Power', 'P', 'watt', 'W']] },
      ],
    },
    {
      id: 'ohms-law',
      title: 'Ohm’s law',
      summary: 'A useful relationship for many resistive circuit calculations.',
      blocks: [
        { type: 'equation', expression: 'V = I × R', caption: 'Voltage equals current multiplied by resistance.' },
        { type: 'worked-example', heading: 'Example', text: 'A 1 kΩ resistor carries 5 mA. The voltage across it is V = 0.005 A × 1000 Ω = 5 V.', steps: ['Convert 5 mA to 0.005 A.', 'Multiply current by resistance.', 'State the result as 5 V.'] },
      ],
    },
    {
      id: 'measurement-and-safety',
      title: 'Measurement and safe practice',
      blocks: [
        { type: 'text', text: 'A voltmeter is connected in parallel to measure potential difference. An ammeter is connected in series to measure current. A multimeter can perform several measurement functions when configured correctly.' },
        { type: 'safety-warning', tone: 'warning', text: 'For beginner practical work, use a regulated, isolated low-voltage supply only. Do not work on mains circuits. Check component ratings and meter connections before energising a circuit.' },
      ],
    },
  ],
  references: [],
  lessonIds: ['EL-M01-C01-L01'],
  version: '1.0.0',
  status: 'draft',
  createdAt: '2026-12-20',
  updatedAt: '2026-12-20',
  quality: {
    reviews: [
      { id: 'EL-KB-M01-001-TECH', kind: 'technical', status: 'pending' },
      { id: 'EL-KB-M01-001-EDU', kind: 'educational', status: 'pending' },
    ],
    revisionHistory: [
      { version: '1.0.0', date: '2026-12-20', summary: 'Initial pilot article record.' },
    ],
  },
};

export default article;
