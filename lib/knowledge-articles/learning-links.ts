import { getKnowledgeArticles } from './loader';
import { getKnowledgeTopicById } from './catalog';
import type { KnowledgeArticle } from './types';

export interface KnowledgeLessonLink {
  lessonId: string;
  article: KnowledgeArticle;
  href: string;
}

/** Returns lesson links only when an article explicitly lists the lesson ID. */
export function getKnowledgeArticlesForLesson(lessonId: string): KnowledgeArticle[] {
  return getKnowledgeArticles({ includeUnpublished: true })
    .filter((article) => article.lessonIds.indexOf(lessonId) !== -1);
}

/** Resolves the existing topic -> article -> lesson mapping without inventing links. */
export function getKnowledgeLessonsForTopic(topicId: string): KnowledgeLessonLink[] {
  const topic = getKnowledgeTopicById(topicId);
  if (!topic) return [];
  return topic.articles.reduce<KnowledgeLessonLink[]>((links, article) => {
    article.lessonIds.forEach((lessonId) => {
      links.push({
        lessonId,
        article,
        href: `/lessons/${lessonId}`,
      });
    });
    return links;
  }, []);
}

/** Small coverage summary for explicitly recorded article/lesson connections. */
export function getKnowledgeLessonCoverage() {
  const articles = getKnowledgeArticles({ includeUnpublished: true });
  const lessonIds = articles.reduce<string[]>((ids, article) => {
    article.lessonIds.forEach((lessonId) => {
      if (ids.indexOf(lessonId) === -1) ids.push(lessonId);
    });
    return ids;
  }, []);
  return {
    articlesWithLessons: articles.filter((article) => article.lessonIds.length > 0).length,
    linkedLessonCount: lessonIds.length,
    lessonIds,
  };
}
