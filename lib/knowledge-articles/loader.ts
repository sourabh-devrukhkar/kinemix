import pilotElectronicsArticle from '../../content/knowledge/electronics/EL-KB-M01-001';
import { assertValidKnowledgeArticle, validateKnowledgeArticleCollection } from './validation';
import type { KnowledgeArticle, KnowledgeValidationResult } from './types';

// Static imports keep the article library compatible with Next.js static export.
const articles: readonly KnowledgeArticle[] = [pilotElectronicsArticle];

export function getKnowledgeArticles(options: { includeUnpublished?: boolean } = {}): KnowledgeArticle[] {
  const result = validateKnowledgeArticleCollection(articles);
  if (!result.valid) throw new Error(formatKnowledgeValidationErrors(result));
  return articles.filter((article) => options.includeUnpublished || article.status === 'published');
}

export function getKnowledgeArticleBySlug(slug: string, options: { includeUnpublished?: boolean } = {}): KnowledgeArticle | undefined {
  return getKnowledgeArticles(options).find((article) => article.slug === slug);
}

export function getKnowledgeArticleById(id: string, options: { includeUnpublished?: boolean } = {}): KnowledgeArticle | undefined {
  return getKnowledgeArticles(options).find((article) => article.id === id);
}

export function getKnowledgeArticleSlugs(options: { includeUnpublished?: boolean } = {}): string[] {
  return getKnowledgeArticles(options).map((article) => article.slug);
}

export function validateKnowledgeLibrary(): KnowledgeValidationResult {
  return validateKnowledgeArticleCollection(articles);
}

export function formatKnowledgeValidationErrors(result: KnowledgeValidationResult): string {
  return result.issues.map((issue) => `${issue.path}: ${issue.message}`).join('\n');
}

// Validate individual records at module load so invalid content fails early.
articles.forEach(assertValidKnowledgeArticle);
