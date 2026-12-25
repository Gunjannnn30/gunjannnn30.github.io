/* What each project proves, one line each. Drives the page search. */

export const evidence: Record<string, string[]> = {
  "rag": [
    "Hybrid retrieval: dense embeddings and BM25 keyword search, fused with Reciprocal Rank Fusion.",
    "A cross-encoder reranker reorders the passages before an answer is written.",
    "59 of 59 tests passing across chunking, retrieval metrics, citations and confidence scoring.",
    "Every answer carries a numbered citation back to the passage it came from."
  ],
  "fieldnote": [
    "100% across 40 questions; caption-only search scored 60%.",
    "The evaluation includes 15 questions that test evidence beyond plain text.",
    "Each answer shows its source crop and page.",
    "p95 latency of 2.4s, inside a 6s budget."
  ],
  "orbitory": [
    "Two solar systems contain ten sourced company books.",
    "Each book follows a 12-chapter editorial structure and includes source citations.",
    "Orbitory generates downloadable company-book PDFs from the same structured book data.",
    "The live visual journey supports reduced motion and a 2D view."
  ],
  "pathforge": [
    "837 questions across 221 entries, generated from the entries themselves.",
    "A correct answer opens the next step.",
    "PostgreSQL full-text search with a generated tsvector column and a GIN index.",
    "38 Prisma models; a deploy reseeds only when the content hash changes."
  ],
  "trackpulse": [
    "Keeps a longer GitHub traffic history and tracks follower changes over time.",
    "Upkeep health grades A to D from push freshness, docs, license and activity.",
    "Tracks follower changes from saved snapshots.",
    "Compacts to the latest 10 snapshots when localStorage fills up."
  ],
  "insync": [
    "Zero-dependency node --test suite with 6 tests.",
    "A hardened /api/chat proxy: rate limit, size limits, SSRF guard, 25s timeout.",
    "True SSE streaming to Gemini, Claude, OpenAI, Groq or a local Ollama model.",
    "Session notes are stored in browser storage; Ollama answers locally, while BYOK calls use /api/chat and your chosen provider."
  ],
  "composio": [
    "100 apps checked for authentication, access and whether a real API exists.",
    "100% on 45 hand-checked judgments across 15 apps; this is an in-sample result.",
    "A browser fallback for 403s, 202 challenges and JavaScript-only pages.",
    "Every run is reproducible offline from a cached search response."
  ],
  "skill2career": [
    "Turns skills or a resume into roles to aim at and a plan to get there.",
    "JWT auth with bcrypt-hashed passwords; MongoDB through Mongoose.",
    "Backend deployed on Render, frontend on Vercel."
  ],
  "sentinelai": [
    "pytest: 124 passed, 84% coverage of the app.",
    "Guardrails mask PII, API keys and passwords before a provider call, and block on policy.",
    "A hash-chained audit log you can verify and export.",
    "Rate limiting and a model router that picks the provider."
  ],
  "mcp": [
    "A checkpoint between an AI agent and its tools, before and during a call.",
    "Tests exercise the gateway’s allow, warn and block decisions across the included scenarios.",
    "B.Tech project at Graphic Era, supervised by Ms. Anamika Sharma.",
    "Unit tests for every gateway component in tests/test_gateway.py."
  ],
  "nexa": [
    "Next.js App Router, REST handlers and Socket.IO served from one Node process.",
    "Vitest integration tests cover authorization against a real embedded Postgres.",
    "Optional embeddings for semantic search, with a lexical fallback the UI explains.",
    "Session tokens stored only as SHA-256 hashes; bcrypt cost 12."
  ],
  "kafal": [
    "A one-page site for a made-up cafe: hours, menu, location, booking.",
    "44px touch targets, 4.5:1 contrast, visible focus, described illustrations.",
    "Each dish keeps its price in the row, giving the menu one clear place to update it."
  ],
  "this-site": [
    "One HTML file powers the site, with CSS and scripts embedded.",
    "All 15 project stories and recordings are in the HTML.",
    "Keyboard-ready controls, reduced-motion support and touch targets make the page easier to use.",
    "The GitHub list uses a one-hour cache and a saved fallback."
  ],
  "rampart": [
    "Risk scores run from 0 to 100 and use transparent point rules, not AI or machine learning.",
    "Suspicious fictional payments pause for a human case decision.",
    "A SQLite database trigger backs an active account hold.",
    "The demo uses fake data and never moves real money."
  ],
  "headspace": [
    "Choose a server-side AI rewrite or Quick Local Trim in the browser.",
    "Quick Local Trim works without uploading prompt text.",
    "The app caps saved original backups at 25 and history runs at 100 in browser storage.",
    "Review each output because compression can change meaning or details."
  ]
};

export const stopWords: string =
  "a an the and or of to in on at for with about is are was were be been do does did done has have had she her hers he him his it its i me my you your we us they them this that these those any anything something what which who how can could would should will shall may might must please tell show give find there here work works worked working project projects built build made make use used using thing things thing like also just only very really more most some such than then them via per etc";

export const synonyms: Record<string, string[]> = {
  "rag": [
    "retrieval",
    "embedding",
    "vector",
    "rerank",
    "citation",
    "chroma",
    "bm25",
    "semantic"
  ],
  "llm": [
    "model",
    "gpt",
    "ollama",
    "provider",
    "openai",
    "claude",
    "gemini",
    "prompt"
  ],
  "ai": [
    "model",
    "llm",
    "agent",
    "genai"
  ],
  "test": [
    "tests",
    "pytest",
    "vitest",
    "suite",
    "coverage",
    "assert"
  ],
  "tests": [
    "test",
    "pytest",
    "vitest",
    "suite",
    "coverage"
  ],
  "testing": [
    "test",
    "pytest",
    "vitest",
    "suite",
    "coverage"
  ],
  "quality": [
    "test",
    "coverage",
    "eval",
    "accuracy",
    "audit"
  ],
  "postgres": [
    "postgresql",
    "sql",
    "prisma",
    "database",
    "gin",
    "tsvector"
  ],
  "postgresql": [
    "postgres",
    "sql",
    "prisma",
    "database"
  ],
  "sql": [
    "postgres",
    "postgresql",
    "prisma",
    "query"
  ],
  "database": [
    "postgres",
    "postgresql",
    "sql",
    "mongo",
    "prisma",
    "mongodb"
  ],
  "voice": [
    "whisper",
    "speech",
    "transcript",
    "audio",
    "call",
    "realtime"
  ],
  "speech": [
    "whisper",
    "voice",
    "transcript",
    "audio"
  ],
  "deploy": [
    "deployed",
    "vercel",
    "render",
    "production",
    "ci"
  ],
  "deployed": [
    "deploy",
    "vercel",
    "render",
    "production"
  ],
  "security": [
    "guardrail",
    "injection",
    "pii",
    "mask",
    "audit",
    "auth",
    "ssrf",
    "rate limit"
  ],
  "safe": [
    "guardrail",
    "pii",
    "mask",
    "audit",
    "policy"
  ],
  "agent": [
    "mcp",
    "tool",
    "tools",
    "guardrail",
    "checkpoint"
  ],
  "agents": [
    "agent",
    "mcp",
    "tool",
    "guardrail"
  ],
  "auth": [
    "jwt",
    "bcrypt",
    "session",
    "token",
    "oauth",
    "password"
  ],
  "login": [
    "auth",
    "jwt",
    "session",
    "bcrypt"
  ],
  "python": [
    "fastapi",
    "flask",
    "pytest"
  ],
  "typescript": [
    "next.js",
    "nextjs",
    "react",
    "prisma"
  ],
  "react": [
    "next.js",
    "typescript"
  ],
  "realtime": [
    "socket.io",
    "websocket",
    "streaming",
    "sse"
  ],
  "streaming": [
    "sse",
    "socket.io",
    "stream"
  ],
  "accessibility": [
    "contrast",
    "focus",
    "44px",
    "screen reader",
    "reduced motion"
  ],
  "performance": [
    "latency",
    "p95",
    "cache",
    "budget",
    "fast"
  ],
  "speed": [
    "latency",
    "p95",
    "cache"
  ],
  "eval": [
    "evaluation",
    "accuracy",
    "baseline",
    "benchmark",
    "judgement"
  ],
  "evaluation": [
    "eval",
    "accuracy",
    "baseline",
    "benchmark"
  ],
  "accuracy": [
    "eval",
    "baseline",
    "100%",
    "score"
  ],
  "search": [
    "retrieval",
    "bm25",
    "vector",
    "full-text",
    "semantic"
  ],
  "internship": [
    "project",
    "b.tech",
    "graphic era"
  ],
  "production": [
    "deploy",
    "deployed",
    "render",
    "vercel",
    "docker"
  ]
};
