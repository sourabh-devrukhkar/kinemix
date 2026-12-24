/** KINEMIX LH-06B1 — schema constants and stable validation rules. */
import type {
  LearnerAchievementCategory,
  LearnerActivityType,
  LearnerEnrollmentStatus,
  LearnerGoalStatus,
  LearnerProgressStatus,
  LearnerResourceType,
} from './types';

export const LEARNER_PROGRESS_SCHEMA_VERSION = 1 as const;

export const LEARNER_RESOURCE_TYPES: readonly LearnerResourceType[] = [
  'lesson',
  'chapter',
  'module',
  'domain',
  'pathway',
  'knowledge-article',
  'assessment',
  'project',
];

export const LEARNER_PROGRESS_STATUSES: readonly LearnerProgressStatus[] = [
  'not-started',
  'in-progress',
  'completed',
  'needs-revision',
];

export const LEARNER_ENROLLMENT_STATUSES: readonly LearnerEnrollmentStatus[] = [
  'active',
  'paused',
  'completed',
  'withdrawn',
];

export const LEARNER_GOAL_STATUSES: readonly LearnerGoalStatus[] = [
  'active',
  'completed',
  'paused',
  'cancelled',
];

export const LEARNER_ACHIEVEMENT_CATEGORIES: readonly LearnerAchievementCategory[] = [
  'first-steps',
  'knowledge-builder',
  'lesson-explorer',
  'problem-solver',
  'practical-engineer',
  'project-creator',
  'domain-explorer',
  'cross-domain-innovator',
];

export const LEARNER_ACTIVITY_TYPES: readonly LearnerActivityType[] = [
  'resource-opened',
  'progress-started',
  'progress-updated',
  'resource-completed',
  'assessment-attempted',
  'goal-created',
  'goal-completed',
  'achievement-earned',
  'enrollment-created',
  'enrollment-updated',
];

/** Progress is always represented as an integer percentage in this range. */
export const LEARNER_PROGRESS_MIN = 0;
export const LEARNER_PROGRESS_MAX = 100;

/** Local-first storage contract; this phase does not implement storage access. */
export const LEARNER_PROGRESS_STORAGE = {
  mode: 'local-browser',
  privacy: 'private-by-default',
  synchronized: false,
  schemaVersion: LEARNER_PROGRESS_SCHEMA_VERSION,
} as const;
