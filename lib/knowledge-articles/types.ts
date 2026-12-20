/** KINEMIX Knowledge Library article types. */
export type KnowledgeLevel = 'beginner' | 'intermediate' | 'advanced';
export type KnowledgeArticleStatus = 'draft' | 'technical-review' | 'educational-review' | 'approved' | 'published' | 'revision';
export type KnowledgeRelationshipType = 'prerequisite' | 'related' | 'application' | 'foundation' | 'advanced-extension';
export interface KnowledgeArticleRelationship { articleId: string; type: KnowledgeRelationshipType; label?: string; description?: string; }
export interface KnowledgeReference { id: string; title: string; author?: string; publisher?: string; year?: number; url?: string; type: 'book' | 'article' | 'standard' | 'website' | 'video' | 'other'; accessedAt?: string; }
export interface KnowledgeTextBlock {
  type: 'text' | 'heading' | 'list' | 'equation' | 'table' | 'code' | 'callout' | 'image' | 'diagram' | 'worked-example' | 'safety-warning';
  id?: string; heading?: string; text?: string; items?: string[]; expression?: string; language?: string; caption?: string; source?: string;
  columns?: string[]; rows?: string[][]; tone?: 'info' | 'tip' | 'warning' | 'success'; alt?: string; steps?: string[];
}
export interface KnowledgeArticleSection { id: string; title: string; summary?: string; blocks: KnowledgeTextBlock[]; }
export type KnowledgeReviewKind = 'technical' | 'educational';
export type KnowledgeReviewStatus = 'pending' | 'in-review' | 'passed' | 'changes-requested';
export interface KnowledgeContributor {
  name: string;
  role: 'author' | 'technical-reviewer' | 'educational-reviewer' | 'editor';
  affiliation?: string;
}
export interface KnowledgeReviewRecord {
  id: string;
  kind: KnowledgeReviewKind;
  status: KnowledgeReviewStatus;
  reviewer?: string;
  reviewedAt?: string;
  notes?: string;
}
export interface KnowledgeRevisionRecord {
  version: string;
  date: string;
  summary: string;
  author?: string;
}
export interface KnowledgeQualityMetadata {
  contributors?: KnowledgeContributor[];
  reviews?: KnowledgeReviewRecord[];
  revisionHistory?: KnowledgeRevisionRecord[];
  publishedAt?: string;
  nextReviewDueAt?: string;
}
export interface KnowledgeArticle {
  schemaVersion: 1; id: string; slug: string; title: string; subtitle?: string; summary: string; domainId: string;
  moduleId?: string; chapterId?: string; level: KnowledgeLevel; estimatedMinutes?: number; tags: string[];
  learningOutcomes: string[]; prerequisites: string[]; relationships: KnowledgeArticleRelationship[]; sections: KnowledgeArticleSection[];
  references: KnowledgeReference[]; lessonIds: string[]; version: string; status: KnowledgeArticleStatus;
  reviewedAt?: string; quality?: KnowledgeQualityMetadata; createdAt: string; updatedAt: string;
}
export interface KnowledgeValidationIssue { path: string; message: string; }
export interface KnowledgeValidationResult { valid: boolean; issues: KnowledgeValidationIssue[]; }
