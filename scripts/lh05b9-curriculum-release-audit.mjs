#!/usr/bin/env node
/**
 * KINEMIX LH-05B9 — deterministic curriculum release audit.
 * Uses the committed LH-05A inventory and LH-05B mapping/pathway JSON.
 * Does not infer missing chapter headings or approve pending relationships.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(here, '..');
const readJson = (relative) => JSON.parse(fs.readFileSync(path.join(project, relative), 'utf8'));
const inventory = readJson('content/curriculum/lh05a-master-inventory.json');
const dataset = readJson('content/curriculum/mappings/lh05b2-curriculum-mapping.json');
const pathways = readJson('content/curriculum/pathways/lh05b5-learning-pathways.json');

const errors = [];
const warnings = [];
const check = (condition, code, message) => {
  if (!condition) errors.push({ code, message });
};
const warn = (condition, code, message) => {
  if (!condition) warnings.push({ code, message });
};

const domains = new Map(inventory.domains.map((d) => [d.id, d]));
const modules = new Map();
const chapters = new Map();
const foundations = new Map();
const foundationTopics = new Set();
for (const domain of inventory.domains) {
  for (const module of domain.modules) {
    modules.set(module.id, { ...module, domainId: domain.id });
    for (const chapter of module.chapters) {
      chapters.set(chapter.id, { ...chapter, moduleId: module.id, domainId: domain.id });
    }
  }
}
for (const foundation of inventory.foundations) {
  foundations.set(foundation.id, foundation);
  for (const topic of foundation.topics) foundationTopics.add(topic.id);
}

const expected = inventory.counts.expectedDomainChapterOutlines;
const recovered = inventory.counts.capturedDomainChapterOutlines;
const gaps = inventory.reconciliation.gaps ?? [];
check(inventory.domains.length === 9, 'DOMAIN_COUNT', `Expected 9 domains; found ${inventory.domains.length}.`);
check([...modules.keys()].length === 81, 'MODULE_COUNT', `Expected 81 modules; found ${modules.size}.`);
check(chapters.size === recovered, 'INVENTORY_CHAPTER_COUNT', `Inventory declares ${recovered} recovered chapters; found ${chapters.size}.`);
check(expected === 810 && recovered === 807 && gaps.length === 3,
  'SOURCE_RECONCILIATION', `Expected 810 planned / 807 recovered / 3 unresolved; found ${expected}/${recovered}/${gaps.length}.`);
check(inventory.foundations.length === 6 && foundationTopics.size === 62,
  'FOUNDATION_INVENTORY', `Expected 6 foundations and 62 topics; found ${foundations.size}/${foundationTopics.size}.`);

const mappingIds = new Set();
for (const record of dataset.chapterMappings) {
  check(!mappingIds.has(record.chapterId), 'DUPLICATE_MAPPING', `Duplicate chapter mapping ${record.chapterId}.`);
  mappingIds.add(record.chapterId);
  const source = chapters.get(record.chapterId);
  check(Boolean(source), 'UNKNOWN_MAPPING_CHAPTER', `Mapping references unknown chapter ${record.chapterId}.`);
  if (source) {
    check(record.moduleId === source.moduleId, 'MAPPING_MODULE_MISMATCH', `${record.chapterId} has module ${record.moduleId}; expected ${source.moduleId}.`);
    check(record.domainId === source.domainId, 'MAPPING_DOMAIN_MISMATCH', `${record.chapterId} has domain ${record.domainId}; expected ${source.domainId}.`);
  }
  check(Array.isArray(record.content), 'MAPPING_CONTENT_ARRAY', `${record.chapterId} content must be an array.`);
  for (const target of record.content ?? []) {
    check(Boolean(target.targetId?.trim()), 'EMPTY_TARGET_ID', `${record.chapterId} contains an empty content target ID.`);
    check(['knowledge-article', 'lesson'].includes(target.kind), 'INVALID_TARGET_KIND', `${record.chapterId} has unsupported target kind ${target.kind}.`);
    check(['available', 'planned', 'in-development', 'under-review', 'not-mapped'].includes(target.status),
      'INVALID_TARGET_STATUS', `${record.chapterId} has unsupported target status ${target.status}.`);
    if (target.kind === 'knowledge-article') {
      check(target.targetId === 'EL-KB-M01-001', 'UNVERIFIED_ARTICLE_TARGET',
        `Article target ${target.targetId} is not in the audited pilot reference set.`);
      check(target.href === '/knowledge/articles/introduction-to-electrical-quantities',
        'ARTICLE_HREF_MISMATCH', `Article target ${target.targetId} has an unexpected route.`);
    }
    if (target.kind === 'lesson') {
      check(target.targetId === 'EL-M01-C01-L01', 'UNVERIFIED_LESSON_TARGET',
        `Lesson target ${target.targetId} is not in the audited static lesson route set.`);
      check(target.href === '/lessons/EL-M01-C01-L01',
        'LESSON_HREF_MISMATCH', `Lesson target ${target.targetId} has an unexpected route.`);
    }
  }
}
check(mappingIds.size === recovered, 'MAPPING_RECORD_COUNT', `Expected ${recovered} mapping records; found ${mappingIds.size}.`);
for (const chapterId of chapters.keys()) {
  check(mappingIds.has(chapterId), 'MISSING_MAPPING_RECORD', `No mapping record exists for recovered chapter ${chapterId}.`);
}

for (const relation of dataset.prerequisiteRelationships ?? []) {
  check(chapters.has(relation.sourceChapterId) && chapters.has(relation.targetChapterId),
    'PREREQUISITE_REFERENCE', `Prerequisite ${relation.id} references an unknown chapter.`);
}
for (const relation of dataset.foundationRelationships ?? []) {
  check(chapters.has(relation.chapterId) && foundations.has(relation.foundationId) && foundationTopics.has(relation.foundationTopicId),
    'FOUNDATION_REFERENCE', `Foundation relationship ${relation.id} references an unknown record.`);
}
for (const relation of dataset.crossDomainRelationships ?? []) {
  check(chapters.has(relation.sourceChapterId) && chapters.has(relation.targetChapterId),
    'CROSS_DOMAIN_REFERENCE', `Cross-domain relationship ${relation.id} references an unknown chapter.`);
}
for (const record of dataset.modulePrerequisiteRecords ?? []) {
  check(modules.has(record.moduleId) && domains.has(record.domainId),
    'MODULE_PREREQUISITE_SOURCE', `Module prerequisite record ${record.moduleId} has an unknown source.`);
  for (const target of record.referencedModuleIds ?? []) {
    check(modules.has(target), 'MODULE_PREREQUISITE_TARGET', `${record.moduleId} references unknown module ${target}.`);
  }
  warn(record.reviewStatus === 'pending', 'PREREQUISITE_REVIEW_STATE',
    `Module prerequisite ${record.moduleId} is not pending review; confirm before treating it as approved.`);
}
for (const relation of dataset.domainFoundationRelationships ?? []) {
  check(domains.has(relation.domainId) && foundations.has(relation.foundationId),
    'DOMAIN_FOUNDATION_REFERENCE', `Domain-foundation relation ${relation.id} references an unknown record.`);
  warn(relation.reviewStatus === 'pending', 'FOUNDATION_REVIEW_STATE',
    `Domain-foundation relation ${relation.id} is not pending review; confirm before treating it as approved.`);
}

const pathwayIds = new Set();
const pathwaySlugs = new Set();
for (const pathway of pathways) {
  check(!pathwayIds.has(pathway.id), 'DUPLICATE_PATHWAY_ID', `Duplicate pathway ID ${pathway.id}.`);
  check(!pathwaySlugs.has(pathway.slug), 'DUPLICATE_PATHWAY_SLUG', `Duplicate pathway slug ${pathway.slug}.`);
  pathwayIds.add(pathway.id);
  pathwaySlugs.add(pathway.slug);
  check(Boolean(pathway.title?.trim() && pathway.summary?.trim()), 'PATHWAY_METADATA', `Pathway ${pathway.id} is missing title or summary.`);
  check(['draft', 'in-development', 'review', 'published'].includes(pathway.status), 'PATHWAY_STATUS', `Pathway ${pathway.id} has invalid status.`);
  check(Array.isArray(pathway.domainIds) && pathway.domainIds.length >= 2, 'PATHWAY_DOMAINS', `Pathway ${pathway.id} needs at least two domain IDs.`);
  for (const domainId of pathway.domainIds ?? []) {
    check(domains.has(domainId), 'PATHWAY_DOMAIN_REFERENCE', `Pathway ${pathway.id} references unknown domain ${domainId}.`);
  }
  for (const step of pathway.steps ?? []) {
    check(chapters.has(step.chapterId), 'PATHWAY_CHAPTER_REFERENCE', `Pathway ${pathway.id} references unknown chapter ${step.chapterId}.`);
  }
  if (pathway.status === 'draft') {
    warn((pathway.steps?.length ?? 0) === 0, 'DRAFT_PATHWAY_STEPS',
      `Draft pathway ${pathway.id} has steps; verify these are explicitly approved before publication.`);
  }
}
check(pathways.length === 8, 'PATHWAY_COUNT', `Expected 8 approved pathway concepts; found ${pathways.length}.`);
check(pathways.every((p) => p.status === 'draft'), 'PATHWAY_LIFECYCLE',
  'All eight pathways are expected to remain Draft until detailed sequences and requirements are approved.');

const mappedRecords = dataset.chapterMappings.filter((r) => (r.content ?? []).length > 0);
const targets = dataset.chapterMappings.flatMap((r) => r.content ?? []);
const report = {
  phase: 'LH-05B9',
  generatedAt: new Date().toISOString(),
  result: errors.length ? 'FAIL' : 'PASS',
  sourceInventory: { expectedChapters: expected, recoveredChapters: recovered, unresolvedGaps: gaps.length },
  curriculum: {
    domains: inventory.domains.length,
    modules: modules.size,
    chapterMappingRecords: dataset.chapterMappings.length,
    mappedChapters: mappedRecords.length,
    unmappedChapters: dataset.chapterMappings.length - mappedRecords.length,
    contentTargets: targets.length,
    articleTargets: targets.filter((t) => t.kind === 'knowledge-article').length,
    lessonTargets: targets.filter((t) => t.kind === 'lesson').length,
    modulePrerequisiteRecords: (dataset.modulePrerequisiteRecords ?? []).length,
    explicitModulePrerequisiteEdges: (dataset.modulePrerequisiteRecords ?? []).reduce((n, r) => n + (r.referencedModuleIds ?? []).length, 0),
    domainFoundationRelationships: (dataset.domainFoundationRelationships ?? []).length,
    chapterPrerequisiteRelationships: (dataset.prerequisiteRelationships ?? []).length,
    chapterFoundationRelationships: (dataset.foundationRelationships ?? []).length,
    crossDomainChapterRelationships: (dataset.crossDomainRelationships ?? []).length,
    pathways: pathways.length,
    pathwayStatuses: Object.fromEntries(['draft', 'in-development', 'review', 'published'].map((s) => [s, pathways.filter((p) => p.status === s).length])),
  },
  unresolvedSourceGaps: gaps,
  errors,
  warnings,
};
const outDir = path.join(project, 'reports');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'lh05b9-curriculum-release-audit.json'), JSON.stringify(report, null, 2) + '\n');
const lines = [
  '# LH-05B9 Curriculum Release Audit',
  '',
  `**Result:** ${report.result}`,
  '',
  '## Verified inventory',
  '',
  `- Domains: ${report.curriculum.domains}`,
  `- Modules: ${report.curriculum.modules}`,
  `- Planned chapter outlines: ${expected}`,
  `- Recovered chapter outlines and mapping records: ${recovered}`,
  `- Unresolved source gaps: ${gaps.length}`,
  `- Mapped chapters with explicit content links: ${mappedRecords.length}`,
  `- Chapters with no explicit content links: ${dataset.chapterMappings.length - mappedRecords.length}`,
  `- Content targets: ${targets.length} (${report.curriculum.articleTargets} article, ${report.curriculum.lessonTargets} lesson)`,
  `- Module prerequisite source records: ${report.curriculum.modulePrerequisiteRecords}; explicit module edges: ${report.curriculum.explicitModulePrerequisiteEdges}`,
  `- Domain-foundation relationships: ${report.curriculum.domainFoundationRelationships}`,
  `- Chapter prerequisite/foundation/cross-domain relationships: ${report.curriculum.chapterPrerequisiteRelationships}/${report.curriculum.chapterFoundationRelationships}/${report.curriculum.crossDomainChapterRelationships}`,
  `- Learning pathways: ${pathways.length} (all Draft expected)`,
  '',
  '## Source reconciliation gaps retained',
  '',
  ...gaps.map((gap) => `- ${gap.domain}, Module ${gap.moduleNumber}, missing chapter ${gap.missingChapterNumber}: ${gap.status}`),
  '',
  '## Audit findings',
  '',
  ...(errors.length ? errors.map((e) => `- ERROR ${e.code}: ${e.message}`) : ['- No release-blocking structural errors detected.']),
  ...(warnings.length ? warnings.map((w) => `- WARNING ${w.code}: ${w.message}`) : ['- No warnings.']),
  '',
  'This audit verifies structural consistency and explicit references only. It does not certify educational correctness, approve pending relationships, publish draft content, or fill missing source material.',
  '',
];
fs.writeFileSync(path.join(outDir, 'lh05b9-curriculum-release-audit.md'), lines.join('\n'));
console.log(`LH-05B9 audit ${report.result}: ${errors.length} error(s), ${warnings.length} warning(s).`);
console.log(`Inventory ${recovered}/${expected}; ${gaps.length} source gaps; ${pathways.length} pathways.`);
if (errors.length) process.exitCode = 1;
