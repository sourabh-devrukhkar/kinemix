/**
 * KINEMIX LH-05B1 — Curriculum mapping data types.
 *
 * These types describe explicit links between the LH-05A curriculum inventory,
 * knowledge articles, lessons, shared foundation topics and learning pathways.
 * They define the data contract only; validation and populated mapping data are
 * delivered in later LH-05B phases.
 */

export type CurriculumContentStatus =
  | 'available'
  | 'planned'
  | 'in-development'
  | 'under-review'
  | 'not-mapped';

export type CurriculumMappingRelationType =
  | 'required-prerequisite'
  | 'recommended-prerequisite'
  | 'foundation-support'
  | 'related-topic'
  | 'cross-domain-application'
  | 'advanced-extension';

export type CurriculumContentTargetKind =
  | 'knowledge-article'
  | 'lesson';

export type CurriculumMappingReviewStatus =
  | 'unreviewed'
  | 'pending'
  | 'verified'
  | 'changes-requested';

export type CurriculumLearningLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced';

export interface CurriculumContentTarget {
  /** Target kind determines which identifier and URL convention is used. */
  kind: CurriculumContentTargetKind;
  /** Existing article or lesson ID. Never generate an ID for missing content. */
  targetId: string;
  /** Human-readable title captured for display; optional until target is resolved. */
  title?: string;
  /** Explicit availability state; 'available' requires a verified target in later validation. */
  status: CurriculumContentStatus;
  /** Optional internal route, e.g. /knowledge/articles/example or /lessons/LESSON-ID. */
  href?: string;
  /** Optional note explaining why a resource is planned or unavailable. */
  notes?: string;
  /** Verified source-record status, when the target is a Knowledge Article. */
  sourceStatus?: 'draft' | 'technical-review' | 'educational-review' | 'approved' | 'published' | 'revision';
}

export interface CurriculumChapterMapping {
  /** Stable chapter ID from LH-05A, e.g. EL-M01-C01. */
  chapterId: string;
  /** Stable module ID from LH-05A, e.g. EL-M01. */
  moduleId: string;
  /** Stable domain ID from LH-05A, e.g. EL. */
  domainId: string;
  /** Explicitly linked articles and lessons; an empty array means no links recorded. */
  content: CurriculumContentTarget[];
  /** Overall mapping review state. */
  reviewStatus: CurriculumMappingReviewStatus;
  /** Reviewer or source note; not an approval claim. */
  reviewNote?: string;
  /** ISO-8601 date string when the mapping was last reviewed. */
  reviewedAt?: string;
  /** Schema record version, independent of article/lesson versions. */
  version: string;
}

export interface CurriculumPrerequisiteRelationship {
  id: string;
  sourceChapterId: string;
  targetChapterId: string;
  type: 'required-prerequisite' | 'recommended-prerequisite';
  description?: string;
  reviewStatus: CurriculumMappingReviewStatus;
  reviewedAt?: string;
}

export interface CurriculumFoundationRelationship {
  id: string;
  chapterId: string;
  foundationId: string;
  foundationTopicId: string;
  description?: string;
  reviewStatus: CurriculumMappingReviewStatus;
  reviewedAt?: string;
}

export interface CurriculumCrossDomainRelationship {
  id: string;
  sourceChapterId: string;
  targetChapterId: string;
  type: 'related-topic' | 'cross-domain-application' | 'advanced-extension';
  description?: string;
  reviewStatus: CurriculumMappingReviewStatus;
  reviewedAt?: string;
}

export interface CurriculumPathwayStep {
  id: string;
  order: number;
  chapterId: string;
  /** Optional label specific to this pathway; does not replace the source chapter title. */
  label?: string;
  /** Optional reason the chapter appears at this point in the pathway. */
  rationale?: string;
}

export interface CurriculumPathwayAssessment {
  id: string;
  title: string;
  description?: string;
  type: 'quiz' | 'problem-solving' | 'practical-lab' | 'design' | 'project' | 'reflection' | 'other';
  afterStepId?: string;
}

export interface CurriculumLearningPathway {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description?: string;
  /** Optional until the pathway's intended learner level is formally approved. */
  level?: CurriculumLearningLevel;
  /** Domain IDs included in this pathway. */
  domainIds: string[];
  /** Explicit entry requirements; these must reference known chapter IDs when populated. */
  entryRequirements: string[];
  steps: CurriculumPathwayStep[];
  assessments: CurriculumPathwayAssessment[];
  projectIds: string[];
  status: 'draft' | 'in-development' | 'review' | 'published';
  version: string;
  createdAt: string;
  updatedAt: string;
}


/**
 * Module prerequisite evidence captured verbatim from LH-05A. Module references
 * are candidates for sequencing review, not automatically enforced gates.
 */
export interface CurriculumModulePrerequisiteRecord {
  moduleId: string;
  domainId: string;
  sourcePrerequisiteText: string;
  referencedModuleIds: string[];
  reviewStatus: CurriculumMappingReviewStatus;
  reviewNote?: string;
  reviewedAt?: string;
}

/** Domain-level foundation connection explicitly stated in LH-05A. */
export interface CurriculumDomainFoundationRelationship {
  id: string;
  foundationId: string;
  domainId: string;
  sourceConnectionText: string;
  reviewStatus: CurriculumMappingReviewStatus;
  reviewNote?: string;
  reviewedAt?: string;
}

export interface CurriculumMappingDataset {
  schemaVersion: 1;
  id: string;
  title: string;
  curriculumVersion: string;
  sourceInventory: {
    /** Stable identifier of the LH-05A source inventory. */
    id: 'lh05a-master-inventory';
    expectedChapterCount: number;
    recoveredChapterCount: number;
    unresolvedChapterGaps: number;
  };
  chapterMappings: CurriculumChapterMapping[];
  prerequisiteRelationships: CurriculumPrerequisiteRelationship[];
  foundationRelationships: CurriculumFoundationRelationship[];
  crossDomainRelationships: CurriculumCrossDomainRelationship[];
  modulePrerequisiteRecords: CurriculumModulePrerequisiteRecord[];
  domainFoundationRelationships: CurriculumDomainFoundationRelationship[];
  pathways: CurriculumLearningPathway[];
  createdAt: string;
  updatedAt: string;
}
