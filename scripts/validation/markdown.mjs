import { posix as path } from 'node:path';
import GithubSlugger from 'github-slugger';
import { lint } from 'markdownlint/promise';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';

const parser = unified().use(remarkParse).use(remarkGfm);
const markdownFile = /\.(?:md|markdown)$/i;

function* descendants(node) {
  yield node;
  for (const child of node.children ?? []) yield* descendants(child);
}

function headingText(node) {
  if (node.type === 'html') return '';
  return node.value ?? node.alt ?? node.children?.map(headingText).join('') ?? '';
}

function readDocument(source) {
  const slugger = new GithubSlugger();
  const anchors = new Set();
  const links = [];
  const definitions = new Map();
  const references = [];

  for (const node of descendants(parser.parse(source))) {
    if (node.type === 'heading') anchors.add(slugger.slug(headingText(node)));
    if (node.type === 'link' || node.type === 'image') links.push(node);
    if (node.type === 'definition' && !definitions.has(node.identifier)) {
      definitions.set(node.identifier, node.url);
    }
    if (node.type === 'linkReference' || node.type === 'imageReference') references.push(node);
  }
  for (const reference of references) {
    links.push({ url: definitions.get(reference.identifier), position: reference.position });
  }
  return { anchors, links };
}

export function checkMarkdownLinks(documents, trackedFiles) {
  const files = new Set(trackedFiles);
  const directories = new Set(['.']);
  for (const file of files) {
    for (let parent = path.dirname(file); parent !== '.'; parent = path.dirname(parent)) {
      directories.add(parent);
    }
  }
  const parsed = new Map(Array.from(documents, ([file, source]) => [file, readDocument(source)]));
  const issues = [];

  for (const [file, { links }] of parsed) {
    for (const { url, position } of links) {
      if (!url || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url)) continue;
      const location = `${file}:${position.start.line}`;
      const fragmentIndex = url.indexOf('#');
      const destination = fragmentIndex === -1 ? url : url.slice(0, fragmentIndex);
      let target;
      let fragment;
      try {
        const pathname = decodeURIComponent(destination.split('?')[0]);
        const resolved = pathname.startsWith('/') ? path.normalize(pathname.slice(1)) :
          pathname ? path.join(path.dirname(file), pathname) : file;
        target = resolved.replace(/\/+$/, '');
        fragment = fragmentIndex === -1 ? '' : decodeURIComponent(url.slice(fragmentIndex + 1));
      } catch {
        issues.push(`${location}: invalid URL encoding in ${url}`);
        continue;
      }

      const directory = directories.has(target);
      if (!files.has(target) && !directory) {
        issues.push(`${location}: link target is not tracked: ${url}`);
        continue;
      }
      if (directory) target = path.join(target, 'README.md');
      if (fragment && markdownFile.test(target) && !parsed.get(target)?.anchors.has(fragment)) {
        issues.push(`${location}: missing Markdown heading: ${url}`);
      }
    }
  }
  return issues;
}

export async function validateMarkdown(documents, trackedFiles) {
  const results = await lint({
    strings: Object.fromEntries(documents),
    config: {
      default: false,
      'heading-increment': true,
      'heading-style': { style: 'atx' },
      'no-trailing-spaces': { br_spaces: 2 },
      'no-hard-tabs': true,
      'blanks-around-fences': true,
      'blanks-around-headings': true,
      'blanks-around-lists': true,
      'single-trailing-newline': true,
      'no-reversed-links': true,
      'no-space-in-links': true,
    },
  });
  const formatting = Object.entries(results).flatMap(([file, entries]) =>
    entries.map(({ lineNumber, ruleNames, ruleDescription, errorDetail }) =>
      `${file}:${lineNumber}: ${ruleNames[0]} ${ruleDescription}${errorDetail ? ` (${errorDetail})` : ''}`));
  return [...formatting, ...checkMarkdownLinks(documents, trackedFiles)];
}
