/**
 * KINEMIX LH-05B5 — approved cross-domain pathway catalog.
 * Definitions are intentionally draft until chapter sequences, prerequisites,
 * projects and assessments are explicitly reviewed and populated.
 */
import pathwayData from '../../content/curriculum/pathways/lh05b5-learning-pathways.json';
import type { CurriculumLearningPathway } from './types';
import { validateCurriculumPathways } from './validation';

const pathways = pathwayData as CurriculumLearningPathway[];

export function getCurriculumLearningPathways(): CurriculumLearningPathway[] {
  return pathways;
}

export function getCurriculumLearningPathwayById(id: string): CurriculumLearningPathway | null {
  return pathways.find((pathway) => pathway.id === id) ?? null;
}

export function getCurriculumLearningPathwayBySlug(slug: string): CurriculumLearningPathway | null {
  return pathways.find((pathway) => pathway.slug === slug) ?? null;
}

export function getCurriculumLearningPathwaysByDomain(domainId: string): CurriculumLearningPathway[] {
  return pathways.filter((pathway) => pathway.domainIds.includes(domainId));
}

export function getCurriculumPathwayValidation() {
  return validateCurriculumPathways(pathways);
}


/** Compact catalog summary for future Learning Hub and pathway UI integration. */
export function getCurriculumPathwayCatalogSummary() {
  const validation = getCurriculumPathwayValidation();
  return {
    total: pathways.length,
    draft: pathways.filter((pathway) => pathway.status === 'draft').length,
    inDevelopment: pathways.filter((pathway) => pathway.status === 'in-development').length,
    inReview: pathways.filter((pathway) => pathway.status === 'review').length,
    published: pathways.filter((pathway) => pathway.status === 'published').length,
    valid: validation.valid,
    issues: validation.issues,
  };
}
