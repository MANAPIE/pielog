import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const POSTS = 'src/content/posts';
const PAGES = new Set(['about', 'posts', 'search', 'tags']);
const posts = new Map();
const errors = [];
let links = 0;

for (const entry of readdirSync(POSTS, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const file = ['index.mdx', 'index.md']
    .map((name) => join(POSTS, entry.name, name))
    .find((path) => existsSync(path));
  if (!file) {
    errors.push(`${entry.name}: 본문 파일 없음`);
    continue;
  }
  const source = readFileSync(file, 'utf8');
  const frontmatter = source.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  posts.set(entry.name, { file, source, draft: /^draft:\s*true\b/m.test(frontmatter) });
}

for (const { file, source, draft } of posts.values()) {
  // 코드 블록과 인라인 코드 안의 링크는 예시이므로 제외
  const body = source
    .replace(/^(`{3,}|~{3,})[\s\S]*?^\1/gm, '')
    .replace(/`[^`\n]*`/g, '');

  for (const [, url] of body.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    const path = url.split(/[?#]/)[0];
    const [first, ...rest] = path.split('/').filter(Boolean);
    if (!first || /\.\w+$/.test(path)) continue;

    links += 1;
    const target = posts.get(first);
    if (!path.endsWith('/')) errors.push(`${file}: 끝 슬래시 없음 ${url}`);
    if (rest.length === 0 && !target && !PAGES.has(first)) errors.push(`${file}: 없는 글 ${url}`);
    // draft 글은 운영에서 404이므로 공개 글에서 링크할 수 없음
    if (target?.draft && !draft) errors.push(`${file}: 공개 전인 글 ${url}`);
  }
}

console.log(`글 ${posts.size}편, 내부 링크 ${links}개 확인, 문제 ${errors.length}개`);
if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
