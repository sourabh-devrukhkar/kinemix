/**
 * KINEMIX Knowledge Article Types
 * LH-04B1 · Knowledge Article Data Structure
 *
 * These types define the stable content contract used by future loader,
 * renderer, relationship and review features. They do not implement those
 * features.
 */

export type KnowledgeLevel = 'beginner' | 'intermediate' | 'advanced';

export type KnowledgeArticleStatus =
  | 'draft'
  | 'technical-review'
  | 'educational-review'
  | 'approved'
  | 'published'
  | 'revision';

export type KnowledgeRelationshipType =
  | 'prerequisite'
  | 'related'
  | 'application'
  | 'foundation'
  | 'advanced-extension';

export interface KnowledgeRelationship {
  type: KnowledgeRelationshipType;
  articleId: string;
  /** Optional short explanation of why the articles are connected. */
  description?: string;
}

export interface KnowledgeReference {
  id: string;
  title: string;
  type: 'book' | 'standard' | 'paper' | 'website' | 'datasheet' | 'video' | 'other';
  authors?: string[];
  publisher?: string;
  publicationYear?: number;
  url?: string;
  accessedAt?: string;
  note?: string;
}

export interface KnowledgeTextBlock {
  type: 'text';
  heading?: string;
  paragraphs: string[];
}

export interface KnowledgeEquationBlock {
  type: 'equation';
  heading?: string;
  /** Plain-text or LaTeX expression; rendering is handled in a later milestone. */
  expression: string;
  explanation?: string;
  variables?: Array<{ symbol: string; meaning: string; unit?: string }>;
}

export interface KnowledgeTableBlock {
  type: 'table';
  heading?: string;
  columns: string[];
  rows: string[][];
  caption?: string;
}

export interface KnowledgeImageBlock {
  type: 'image';
  heading?: string;
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
}

export interface KnowledgeDiagramBlock {
  type: 'diagram';
  heading?: string;
  /** Identifier or path for a diagram asset; no renderer is implied here. */
  asset: string;
  alt: string;
  caption?: string;
}

export interface KnowledgeCodeBlock {
  type: 'code';
  heading?: string;
  language: string;
  code: string;
  explanation?: string;
}

export interface KnowledgeWorkedExampleBlock {
  type: 'worked-example';
  heading?: string;
  problem: string;
  steps: Array<{ title?: string; explanation: string; equation?: string }>;
  answer: string;
}

export interface KnowledgeSafetyBlock {
  type: 'safety';
  heading?: string;
  severity: 'notice' | 'caution' | 'warning' | 'danger';
  message: string;
}

export interface KnowledgeListBlock {
  type: 'list';
  heading?: string;
  style: 'ordered' | 'unordered';
  items: string[];
}

export interface KnowledgeCalloutBlock {
  type: 'callout';
  heading?: string;
  tone: 'info' | 'tip' | 'important';
  body: string;
}

export interface KnowledgePracticeBlock {
  type: 'practice';
  heading?: string;
  instructions: string;
  questions?: string[];
}

export type KnowledgeContentBlock =
  | KnowledgeTextBlock
  | KnowledgeEquationBlock
  | KnowledgeTableBlock
  | KnowledgeImageBlock
  | KnowledgeDiagramBlock
  | KnowledgeCodeBlock
  | KnowledgeWorkedExampleBlock
  | KnowledgeSafetyBlock
  | KnowledgeListBlock
  | KnowledgeCalloutBlock
  | KnowledgePracticeBlock;

export interface KnowledgeArticleSection {
  id: string;
  title: string;
  summary?: string;
  blocks: KnowledgeContentBlock[];
}

export interface KnowledgeArticle {
  /** Permanent, unique identifier. Do not change after publication. */
  id: string;
  /** URL-safe article slug. Treat as stable once published. */
  slug: string;
  title: string;
  subtitle?: string;
  summary: string;
  domainId: string;
  /** Optional module/chapter identifiers from the curriculum architecture. */
  moduleId?: string;
  chapterId?: string;
  level: KnowledgeLevel;
  estimatedMinutes?: number;
  tags: string[];
  learningOutcomes: string[];
  prerequisites: KnowledgeRelationship[];
  relationships: KnowledgeRelationship[];
  sections: KnowledgeArticleSection[];
  references: KnowledgeReference[];
  /** IDs of lessons that use or extend this article. */
  lessonIds: string[];
  version: string;
  status: KnowledgeArticleStatus;
  createdAt?: string;
  updatedAt?: string;
  reviewedAt?: string;
  /** Optional internal editorial note; do not display as learner content. */
  editorialNote?: string;
}

/** Small metadata shape for cards and indexes; full article content is excluded. */
export interface KnowledgeArticleSummary {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  summary: string;
  domainId: string;
  level: KnowledgeLevel;
  tags: string[];
  estimatedMinutes?: number;
  status: KnowledgeArticleStatus;
}
