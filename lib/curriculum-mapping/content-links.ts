/**
 * KINEMIX LH-05B4 — explicit curriculum-to-content resolution helpers.
 * Returns only targets recorded in the mapping dataset and resolvable in the
 * current article loader or static lesson route registry.
 */
import { getKnowledgeArticleById } from '../knowledge-articles/loader';
import { getCurriculumChapterMapping, getCurriculumMappingDataset } from './loader';
import type { CurriculumContentTarget } from './types';

export interface ResolvedCurriculumContentLink {
  kind: 'knowledge-article' | 'lesson';
  targetId: string;
  title: string;
  href: string;
  mappingStatus: CurriculumContentTarget['status'];
  sourceStatus?: CurriculumContentTarget['sourceStatus'];
  available: boolean;
  notes?: string;
}

const lessonRoutes: Record<string, { title: string; href: string }> = {
  'EL-M01-C01-L01': {
    title: 'Introduction to Electrical Quantities',
    href: '/lessons/EL-M01-C01-L01',
  },
};

export function getCurriculumContentLinksForChapter(chapterId: string): ResolvedCurriculumContentLink[] {
  const mapping = getCurriculumChapterMapping(chapterId);
  if (!mapping) return [];

  return mapping.content.flatMap<ResolvedCurriculumContentLink>((target) => {
    if (target.kind === 'knowledge-article') {
      const article = getKnowledgeArticleById(target.targetId, { includeUnpublished: true });
      if (!article) return [];
      return [{
        kind: 'knowledge-article' as const,
        targetId: article.id,
        title: article.title,
        href: `/knowledge/articles/${article.slug}`,
        mappingStatus: target.status,
        sourceStatus: article.status,
        available: article.status === 'published',
        notes: target.notes,
      }];
    }

    const lesson = lessonRoutes[target.targetId];
    if (!lesson) return [];
    return [{
      kind: 'lesson' as const,
      targetId: target.targetId,
      title: lesson.title,
      href: lesson.href,
      mappingStatus: target.status,
      available: true,
      notes: target.notes,
    }];
  });
}

export function getCurriculumContentLinksForArticle(articleId: string): ResolvedCurriculumContentLink[] {
  const article = getKnowledgeArticleById(articleId, { includeUnpublished: true });
  if (!article) return [];
  const dataset = getCurriculumMappingDataset();
  return dataset.chapterMappings
    .filter((mapping) => mapping.content.some((target) => target.kind === 'knowledge-article' && target.targetId === articleId))
    .flatMap((mapping) => getCurriculumContentLinksForChapter(mapping.chapterId));
}

export function getCurriculumContentLinksForLesson(lessonId: string): ResolvedCurriculumContentLink[] {
  const dataset = getCurriculumMappingDataset();
  return dataset.chapterMappings
    .filter((mapping) => mapping.content.some((target) => target.kind === 'lesson' && target.targetId === lessonId))
    .flatMap((mapping) => getCurriculumContentLinksForChapter(mapping.chapterId));
}

export function getCurriculumContentLinkCoverage() {
  const dataset = getCurriculumMappingDataset();
  const targets = dataset.chapterMappings.flatMap((mapping) => mapping.content);
  return {
    chapterMappingsWithContent: dataset.chapterMappings.filter((mapping) => mapping.content.length > 0).length,
    articleTargets: targets.filter((target) => target.kind === 'knowledge-article').length,
    lessonTargets: targets.filter((target) => target.kind === 'lesson').length,
    publishedArticles: targets.filter((target) => target.kind === 'knowledge-article' && target.status === 'available').length,
    articlesUnderReview: targets.filter((target) => target.kind === 'knowledge-article' && target.status === 'under-review').length,
    availableLessons: targets.filter((target) => target.kind === 'lesson' && target.status === 'available').length,
  };
}
