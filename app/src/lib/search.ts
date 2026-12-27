/* Retrieval over the page's own data: tf-idf, light stemming, a synonym map,
   and a sentence answer built from the passage that matched. No network. */

export type DocKind = 'project' | 'experience' | 'writing' | 'article';

export type Doc = {
  id: string;
  kind: DocKind;
  title: string;
  meta?: string;
  units: string[];
};

export type Hit = { doc: Doc; score: number; passage: string };

const STOP = new Set(
  `a an the and or of to in on at for with about is are was were be been being do does did done has have had
   she her hers he him his it its i me my you your we us they them this that these those any anything something
   what which who whom whose how when where why can could would should will shall may might must please tell show
   give find there here work works worked working project projects built build made make use used using thing
   things like also just only very really more most some such than then via per etc into from by as not no yes
   over under again own same so too don now`
    .split(/\s+/)
    .filter(Boolean),
);

const SYNONYMS: Record<string, string[]> = {
  rag: ['retrieval', 'search', 'citation', 'embedding', 'rerank', 'hybrid', 'vector'],
  retrieval: ['rag', 'search', 'citation', 'embedding', 'rerank'],
  search: ['retrieval', 'rag', 'query', 'index'],
  tests: ['test', 'testing', 'eval', 'evaluation', 'coverage', 'pytest', 'vitest', 'suite'],
  test: ['tests', 'testing', 'eval', 'evaluation', 'coverage'],
  testing: ['test', 'tests', 'eval', 'evaluation', 'coverage'],
  eval: ['evaluation', 'test', 'tests', 'accuracy', 'benchmark', 'judgement'],
  evaluation: ['eval', 'test', 'tests', 'accuracy', 'benchmark'],
  voice: ['audio', 'speech', 'transcript', 'narration', 'whisper', 'microphone'],
  audio: ['voice', 'speech', 'transcript', 'narration'],
  narration: ['voice', 'audio', 'speech'],
  deploy: ['deployed', 'hosted', 'production', 'vercel', 'render', 'railway', 'demo'],
  deployed: ['deploy', 'hosted', 'production', 'demo'],
  hosted: ['deploy', 'deployed', 'production', 'demo'],
  live: ['deploy', 'deployed', 'hosted', 'production'],
  security: ['guardrail', 'guardrails', 'pii', 'policy', 'audit', 'injection', 'mask', 'auth'],
  guardrails: ['security', 'policy', 'pii', 'audit', 'mask'],
  agents: ['agent', 'tools', 'mcp', 'tool', 'checkpoint', 'gateway'],
  agent: ['agents', 'tools', 'mcp', 'tool'],
  tools: ['agent', 'agents', 'mcp', 'tool'],
  mcp: ['agent', 'agents', 'tools', 'gateway', 'checkpoint'],
  database: ['postgres', 'postgresql', 'sql', 'chroma', 'sqlite', 'mongo', 'prisma', 'mongodb'],
  postgres: ['postgresql', 'sql', 'database', 'prisma', 'tsvector'],
  sql: ['postgres', 'postgresql', 'database', 'sqlite', 'query'],
  chroma: ['vector', 'database', 'embedding'],
  python: ['fastapi', 'pytest', 'flask'],
  typescript: ['react', 'next', 'prisma', 'vite', 'javascript'],
  react: ['typescript', 'vite', 'next'],
  frontend: ['react', 'typescript', 'tailwind', 'css'],
  mobile: ['phone', 'responsive', 'touch'],
  accessibility: ['contrast', 'focus', 'reduced', 'keyboard', 'screen'],
  speed: ['latency', 'fast', 'performance', 'cache'],
  performance: ['latency', 'speed', 'fast', 'cache', 'budget'],
  personal: ['pii', 'mask', 'guardrail'],
  leak: ['pii', 'mask', 'guardrail', 'policy'],
  private: ['pii', 'mask'],
  writing: ['substack', 'article', 'post', 'instagram', 'decodes'],
  articles: ['writing', 'substack', 'post'],
  experience: ['role', 'job', 'aiesec', 'internship'],
  job: ['role', 'experience', 'hiring', 'internship'],
};

const strip = (word: string) => word.replace(/^[^a-z0-9+#.]+|[^a-z0-9+#.]+$/g, '');

export function stem(word: string): string {
  let w = word;
  if (w.length > 4 && w.endsWith('ies')) w = `${w.slice(0, -3)}y`;
  else if (w.length > 5 && /(ses|xes|ches|shes)$/.test(w)) w = w.slice(0, -2);
  else if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us')) w = w.slice(0, -1);
  if (w.length > 5 && w.endsWith('ing')) w = w.slice(0, -3);
  else if (w.length > 4 && w.endsWith('ed')) w = w.slice(0, -2);
  if (w.length > 5 && w.endsWith('ly')) w = w.slice(0, -2);
  return w;
}

export function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\-\s]/g, ' ')
    .split(/\s+/)
    .map(strip)
    .filter((word) => word.length > 1 && !STOP.has(word));
}

export function terms(text: string): string[] {
  return tokens(text)
    .map(stem)
    .filter((word) => word.length > 1 && !STOP.has(word));
}

export type Index = {
  docs: Doc[];
  vectors: Map<string, Map<string, number>>;
  titles: Map<string, Map<string, number>>;
  idf: Map<string, number>;
  length: Map<string, number>;
  average: number;
};

export function buildIndex(docs: Doc[]): Index {
  const vectors = new Map<string, Map<string, number>>();
  const titles = new Map<string, Map<string, number>>();
  const df = new Map<string, number>();
  const length = new Map<string, number>();

  for (const doc of docs) {
    const counts = new Map<string, number>();
    const titleCounts = new Map<string, number>();
    for (const term of terms(doc.title)) titleCounts.set(term, (titleCounts.get(term) ?? 0) + 1);
    for (const term of terms(doc.meta ?? '')) counts.set(term, (counts.get(term) ?? 0) + 1);
    for (const unit of doc.units) {
      for (const term of terms(unit)) counts.set(term, (counts.get(term) ?? 0) + 1);
    }
    let total = 0;
    for (const value of counts.values()) total += value;
    length.set(doc.id, Math.max(1, total));
    vectors.set(doc.id, counts);
    titles.set(doc.id, titleCounts);
    for (const term of new Set([...counts.keys(), ...titleCounts.keys()])) {
      df.set(term, (df.get(term) ?? 0) + 1);
    }
  }

  const idf = new Map<string, number>();
  for (const [term, count] of df) idf.set(term, Math.log((docs.length + 1) / (count + 1)) + 1);

  let sum = 0;
  for (const value of length.values()) sum += value;
  return { docs, vectors, titles, idf, length, average: Math.max(1, sum / Math.max(1, docs.length)) };
}

function expand(query: string): { term: string; weight: number }[] {
  const out: { term: string; weight: number }[] = [];
  const seen = new Set<string>();
  for (const raw of tokens(query)) {
    const term = stem(raw);
    if (!seen.has(term)) {
      seen.add(term);
      out.push({ term, weight: 1 });
    }
    for (const extra of [...(SYNONYMS[raw] ?? []), ...(SYNONYMS[term] ?? [])]) {
      const mapped = stem(extra);
      if (!seen.has(mapped)) {
        seen.add(mapped);
        out.push({ term: mapped, weight: 0.55 });
      }
    }
  }
  return out;
}

function bestPassage(doc: Doc, expanded: { term: string; weight: number }[]): string {
  let best = doc.units[0] ?? '';
  let bestScore = -1;
  for (const unit of doc.units) {
    const unitTerms = new Set(terms(unit));
    let score = 0;
    for (const { term, weight } of expanded) if (unitTerms.has(term)) score += weight;
    if (score > bestScore) {
      bestScore = score;
      best = unit;
    }
  }
  return best;
}

export function search(index: Index, query: string, limit = 3): { hits: Hit[]; confident: boolean } {
  const expanded = expand(query);
  if (!expanded.length) return { hits: [], confident: false };

  const k1 = 1.2;
  const b = 0.55;
  const scored = index.docs.map((doc) => {
    const vector = index.vectors.get(doc.id) ?? new Map<string, number>();
    const titleVector = index.titles.get(doc.id) ?? new Map<string, number>();
    const len = index.length.get(doc.id) ?? 1;
    let score = 0;
    let matched = 0;
    for (const { term, weight } of expanded) {
      const bodyTf = vector.get(term) ?? 0;
      const titleTf = titleVector.get(term) ?? 0;
      if (!bodyTf && !titleTf) continue;
      matched += 1;
      const idf = index.idf.get(term) ?? 1;
      // A term found in the passage itself counts for more than a term that only
      // appears in a short title, so a two-line row cannot win on density alone.
      const body = bodyTf ? (bodyTf * (k1 + 1)) / (bodyTf + k1 * (1 - b + (b * len) / index.average)) : 0;
      const title = titleTf ? (titleTf / (titleTf + 1)) * 0.55 : 0;
      score += weight * idf * (body + title);
    }
    const kindWeight = doc.kind === 'project' ? 1 : doc.kind === 'experience' ? 0.62 : 0.7;
    return { doc, score: score * kindWeight, matched };
  });

  scored.sort((a, b) => b.score - a.score);
  const best = scored[0];
  if (!best || best.score <= 0) return { hits: [], confident: false };

  const hits = scored
    .filter((item) => item.score > 0)
    .slice(0, limit)
    .map((item) => ({ doc: item.doc, score: item.score, passage: bestPassage(item.doc, expanded) }));

  return { hits, confident: best.score >= 0.9 };
}

export function answerFor(query: string, hit: Hit): string {
  const yesNo = /^(is|are|does|do|did|has|have|can|could|would|will|should|was|were)\b/i.test(query.trim());
  const passage = hit.passage.replace(/\s+/g, ' ').trim();
  const alreadyYes = /^yes[.,]/i.test(passage);
  if (hit.doc.kind === 'project') {
    if (alreadyYes) return `${hit.doc.title}: ${passage}`;
    return yesNo ? `Yes. ${hit.doc.title} covers that: ${passage}` : `${hit.doc.title}: ${passage}`;
  }
  if (hit.doc.kind === 'experience') return `On experience, ${passage}`;
  if (hit.doc.kind === 'writing') return `In her writing, ${passage}`;
  return `${hit.doc.title}: ${passage}`;
}
