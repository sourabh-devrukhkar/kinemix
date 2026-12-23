/**
 * KINEMIX LH-05B2 — curriculum mapping data loader.
 * The JSON dataset is intentionally explicit and statically imported for export.
 */
import mappingData from '../../content/curriculum/mappings/lh05b2-curriculum-mapping.json';
import type { CurriculumMappingDataset } from './types';
import { validateCurriculumMappingDataset } from './validation';

const dataset = mappingData as CurriculumMappingDataset;

export function getCurriculumMappingDataset(): CurriculumMappingDataset {
  return dataset;
}

export function getCurriculumChapterMapping(chapterId: string) {
  return dataset.chapterMappings.find((item) => item.chapterId === chapterId) ?? null;
}

export function getCurriculumMappingsByDomain(domainId: string) {
  return dataset.chapterMappings.filter((item) => item.domainId === domainId);
}

export function getCurriculumMappingsByModule(moduleId: string) {
  return dataset.chapterMappings.filter((item) => item.moduleId === moduleId);
}

export function getCurriculumMappingsByContentTarget(targetId: string) {
  return dataset.chapterMappings.filter((item) =>
    item.content.some((target) => target.targetId === targetId),
  );
}

export function getCurriculumMappingValidation() {
  return validateCurriculumMappingDataset(dataset);
}
