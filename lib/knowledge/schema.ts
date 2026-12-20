/**
 * KINEMIX Knowledge Article Schema
 * LH-04B1 · Shared identifiers and structural constants.
 *
 * This file intentionally has no runtime validation or data loading.
 * Those responsibilities are scheduled for LH-04B2.
 */

import type {
  KnowledgeArticle,
  KnowledgeArticleStatus,
  KnowledgeContentBlock,
  KnowledgeLevel,
  KnowledgeRelationshipType,
} from './types';

export const KNOWLEDGE_ARTICLE_SCHEMA_VERSION = '1.0.0' as const;

export const KNOWLEDGE_LEVELS = [
  'beginner',
  'intermediate',
  'advanced',
] as const satisfies readonly KnowledgeLevel[];

export const KNOWLEDGE_ARTICLE_STATUSES = [
  'draft',
  'technical-review',
  'educational-review',
  'approved',
  'published',
  'revision',
] as const satisfies readonly KnowledgeArticleStatus[];

export const KNOWLEDGE_RELATIONSHIP_TYPES = [
  'prerequisite',
  'related',
  'application',
  'foundation',
  'advanced-extension',
] as const satisfies readonly KnowledgeRelationshipType[];

export const KNOWLEDGE_CONTENT_BLOCK_TYPES = [
  'text',
  'equation',
  'table',
  'image',
  'diagram',
  'code',
  'worked-example',
  'safety',
  'list',
  'callout',
  'practice',
] as const satisfies readonly KnowledgeContentBlock['type'][];

/**
 * Canonical pilot metadata for LH-04B implementation.
 * The article content itself will be authored in a later content milestone.
 */
export const ELECTRONICS_PILOT_ARTICLE = {
  id: 'EL-KB-M01-001',
  slug: 'introduction-to-electrical-quantities',
  title: 'Introduction to Electrical Quantities',
  domainId: 'electronics',
  moduleId: 'EL-M01',
  chapterId: 'EL-M01-C01',
  level: 'beginner',
  lessonIds: ['EL-M01-C01-L01'],
} as const;

/** Compile-time contract helper; returns the supplied article unchanged. */
export function defineKnowledgeArticle<T extends KnowledgeArticle>(article: T): T {
  return article;
}
