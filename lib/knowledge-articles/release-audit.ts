import { knowledgeDomains, foundationLibraries } from '../knowledge';
import { getKnowledgeTopicEntries } from './catalog';
import { getKnowledgeArticles, getKnowledgeArticleById, validateKnowledgeLibrary } from './loader';
import { getKnowledgeLessonCoverage } from './learning-links';

export interface KnowledgeReleaseAudit {
  domainLibraries: number;
  foundationLibraries: number;
  collections: number;
  topics: number;
  mappedTopics: number;
  unmappedTopics: number;
  articles: number;
  draftArticles: number;
  publishedArticles: number;
  articlesWithLessons: number;
  linkedLessons: number;
  checksPassed: number;
  checksTotal: number;
  issues: string[];
}

export function getKnowledgeReleaseAudit(): KnowledgeReleaseAudit {
  const topics = getKnowledgeTopicEntries();
  const articles = getKnowledgeArticles({ includeUnpublished: true });
  const lessonCoverage = getKnowledgeLessonCoverage();
  const validation = validateKnowledgeLibrary();
  const issues: string[] = [];
  const checks = [
    { name: 'Nine domain collections are present', pass: knowledgeDomains.length === 9 },
    { name: 'Six foundation collections are present', pass: foundationLibraries.length === 6 },
    { name: 'Current collection maps contain 90 topic entries', pass: topics.length === 90 },
    { name: 'Article records pass schema validation', pass: validation.valid },
    { name: 'Topic IDs are unique', pass: new Set(topics.map((topic) => topic.id)).size === topics.length },
    { name: 'Article IDs are unique', pass: new Set(articles.map((article) => article.id)).size === articles.length },
    { name: 'Article slugs are unique', pass: new Set(articles.map((article) => article.slug)).size === articles.length },
  ];

  validation.issues.forEach((issue) => issues.push(`${issue.path}: ${issue.message}`));

  articles.forEach((article) => {
    article.relationships.forEach((relationship, index) => {
      if (!getKnowledgeArticleById(relationship.articleId, { includeUnpublished: true })) {
        issues.push(`${article.id}.relationships[${index}]: target article ${relationship.articleId} does not exist.`);
      }
    });
    article.lessonIds.forEach((lessonId) => {
      // The current static lesson route catalogue contains this explicitly implemented lesson.
      if (lessonId !== 'EL-M01-C01-L01') {
        issues.push(`${article.id}.lessonIds: lesson ${lessonId} is not present in the current static lesson route catalogue.`);
      }
    });
  });

  checks.push(
    { name: 'All article relationship targets resolve', pass: issues.every((issue) => !issue.includes('.relationships[')) },
    { name: 'All linked lessons resolve to current lesson routes', pass: issues.every((issue) => !issue.includes('.lessonIds:')) },
  );

  checks.forEach((check) => {
    if (!check.pass && !issues.some((issue) => issue.startsWith(check.name))) issues.push(`CHECK FAILED: ${check.name}.`);
  });

  return {
    domainLibraries: knowledgeDomains.length,
    foundationLibraries: foundationLibraries.length,
    collections: knowledgeDomains.length + foundationLibraries.length,
    topics: topics.length,
    mappedTopics: topics.filter((topic) => topic.articles.length > 0).length,
    unmappedTopics: topics.filter((topic) => topic.articles.length === 0).length,
    articles: articles.length,
    draftArticles: articles.filter((article) => article.status === 'draft').length,
    publishedArticles: articles.filter((article) => article.status === 'published').length,
    articlesWithLessons: lessonCoverage.articlesWithLessons,
    linkedLessons: lessonCoverage.linkedLessonCount,
    checksPassed: checks.filter((check) => check.pass).length,
    checksTotal: checks.length,
    issues,
  };
}
