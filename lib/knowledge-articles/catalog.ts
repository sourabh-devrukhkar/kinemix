import { knowledgeDomains, foundationLibraries } from '../knowledge';
import { getKnowledgeArticles } from './loader';
import type { KnowledgeArticle } from './types';

export type KnowledgeTopicKind = 'domain' | 'foundation';

export interface KnowledgeTopicEntry {
  id: string;
  slug: string;
  title: string;
  collectionSlug: string;
  collectionTitle: string;
  collectionKind: KnowledgeTopicKind;
  description: string;
  articles: KnowledgeArticle[];
}

/**
 * This catalogue reflects the topic areas currently present in lib/knowledge.ts.
 * It does not claim to represent all 900 chapter outlines from the master curriculum.
 */
const ARTICLE_TOPIC_MAP: Record<string, string[]> = {
  'domain--electronics--electrical-quantities': ['EL-KB-M01-001'],
  'foundation--electronics-and-digital-technology--voltage-current-and-resistance': ['EL-KB-M01-001'],
};

function slugify(value: string): string {
  return value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function getKnowledgeTopicEntries(): KnowledgeTopicEntry[] {
  const articles = getKnowledgeArticles({ includeUnpublished: true });
  const collections = [
    ...knowledgeDomains.map((item) => ({ ...item, kind: 'domain' as const })),
    ...foundationLibraries.map((item) => ({ ...item, kind: 'foundation' as const })),
  ];

  return collections.flatMap((collection) => collection.topics.map((topic) => {
    const topicSlug = slugify(topic);
    const id = `${collection.kind}--${collection.slug}--${topicSlug}`;
    const mappedIds = ARTICLE_TOPIC_MAP[id] || [];
    return {
      id,
      slug: topicSlug,
      title: topic,
      collectionSlug: collection.slug,
      collectionTitle: collection.title,
      collectionKind: collection.kind,
      description: `Explore this topic within ${collection.title}.`,
      articles: mappedIds.map((articleId) => articles.find((article) => article.id === articleId))
        .filter((article): article is KnowledgeArticle => Boolean(article)),
    };
  }));
}

export function getKnowledgeTopicById(id: string): KnowledgeTopicEntry | undefined {
  return getKnowledgeTopicEntries().find((topic) => topic.id === id);
}

export function getKnowledgeTopicIds(): string[] {
  return getKnowledgeTopicEntries().map((topic) => topic.id);
}

export function getKnowledgeTopicCoverage() {
  const topics = getKnowledgeTopicEntries();
  return {
    total: topics.length,
    mapped: topics.filter((topic) => topic.articles.length > 0).length,
    unmapped: topics.filter((topic) => topic.articles.length === 0).length,
  };
}
