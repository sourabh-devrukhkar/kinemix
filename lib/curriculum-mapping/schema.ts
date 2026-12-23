/** KINEMIX LH-05B1 — constants for the curriculum mapping data contract. */
import type {
  CurriculumContentStatus,
  CurriculumContentTargetKind,
  CurriculumLearningLevel,
  CurriculumMappingRelationType,
  CurriculumMappingReviewStatus,
} from './types';

export const CURRICULUM_MAPPING_SCHEMA_VERSION = 1 as const;

export const CURRICULUM_CONTENT_STATUSES: readonly CurriculumContentStatus[] = [
  'available',
  'planned',
  'in-development',
  'under-review',
  'not-mapped',
];

export const CURRICULUM_CONTENT_TARGET_KINDS: readonly CurriculumContentTargetKind[] = [
  'knowledge-article',
  'lesson',
];

export const CURRICULUM_MAPPING_RELATION_TYPES: readonly CurriculumMappingRelationType[] = [
  'required-prerequisite',
  'recommended-prerequisite',
  'foundation-support',
  'related-topic',
  'cross-domain-application',
  'advanced-extension',
];

export const CURRICULUM_MAPPING_REVIEW_STATUSES: readonly CurriculumMappingReviewStatus[] = [
  'unreviewed',
  'pending',
  'verified',
  'changes-requested',
];

export const CURRICULUM_LEARNING_LEVELS: readonly CurriculumLearningLevel[] = [
  'beginner',
  'intermediate',
  'advanced',
];

export const CURRICULUM_PATHWAY_STATUSES = [
  'draft',
  'in-development',
  'review',
  'published',
] as const;

export const CURRICULUM_PATHWAY_ASSESSMENT_TYPES = [
  'quiz',
  'problem-solving',
  'practical-lab',
  'design',
  'project',
  'reflection',
  'other',
] as const;

/** Stable ID patterns used by the current LH-05A inventory and LH-04 content. */
export const CURRICULUM_DOMAIN_ID_PATTERN = /^[A-Z]{2,5}$/;
export const CURRICULUM_MODULE_ID_PATTERN = /^[A-Z]{2,5}-M\d{2}$/;
export const CURRICULUM_CHAPTER_ID_PATTERN = /^[A-Z]{2,5}-M\d{2}-C\d{2}$/;
export const CURRICULUM_FOUNDATION_ID_PATTERN = /^F\d{2}$/;
export const CURRICULUM_FOUNDATION_TOPIC_ID_PATTERN = /^F\d{2}\.\d{1,2}$/;
export const CURRICULUM_PATHWAY_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Known pilot IDs, provided as references rather than implicit auto-links. */
export const CURRICULUM_MAPPING_PILOT_REFERENCES = {
  domainId: 'EL',
  moduleId: 'EL-M01',
  chapterId: 'EL-M01-C01',
  knowledgeArticleId: 'EL-KB-M01-001',
  lessonId: 'EL-M01-C01-L01',
  foundationId: 'F04',
  foundationTopicId: 'F04.1',
} as const;


/** LH-05B3 relationship review states are deliberately pending until reviewed. */
export const CURRICULUM_RELATIONSHIP_SOURCE = 'lh05a-master-inventory' as const;
