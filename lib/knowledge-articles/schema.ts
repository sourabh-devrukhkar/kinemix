import type { KnowledgeArticleStatus, KnowledgeLevel, KnowledgeRelationshipType } from './types';
export const KNOWLEDGE_SCHEMA_VERSION = 1 as const;
export const KNOWLEDGE_LEVELS: readonly KnowledgeLevel[] = ['beginner', 'intermediate', 'advanced'];
export const KNOWLEDGE_ARTICLE_STATUSES: readonly KnowledgeArticleStatus[] = ['draft', 'technical-review', 'educational-review', 'approved', 'published', 'revision'];
export const KNOWLEDGE_RELATIONSHIP_TYPES: readonly KnowledgeRelationshipType[] = ['prerequisite', 'related', 'application', 'foundation', 'advanced-extension'];
export const KNOWLEDGE_ARTICLE_ID_PATTERN = /^[A-Z]{2,5}-KB-[A-Z0-9-]+$/;
export const KNOWLEDGE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const KNOWLEDGE_PILOT_ARTICLE = { id: 'EL-KB-M01-001', slug: 'introduction-to-electrical-quantities', domainId: 'electronics', lessonId: 'EL-M01-C01-L01' } as const;

export const KNOWLEDGE_REVIEW_KINDS = ['technical', 'educational'] as const;
export const KNOWLEDGE_REVIEW_STATUSES = ['pending', 'in-review', 'passed', 'changes-requested'] as const;
export const KNOWLEDGE_CONTRIBUTOR_ROLES = ['author', 'technical-reviewer', 'educational-reviewer', 'editor'] as const;
