import { KNOWLEDGE_ARTICLE_ID_PATTERN, KNOWLEDGE_ARTICLE_STATUSES, KNOWLEDGE_LEVELS, KNOWLEDGE_RELATIONSHIP_TYPES, KNOWLEDGE_SCHEMA_VERSION, KNOWLEDGE_SLUG_PATTERN, KNOWLEDGE_REVIEW_KINDS, KNOWLEDGE_REVIEW_STATUSES, KNOWLEDGE_CONTRIBUTOR_ROLES } from './schema';
import type { KnowledgeArticle, KnowledgeValidationIssue, KnowledgeValidationResult } from './types';
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const isNonEmptyString = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const isStringArray = (value: unknown): value is string[] => Array.isArray(value) && value.every((item) => typeof item === 'string');

export function validateKnowledgeArticle(value: unknown): KnowledgeValidationResult {
  const issues: KnowledgeValidationIssue[] = [];
  const add = (path: string, message: string) => issues.push({ path, message });
  if (!isRecord(value)) return { valid: false, issues: [{ path: '$', message: 'Article must be an object.' }] };
  if (value.schemaVersion !== KNOWLEDGE_SCHEMA_VERSION) add('schemaVersion', `Expected schema version ${KNOWLEDGE_SCHEMA_VERSION}.`);
  if (!isNonEmptyString(value.id) || !KNOWLEDGE_ARTICLE_ID_PATTERN.test(value.id)) add('id', 'Use a permanent uppercase Knowledge Article ID, for example EL-KB-M01-001.');
  if (!isNonEmptyString(value.slug) || !KNOWLEDGE_SLUG_PATTERN.test(value.slug)) add('slug', 'Use a lowercase URL slug with hyphens only.');
  for (const field of ['title', 'summary', 'domainId', 'version', 'createdAt', 'updatedAt'] as const) if (!isNonEmptyString(value[field])) add(field, 'This field is required and must not be empty.');
  if (!KNOWLEDGE_LEVELS.includes(value.level as never)) add('level', 'Level must be beginner, intermediate, or advanced.');
  if (!KNOWLEDGE_ARTICLE_STATUSES.includes(value.status as never)) add('status', 'Article status is not recognised.');
  for (const field of ['tags', 'learningOutcomes', 'prerequisites', 'lessonIds'] as const) if (!isStringArray(value[field])) add(field, 'Expected an array of strings.');
  if (!Array.isArray(value.sections) || value.sections.length === 0) add('sections', 'At least one content section is required.');
  else value.sections.forEach((section, index) => {
    const path = `sections[${index}]`;
    if (!isRecord(section)) { add(path, 'Section must be an object.'); return; }
    if (!isNonEmptyString(section.id)) add(`${path}.id`, 'Section ID is required.');
    if (!isNonEmptyString(section.title)) add(`${path}.title`, 'Section title is required.');
    if (!Array.isArray(section.blocks)) add(`${path}.blocks`, 'Section blocks must be an array.');
    else section.blocks.forEach((block, blockIndex) => {
      const blockPath = `${path}.blocks[${blockIndex}]`;
      if (!isRecord(block)) add(blockPath, 'Content block must be an object.');
      else if (!isNonEmptyString(block.type)) add(`${blockPath}.type`, 'Content block type is required.');
    });
  });
  if (!Array.isArray(value.relationships)) add('relationships', 'Relationships must be an array.');
  else value.relationships.forEach((relationship, index) => {
    const path = `relationships[${index}]`;
    if (!isRecord(relationship)) { add(path, 'Relationship must be an object.'); return; }
    if (!isNonEmptyString(relationship.articleId)) add(`${path}.articleId`, 'Related article ID is required.');
    if (!KNOWLEDGE_RELATIONSHIP_TYPES.includes(relationship.type as never)) add(`${path}.type`, 'Relationship type is not recognised.');
  });
  if (!Array.isArray(value.references)) add('references', 'References must be an array.');
  else value.references.forEach((reference, index) => {
    const path = `references[${index}]`;
    if (!isRecord(reference)) { add(path, 'Reference must be an object.'); return; }
    if (!isNonEmptyString(reference.id)) add(`${path}.id`, 'Reference ID is required.');
    if (!isNonEmptyString(reference.title)) add(`${path}.title`, 'Reference title is required.');
    if (!['book', 'article', 'standard', 'website', 'video', 'other'].includes(reference.type as string)) add(`${path}.type`, 'Reference type is not recognised.');
    if (reference.url !== undefined && !isNonEmptyString(reference.url)) add(`${path}.url`, 'Reference URL must be a non-empty string when supplied.');
    if (reference.year !== undefined && (!Number.isInteger(reference.year) || (reference.year as number) < 0)) add(`${path}.year`, 'Reference year must be a non-negative integer.');
  });
  if (value.reviewedAt !== undefined && !isNonEmptyString(value.reviewedAt)) add('reviewedAt', 'Review date must be a non-empty date string.');
  if (value.quality !== undefined) {
    if (!isRecord(value.quality)) add('quality', 'Quality metadata must be an object.');
    else {
      const quality = value.quality;
      if (quality.contributors !== undefined) {
        if (!Array.isArray(quality.contributors)) add('quality.contributors', 'Contributors must be an array.');
        else quality.contributors.forEach((contributor, index) => {
          const path = `quality.contributors[${index}]`;
          if (!isRecord(contributor)) { add(path, 'Contributor must be an object.'); return; }
          if (!isNonEmptyString(contributor.name)) add(`${path}.name`, 'Contributor name is required.');
          if (!KNOWLEDGE_CONTRIBUTOR_ROLES.includes(contributor.role as never)) add(`${path}.role`, 'Contributor role is not recognised.');
        });
      }
      if (quality.reviews !== undefined) {
        if (!Array.isArray(quality.reviews)) add('quality.reviews', 'Reviews must be an array.');
        else quality.reviews.forEach((review, index) => {
          const path = `quality.reviews[${index}]`;
          if (!isRecord(review)) { add(path, 'Review record must be an object.'); return; }
          if (!isNonEmptyString(review.id)) add(`${path}.id`, 'Review ID is required.');
          if (!KNOWLEDGE_REVIEW_KINDS.includes(review.kind as never)) add(`${path}.kind`, 'Review kind must be technical or educational.');
          if (!KNOWLEDGE_REVIEW_STATUSES.includes(review.status as never)) add(`${path}.status`, 'Review status is not recognised.');
          if (review.reviewer !== undefined && !isNonEmptyString(review.reviewer)) add(`${path}.reviewer`, 'Reviewer must be a non-empty string when supplied.');
        });
      }
      if (quality.revisionHistory !== undefined) {
        if (!Array.isArray(quality.revisionHistory)) add('quality.revisionHistory', 'Revision history must be an array.');
        else quality.revisionHistory.forEach((revision, index) => {
          const path = `quality.revisionHistory[${index}]`;
          if (!isRecord(revision)) { add(path, 'Revision record must be an object.'); return; }
          for (const field of ['version', 'date', 'summary'] as const) if (!isNonEmptyString(revision[field])) add(`${path}.${field}`, 'This revision field is required.');
        });
      }
      for (const field of ['publishedAt', 'nextReviewDueAt'] as const) if (quality[field] !== undefined && !isNonEmptyString(quality[field])) add(`quality.${field}`, 'Date must be a non-empty string when supplied.');
    }
  }
  return { valid: issues.length === 0, issues };
}
export function assertValidKnowledgeArticle(value: unknown): asserts value is KnowledgeArticle {
  const result = validateKnowledgeArticle(value);
  if (!result.valid) throw new Error(`Invalid KINEMIX Knowledge Article:\n${result.issues.map((issue) => `${issue.path}: ${issue.message}`).join('\n')}`);
}
export function validateKnowledgeArticleCollection(articles: readonly unknown[]): KnowledgeValidationResult {
  const issues: KnowledgeValidationIssue[] = []; const ids = new Set<string>(); const slugs = new Set<string>();
  articles.forEach((article, index) => {
    const result = validateKnowledgeArticle(article);
    result.issues.forEach((issue) => issues.push({ path: `articles[${index}].${issue.path}`, message: issue.message }));
    if (isRecord(article)) {
      if (typeof article.id === 'string') { if (ids.has(article.id)) issues.push({ path: `articles[${index}].id`, message: `Duplicate article ID: ${article.id}.` }); ids.add(article.id); }
      if (typeof article.slug === 'string') { if (slugs.has(article.slug)) issues.push({ path: `articles[${index}].slug`, message: `Duplicate article slug: ${article.slug}.` }); slugs.add(article.slug); }
    }
  });
  return { valid: issues.length === 0, issues };
}
