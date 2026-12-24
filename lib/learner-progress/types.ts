/**
 * KINEMIX LH-06B1 — Learner progress data types.
 *
 * Defines the local-first learner journey contract. These types do not
 * implement authentication, persistence, synchronization, or UI.
 */

export type LearnerResourceType =
  | 'lesson'
  | 'chapter'
  | 'module'
  | 'domain'
  | 'pathway'
  | 'knowledge-article'
  | 'assessment'
  | 'project';

export type LearnerProgressStatus =
  | 'not-started'
  | 'in-progress'
  | 'completed'
  | 'needs-revision';

export type LearnerEnrollmentStatus =
  | 'active'
  | 'paused'
  | 'completed'
  | 'withdrawn';

export type LearnerGoalStatus =
  | 'active'
  | 'completed'
  | 'paused'
  | 'cancelled';

export type LearnerAchievementCategory =
  | 'first-steps'
  | 'knowledge-builder'
  | 'lesson-explorer'
  | 'problem-solver'
  | 'practical-engineer'
  | 'project-creator'
  | 'domain-explorer'
  | 'cross-domain-innovator';

export type LearnerActivityType =
  | 'resource-opened'
  | 'progress-started'
  | 'progress-updated'
  | 'resource-completed'
  | 'assessment-attempted'
  | 'goal-created'
  | 'goal-completed'
  | 'achievement-earned'
  | 'enrollment-created'
  | 'enrollment-updated';

export interface LearnerProfile {
  /** Local anonymous profile ID; not an authentication credential. */
  id: string;
  displayName?: string;
  interests: string[];
  experienceLevel?: 'beginner' | 'intermediate' | 'advanced';
  learningGoals: string[];
  preferredLearningStyle?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LearningEnrollment {
  id: string;
  resourceType: 'domain' | 'module' | 'pathway' | 'lesson' | 'project';
  resourceId: string;
  status: LearnerEnrollmentStatus;
  enrolledAt: string;
  updatedAt: string;
  completedAt?: string;
  notes?: string;
}

export interface LearningProgress {
  id: string;
  resourceType: LearnerResourceType;
  resourceId: string;
  status: LearnerProgressStatus;
  /** Integer percentage from 0 through 100. */
  progressPercent: number;
  startedAt?: string;
  completedAt?: string;
  lastAccessedAt: string;
  timeSpentSeconds?: number;
  /** Optional pointer into a lesson; format is owned by the resource. */
  resumePosition?: string;
  notes?: string;
}

export interface AssessmentAttempt {
  id: string;
  assessmentId: string;
  resourceId: string;
  attemptedAt: string;
  /** Optional score as a percentage from 0 through 100. */
  scorePercent?: number;
  passed?: boolean;
  /** Count only; do not store answer content or sensitive data here. */
  questionCount?: number;
  correctCount?: number;
  durationSeconds?: number;
}

export interface LearningGoal {
  id: string;
  title: string;
  description?: string;
  targetResourceIds: string[];
  targetDate?: string;
  status: LearnerGoalStatus;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface AchievementDefinition {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: LearnerAchievementCategory;
  /** Human-readable unlock criteria; evaluation is implemented in a later phase. */
  criteriaDescription: string;
  icon?: string;
  active: boolean;
}

export interface LearnerAchievement {
  id: string;
  achievementDefinitionId: string;
  earnedAt: string;
  relatedResourceIds: string[];
}

export interface LearningActivity {
  id: string;
  type: LearnerActivityType;
  resourceType?: LearnerResourceType;
  resourceId?: string;
  occurredAt: string;
  summary?: string;
}

export interface LearnerProgressState {
  schemaVersion: 1;
  profile: LearnerProfile;
  enrollments: LearningEnrollment[];
  progress: LearningProgress[];
  assessmentAttempts: AssessmentAttempt[];
  goals: LearningGoal[];
  achievements: LearnerAchievement[];
  activities: LearningActivity[];
  createdAt: string;
  updatedAt: string;
}
