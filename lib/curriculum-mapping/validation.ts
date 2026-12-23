/**
 * KINEMIX LH-05B2 — deterministic validation for curriculum mapping records.
 * This validator checks references and structural integrity without inferring
 * missing relationships or treating planned content as published.
 */
import inventory from '../../content/curriculum/lh05a-master-inventory.json';
import { getKnowledgeArticleById } from '../knowledge-articles/loader';
import type { CurriculumMappingDataset } from './types';
import {
  CURRICULUM_CHAPTER_ID_PATTERN,
  CURRICULUM_DOMAIN_ID_PATTERN,
  CURRICULUM_MODULE_ID_PATTERN,
  CURRICULUM_FOUNDATION_ID_PATTERN,
  CURRICULUM_FOUNDATION_TOPIC_ID_PATTERN,
  CURRICULUM_PATHWAY_SLUG_PATTERN,
} from './schema';

export interface CurriculumMappingValidationIssue {
  severity: 'error' | 'warning';
  code: string;
  message: string;
  recordId?: string;
}

export interface CurriculumMappingValidationReport {
  valid: boolean;
  expectedChapterCount: number;
  recoveredChapterCount: number;
  mappingRecordCount: number;
  mappedChapterCount: number;
  unmappedChapterCount: number;
  articleTargetCount: number;
  lessonTargetCount: number;
  availableTargetCount: number;
  underReviewTargetCount: number;
  verifiedArticleTargetCount: number;
  verifiedLessonTargetCount: number;
  relationshipCounts: {
    prerequisites: number;
    foundations: number;
    crossDomain: number;
    modulePrerequisites: number;
    domainFoundations: number;
    pathways: number;
  };
  issues: CurriculumMappingValidationIssue[];
}

const knownDomains = new Set(inventory.domains.map((domain) => domain.id));
const knownModules = new Set(
  inventory.domains.flatMap((domain) => domain.modules.map((module) => module.id)),
);
const knownChapters = new Set(
  inventory.domains.flatMap((domain) =>
    domain.modules.flatMap((module) => module.chapters.map((chapter) => chapter.id)),
  ),
);
const knownFoundationIds = new Set(inventory.foundations.map((foundation) => foundation.id));
const knownFoundationTopicIds = new Set(
  inventory.foundations.flatMap((foundation) =>
    foundation.topics.map((topic: { id: string }) => topic.id),
  ),
);

/** Mirrors the lesson IDs returned by app/lessons/[lessonId]/page.tsx static params. */
const publishedLessonRouteIds = new Set(['EL-M01-C01-L01']);

export function validateCurriculumMappingDataset(
  dataset: CurriculumMappingDataset,
): CurriculumMappingValidationReport {
  const issues: CurriculumMappingValidationIssue[] = [];
  const seenChapterIds = new Set<string>();

  if (dataset.schemaVersion !== 1) {
    issues.push({ severity: 'error', code: 'UNSUPPORTED_SCHEMA', message: 'Unsupported mapping schema version.' });
  }

  if (dataset.sourceInventory.id !== 'lh05a-master-inventory') {
    issues.push({ severity: 'error', code: 'SOURCE_INVENTORY_ID', message: 'Dataset does not reference the LH-05A master inventory.' });
  }

  if (dataset.sourceInventory.expectedChapterCount !== inventory.counts.expectedDomainChapterOutlines ||
      dataset.sourceInventory.recoveredChapterCount !== inventory.counts.capturedDomainChapterOutlines ||
      dataset.sourceInventory.unresolvedChapterGaps !== inventory.counts.unresolvedChapterOutlineGaps) {
    issues.push({ severity: 'error', code: 'SOURCE_COUNTS_MISMATCH', message: 'Mapping source counts do not match the LH-05A inventory.' });
  }

  for (const record of dataset.chapterMappings) {
    if (!CURRICULUM_CHAPTER_ID_PATTERN.test(record.chapterId)) {
      issues.push({ severity: 'error', code: 'INVALID_CHAPTER_ID', message: `Invalid chapter ID: ${record.chapterId}`, recordId: record.chapterId });
    }
    if (seenChapterIds.has(record.chapterId)) {
      issues.push({ severity: 'error', code: 'DUPLICATE_CHAPTER_MAPPING', message: `Duplicate mapping for ${record.chapterId}.`, recordId: record.chapterId });
    }
    seenChapterIds.add(record.chapterId);

    if (!knownChapters.has(record.chapterId)) {
      issues.push({ severity: 'error', code: 'UNKNOWN_CHAPTER', message: `Chapter ${record.chapterId} is not in LH-05A.`, recordId: record.chapterId });
    }
    if (!knownModules.has(record.moduleId) || !CURRICULUM_MODULE_ID_PATTERN.test(record.moduleId)) {
      issues.push({ severity: 'error', code: 'UNKNOWN_MODULE', message: `Unknown module ${record.moduleId}.`, recordId: record.chapterId });
    }
    if (!knownDomains.has(record.domainId) || !CURRICULUM_DOMAIN_ID_PATTERN.test(record.domainId)) {
      issues.push({ severity: 'error', code: 'UNKNOWN_DOMAIN', message: `Unknown domain ${record.domainId}.`, recordId: record.chapterId });
    }
    if (!record.content.length && record.reviewStatus === 'verified') {
      issues.push({ severity: 'error', code: 'VERIFIED_WITHOUT_CONTENT', message: 'A mapping with no content cannot be marked verified.', recordId: record.chapterId });
    }
    for (const target of record.content) {
      if (!target.targetId.trim()) {
        issues.push({ severity: 'error', code: 'EMPTY_CONTENT_TARGET', message: 'Content target ID cannot be empty.', recordId: record.chapterId });
      }
      if (target.kind === 'knowledge-article') {
        const article = getKnowledgeArticleById(target.targetId, { includeUnpublished: true });
        if (!article) {
          issues.push({ severity: 'error', code: 'UNKNOWN_ARTICLE_TARGET', message: `Knowledge article ${target.targetId} does not exist in the article loader.`, recordId: record.chapterId });
        } else {
          if (article.chapterId !== record.chapterId) {
            issues.push({ severity: 'error', code: 'ARTICLE_CHAPTER_MISMATCH', message: `Article ${target.targetId} belongs to ${article.chapterId}, not ${record.chapterId}.`, recordId: record.chapterId });
          }
          if (target.sourceStatus && target.sourceStatus !== article.status) {
            issues.push({ severity: 'error', code: 'ARTICLE_STATUS_MISMATCH', message: `Stored status for article ${target.targetId} does not match its source record.`, recordId: record.chapterId });
          }
          if (target.href !== `/knowledge/articles/${article.slug}`) {
            issues.push({ severity: 'error', code: 'ARTICLE_ROUTE_MISMATCH', message: `Article route for ${target.targetId} does not match its slug.`, recordId: record.chapterId });
          }
        }
      }
      if (target.kind === 'lesson') {
        if (!publishedLessonRouteIds.has(target.targetId)) {
          issues.push({ severity: 'error', code: 'UNKNOWN_LESSON_ROUTE', message: `Lesson ${target.targetId} is not in the current static lesson route registry.`, recordId: record.chapterId });
        }
        const linkedArticle = getKnowledgeArticleById('EL-KB-M01-001', { includeUnpublished: true });
        if (linkedArticle && linkedArticle.lessonIds.indexOf(target.targetId) === -1) {
          issues.push({ severity: 'warning', code: 'LESSON_NOT_LISTED_BY_ARTICLE', message: `Lesson ${target.targetId} is not explicitly listed by the pilot article.`, recordId: record.chapterId });
        }
      }
      if (target.status === 'available' && !target.href) {
        issues.push({ severity: 'warning', code: 'AVAILABLE_WITHOUT_ROUTE', message: `Available target ${target.targetId} has no internal route.`, recordId: record.chapterId });
      }
    }
  }

  for (const relation of dataset.prerequisiteRelationships) {
    if (!knownChapters.has(relation.sourceChapterId) || !knownChapters.has(relation.targetChapterId)) {
      issues.push({ severity: 'error', code: 'UNKNOWN_PREREQUISITE_CHAPTER', message: `Prerequisite relationship ${relation.id} references an unknown chapter.`, recordId: relation.id });
    }
  }
  for (const relation of dataset.foundationRelationships) {
    if (!knownChapters.has(relation.chapterId) ||
        !knownFoundationIds.has(relation.foundationId) ||
        !knownFoundationTopicIds.has(relation.foundationTopicId) ||
        !CURRICULUM_FOUNDATION_ID_PATTERN.test(relation.foundationId) ||
        !CURRICULUM_FOUNDATION_TOPIC_ID_PATTERN.test(relation.foundationTopicId)) {
      issues.push({ severity: 'error', code: 'UNKNOWN_FOUNDATION_REFERENCE', message: `Foundation relationship ${relation.id} contains an unknown reference.`, recordId: relation.id });
    }
  }
  for (const relation of dataset.crossDomainRelationships) {
    if (!knownChapters.has(relation.sourceChapterId) || !knownChapters.has(relation.targetChapterId)) {
      issues.push({ severity: 'error', code: 'UNKNOWN_CROSS_DOMAIN_CHAPTER', message: `Cross-domain relationship ${relation.id} references an unknown chapter.`, recordId: relation.id });
    }
  }
  for (const record of dataset.modulePrerequisiteRecords ?? []) {
    if (!knownModules.has(record.moduleId) || !knownDomains.has(record.domainId)) {
      issues.push({ severity: 'error', code: 'UNKNOWN_MODULE_PREREQUISITE_SOURCE', message: `Module prerequisite record ${record.moduleId} references an unknown module or domain.`, recordId: record.moduleId });
    }
    for (const targetModuleId of record.referencedModuleIds) {
      if (!knownModules.has(targetModuleId)) {
        issues.push({ severity: 'error', code: 'UNKNOWN_MODULE_PREREQUISITE_TARGET', message: `Module ${record.moduleId} references unknown prerequisite module ${targetModuleId}.`, recordId: record.moduleId });
      }
    }
  }
  for (const relation of dataset.domainFoundationRelationships ?? []) {
    if (!knownDomains.has(relation.domainId) || !knownFoundationIds.has(relation.foundationId)) {
      issues.push({ severity: 'error', code: 'UNKNOWN_DOMAIN_FOUNDATION_REFERENCE', message: `Domain-foundation relationship ${relation.id} contains an unknown reference.`, recordId: relation.id });
    }
  }

  for (const pathway of dataset.pathways) {
    if (!CURRICULUM_PATHWAY_SLUG_PATTERN.test(pathway.slug)) {
      issues.push({ severity: 'error', code: 'INVALID_PATHWAY_SLUG', message: `Invalid pathway slug ${pathway.slug}.`, recordId: pathway.id });
    }
    for (const step of pathway.steps) {
      if (!knownChapters.has(step.chapterId)) {
        issues.push({ severity: 'error', code: 'UNKNOWN_PATHWAY_CHAPTER', message: `Pathway ${pathway.id} references unknown chapter ${step.chapterId}.`, recordId: pathway.id });
      }
    }
  }

  const articleTargetCount = dataset.chapterMappings.reduce(
    (total, record) => total + record.content.filter((target) => target.kind === 'knowledge-article').length, 0,
  );
  const lessonTargetCount = dataset.chapterMappings.reduce(
    (total, record) => total + record.content.filter((target) => target.kind === 'lesson').length, 0,
  );
  const mappedChapterCount = dataset.chapterMappings.filter((record) => record.content.length > 0).length;

  return {
    valid: !issues.some((issue) => issue.severity === 'error'),
    expectedChapterCount: dataset.sourceInventory.expectedChapterCount,
    recoveredChapterCount: dataset.sourceInventory.recoveredChapterCount,
    mappingRecordCount: dataset.chapterMappings.length,
    mappedChapterCount,
    unmappedChapterCount: dataset.chapterMappings.length - mappedChapterCount,
    articleTargetCount,
    lessonTargetCount,
    availableTargetCount: dataset.chapterMappings.reduce(
      (total, record) => total + record.content.filter((target) => target.status === 'available').length, 0,
    ),
    verifiedArticleTargetCount: dataset.chapterMappings.reduce((total, record) => total + record.content.filter((target) => target.kind === 'knowledge-article' && Boolean(getKnowledgeArticleById(target.targetId, { includeUnpublished: true }))).length, 0),
    verifiedLessonTargetCount: dataset.chapterMappings.reduce((total, record) => total + record.content.filter((target) => target.kind === 'lesson' && publishedLessonRouteIds.has(target.targetId)).length, 0),
    underReviewTargetCount: dataset.chapterMappings.reduce(
      (total, record) => total + record.content.filter((target) => target.status === 'under-review').length, 0,
    ),
    relationshipCounts: {
      prerequisites: dataset.prerequisiteRelationships.length,
      foundations: dataset.foundationRelationships.length,
      crossDomain: dataset.crossDomainRelationships.length,
      modulePrerequisites: (dataset.modulePrerequisiteRecords ?? []).length,
      domainFoundations: (dataset.domainFoundationRelationships ?? []).length,
      pathways: dataset.pathways.length,
    },
    issues,
  };
}


/** Validate pathway catalog records without requiring unfinished draft steps. */
export function validateCurriculumPathways(
  pathways: import('./types').CurriculumLearningPathway[],
): { valid: boolean; pathwayCount: number; issues: CurriculumMappingValidationIssue[] } {
  const issues: CurriculumMappingValidationIssue[] = [];
  const ids = new Set<string>();
  const slugs = new Set<string>();
  for (const pathway of pathways) {
    if (ids.has(pathway.id)) {
      issues.push({ severity: 'error', code: 'DUPLICATE_PATHWAY_ID', message: `Duplicate pathway ID ${pathway.id}.`, recordId: pathway.id });
    }
    if (slugs.has(pathway.slug) || !CURRICULUM_PATHWAY_SLUG_PATTERN.test(pathway.slug)) {
      issues.push({ severity: 'error', code: 'INVALID_OR_DUPLICATE_PATHWAY_SLUG', message: `Invalid or duplicate pathway slug ${pathway.slug}.`, recordId: pathway.id });
    }
    ids.add(pathway.id);
    slugs.add(pathway.slug);
    for (const domainId of pathway.domainIds) {
      if (!knownDomains.has(domainId)) {
        issues.push({ severity: 'error', code: 'UNKNOWN_PATHWAY_DOMAIN', message: `Pathway ${pathway.id} references unknown domain ${domainId}.`, recordId: pathway.id });
      }
    }
    const stepOrders = new Set<number>();
    for (const step of pathway.steps) {
      if (!knownChapters.has(step.chapterId)) {
        issues.push({ severity: 'error', code: 'UNKNOWN_PATHWAY_CHAPTER', message: `Pathway ${pathway.id} references unknown chapter ${step.chapterId}.`, recordId: pathway.id });
      }
      if (!Number.isInteger(step.order) || step.order < 1 || stepOrders.has(step.order)) {
        issues.push({ severity: 'error', code: 'INVALID_PATHWAY_STEP_ORDER', message: `Pathway ${pathway.id} has an invalid or duplicate step order.`, recordId: pathway.id });
      }
      stepOrders.add(step.order);
    }
    if (pathway.status === 'published' && pathway.steps.length === 0) {
      issues.push({ severity: 'error', code: 'PUBLISHED_PATHWAY_WITHOUT_STEPS', message: `Published pathway ${pathway.id} has no learning steps.`, recordId: pathway.id });
    }
  }
  return {
    valid: !issues.some((issue) => issue.severity === 'error'),
    pathwayCount: pathways.length,
    issues,
  };
}
