/**
 * KINEMIX LH-04B5 — reusable article and curriculum-topic relationship engine.
 *
 * Relationships are stored as explicit, reviewable records. This module does
 * not infer or fabricate curriculum links. Topic records can represent every
 * chapter/topic in domain and foundation libraries, even before an article
 * exists for that topic.
 */
import type { KnowledgeArticle, KnowledgeArticleRelationship, KnowledgeRelationshipType } from './types';

export type KnowledgeLibraryKind = 'domain' | 'foundation';
export type KnowledgeRelationshipTargetKind = 'article' | 'topic';

export interface KnowledgeTopicReference {
  /** Permanent topic key, e.g. EL-M01-C01. */
  topicId: string;
  title: string;
  libraryKind: KnowledgeLibraryKind;
  libraryId: string;
  moduleId?: string;
  chapterId?: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  articleId?: string;
}

export interface KnowledgeTopicRelationship {
  sourceTopicId: string;
  targetTopicId: string;
  type: KnowledgeRelationshipType;
  label?: string;
  description?: string;
  /** False until a subject-matter reviewer verifies the connection. */
  verified: boolean;
}

export interface KnowledgeRelationshipGroup {
  type: KnowledgeRelationshipType;
  title: string;
  items: KnowledgeArticleRelationship[];
}

export const KNOWLEDGE_RELATIONSHIP_GROUPS: readonly {
  type: KnowledgeRelationshipType;
  title: string;
  description: string;
}[] = [
  { type: 'prerequisite', title: 'Learn these first', description: 'Topics that provide necessary prior knowledge.' },
  { type: 'related', title: 'Related topics', description: 'Closely connected concepts worth exploring.' },
  { type: 'foundation', title: 'Foundation connections', description: 'Shared mathematics, science, programming and engineering foundations.' },
  { type: 'application', title: 'Engineering applications', description: 'Where this knowledge is applied in engineering practice.' },
  { type: 'advanced-extension', title: 'Go deeper', description: 'More advanced topics that build on this one.' },
];

export function groupArticleRelationships(
  relationships: readonly KnowledgeArticleRelationship[],
): KnowledgeRelationshipGroup[] {
  return KNOWLEDGE_RELATIONSHIP_GROUPS.map(({ type, title }) => ({
    type,
    title,
    items: relationships.filter((item) => item.type === type),
  }));
}

export function getIncomingArticleRelationships(
  articleId: string,
  articles: readonly KnowledgeArticle[],
): Array<{ article: KnowledgeArticle; relationship: KnowledgeArticleRelationship }> {
  const incoming: Array<{ article: KnowledgeArticle; relationship: KnowledgeArticleRelationship }> = [];
  for (const article of articles) {
    for (const relationship of article.relationships) {
      if (relationship.articleId === articleId) incoming.push({ article, relationship });
    }
  }
  return incoming;
}

/** Validate explicit topic-to-topic links and report missing topic IDs. */
export function validateTopicRelationships(
  topics: readonly KnowledgeTopicReference[],
  relationships: readonly KnowledgeTopicRelationship[],
): string[] {
  const known = new Set(topics.map((topic) => topic.topicId));
  const issues: string[] = [];
  const seen = new Set<string>();
  for (let index = 0; index < relationships.length; index += 1) {
    const relationship = relationships[index];
    const key = `${relationship.sourceTopicId}|${relationship.type}|${relationship.targetTopicId}`;
    if (seen.has(key)) issues.push(`relationships[${index}]: duplicate relationship ${key}.`);
    seen.add(key);
    if (!known.has(relationship.sourceTopicId)) issues.push(`relationships[${index}].sourceTopicId: unknown topic "${relationship.sourceTopicId}".`);
    if (!known.has(relationship.targetTopicId)) issues.push(`relationships[${index}].targetTopicId: unknown topic "${relationship.targetTopicId}".`);
    if (relationship.sourceTopicId === relationship.targetTopicId) issues.push(`relationships[${index}]: a topic cannot link to itself.`);
  }
  return issues;
}

/** Return an article's mapped topic identity when a curriculum catalogue is available. */
export function getArticleTopic(article: KnowledgeArticle, topics: readonly KnowledgeTopicReference[]): KnowledgeTopicReference | undefined {
  const topicId = article.chapterId || article.moduleId;
  return topics.find((topic) => topic.topicId === topicId || topic.articleId === article.id);
}
