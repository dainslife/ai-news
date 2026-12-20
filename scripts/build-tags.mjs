#!/usr/bin/env node
// Deterministic topic tags for ai-news digest posts.
//
//   node _bin/build-tags.mjs
//
// Reads _posts/*.md, matches a fixed keyword vocabulary against each digest body, and writes:
//   _data/post-tags.yml   <post path>: [slug, ...]
//   _data/tags.yml        <slug>: { label, count }
//   tags/<slug>.md        one Jekyll page per tag (permalink /tag/<slug>/)
// Nothing is written into the posts themselves, so the publishing cron never touches this.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const POSTS = path.join(ROOT, "_posts");
const DATA = path.join(ROOT, "_data");
const TAGS_DIR = path.join(ROOT, "tags");

/** tag vocabulary — slug, display label, regex over the raw markdown */
const RULES = [
  ["openai", "OpenAI", /OpenAI|GPT-[0-9]|ChatGPT|\bCodex\b|DALL·E|Sora/i],
  ["anthropic", "Anthropic", /Anthropic|\bClaude\b/i],
  ["google", "Google", /Google|Gemini|DeepMind|Nano Banana|\bVeo\b|\bImagen\b/i],
  ["deepseek", "DeepSeek", /DeepSeek/i],
  ["meta", "Meta", /\bMeta\b|\bLlama\b/i],
  ["xai", "xAI", /\bxAI\b|\bGrok\b/i],
  ["mistral", "Mistral", /Mistral/i],
  ["qwen", "Qwen", /\bQwen\b|Alibaba|알리바바/i],
  ["baidu", "Baidu", /Baidu|바이두/i],
  ["korea", "한국", /🇰🇷|한국|Kakao|카카오|Kanana|Naver|네이버|LG AI|업스테이지/i],
  ["open-weights", "오픈 웨이트", /오픈\s?웨이트|Hugging Face|HF 공개|오픈소스 모델|가중치 공개/],
  ["coding-agents", "코딩 에이전트", /Claude Code|Cursor|OpenCode|Copilot|Codex CLI|에이전트 IDE/i],
  ["pricing", "가격", /\$\s?\d+(\.\d+)?\s*(\/|per)\s*(M|1M|백만)|가격 동결|가격 인하|가격 인상|요금제/],
  ["benchmarks", "벤치마크", /Artificial Analysis|벤치마크|Terminal-Bench|성능 순위|Leaderboard/],
  ["hardware", "하드웨어", /NVIDIA|GPU|TPU|Ascend|엔비디아|반도체|Huawei/],
  ["safety", "안전·규제", /안전|규제|소송|저작권|정부|정책 변경/],
];

/** a tag has to separate something: drop it unless at least MIN_POSTS posts carry it */
const MIN_POSTS = 2;

const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"');

function frontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { fm: m[1], body: m[2] } : { fm: "", body: raw };
}

const files = fs.readdirSync(POSTS).filter((f) => f.endsWith(".md")).sort();
const postTags = {};
for (const f of files) {
  const raw = fs.readFileSync(path.join(POSTS, f), "utf8");
  const { fm, body } = frontmatter(raw);
  if (/^category:\s*slop/m.test(fm) || /^categories:.*slop/m.test(fm)) continue; // owner's own posts stay untagged
  const slugs = RULES.filter(([, , re]) => re.test(body)).map(([slug]) => slug);
  postTags[`_posts/${f}`] = slugs;
}

const counts = new Map();
for (const slugs of Object.values(postTags)) for (const s of slugs) counts.set(s, (counts.get(s) || 0) + 1);
const keep = new Set([...counts.entries()].filter(([, n]) => n >= MIN_POSTS).map(([s]) => s));
for (const [p, slugs] of Object.entries(postTags)) postTags[p] = slugs.filter((s) => keep.has(s));

const ruled = new Map(RULES.map(([slug, label]) => [slug, label]));
const sorted = [...counts.entries()].filter(([s]) => keep.has(s)).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

fs.mkdirSync(DATA, { recursive: true });
fs.writeFileSync(
  path.join(DATA, "post-tags.yml"),
  Object.entries(postTags)
    .map(([p, slugs]) => (slugs.length ? `"${p}":\n${slugs.map((s) => `  - ${s}`).join("\n")}` : `"${p}": []`))
    .join("\n") + "\n",
  "utf8",
);
fs.writeFileSync(
  path.join(DATA, "tags.yml"),
  sorted.map(([slug, n]) => `${slug}:\n  label: "${esc(ruled.get(slug))}"\n  count: ${n}`).join("\n") + "\n",
  "utf8",
);

fs.mkdirSync(TAGS_DIR, { recursive: true });
const wanted = new Set(sorted.map(([slug]) => `${slug}.md`));
for (const f of fs.readdirSync(TAGS_DIR)) {
  if (f.endsWith(".md") && !wanted.has(f)) fs.unlinkSync(path.join(TAGS_DIR, f));
}
for (const [slug, n] of sorted) {
  fs.writeFileSync(
    path.join(TAGS_DIR, `${slug}.md`),
    `---\nlayout: tag\ntag: ${slug}\ntag_label: "${esc(ruled.get(slug))}"\ntag_count: ${n}\ntitle: "#${esc(ruled.get(slug))}"\npermalink: /tag/${slug}/\n---\n`,
    "utf8",
  );
}

console.log(`tags: ${sorted.length} tags across ${Object.keys(postTags).length} posts — ` +
  sorted.map(([s, n]) => `${s}(${n})`).join(" "));
