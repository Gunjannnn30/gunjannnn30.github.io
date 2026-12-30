/* Every project on the page, in the order the rail shows them.
   Copy, numbers and links come from the hand-written page this replaces. */

export type ProjectStep = { n: string; t: string; tc: string };
export type ProjectStat = { lead: string; detail: string };
export type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  num: string;
  title: string;
  kind: string;
  tag?: string | null;
  line: string;
  answer: string;
  audio: string;
  duration: number;
  audioLabel: string;
  steps: ProjectStep[];
  proof: ProjectStat[];
  links: ProjectLink[];
  caseId?: string | null;
  repo?: string | null;
  marginNote?: string | null;
  stack: string[];
  cover?: string | null;
  coverAlt: string;
};

export const projects: Project[] = [
  {
    "id": "rag",
    "num": "01",
    "title": "Document Search",
    "kind": "Gen AI search",
    "tag": null,
    "line": "Local document search combines semantic and keyword retrieval, reranks the best passages and cites each answer.",
    "answer": "Yes. Document Search is the RAG one: hybrid search over your own files, with the passage shown on every answer.",
    "audio": "audio/decode-rag.mp3",
    "duration": 15.12,
    "audioLabel": "Listen to Document Search explained, 0:15",
    "steps": [
      {
        "n": "01",
        "t": "Two search paths",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Fuse both lists",
        "tc": "0:05"
      },
      {
        "n": "03",
        "t": "Rank top matches",
        "tc": "0:10"
      }
    ],
    "proof": [
      {
        "lead": "59 tests",
        "detail": "cover the pipeline"
      },
      {
        "lead": "45s → 8s",
        "detail": "Rerank"
      },
      {
        "lead": "18 of 20",
        "detail": "unanswerable refused"
      }
    ],
    "links": [
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/RAG-Pipeline-Hybrid-Search"
      }
    ],
    "caseId": "case-rag",
    "repo": "RAG-Pipeline-Hybrid-Search",
    "marginNote": "45s down to 8s, once the 20 candidates ran on 6 threads",
    "stack": [
      "Python",
      "FastAPI",
      "ChromaDB",
      "Ollama"
    ],
    "cover": "cover-rag.svg",
    "coverAlt": "Cover illustration: stacked pages turning into passages, then an answer card with a numbered citation."
  },
  {
    "id": "fieldnote",
    "num": "02",
    "title": "Fieldnote",
    "kind": "Gen AI search",
    "tag": null,
    "line": "Searches manuals, photos and call audio, then attaches the relevant page, image region or audio span to each answer.",
    "answer": "Fieldnote searches manuals, photos and call notes together and shows the crop the answer was read from.",
    "audio": "audio/decode-fieldnote.mp3",
    "duration": 19.12,
    "audioLabel": "Listen to Fieldnote explained, 0:19",
    "steps": [
      {
        "n": "01",
        "t": "Search 3 sources",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Rerank vectors",
        "tc": "0:06"
      },
      {
        "n": "03",
        "t": "Cite the crop",
        "tc": "0:13"
      }
    ],
    "proof": [
      {
        "lead": "100%",
        "detail": "on 40 eval questions"
      },
      {
        "lead": "100%",
        "detail": "15 picture-only questions"
      },
      {
        "lead": "60%",
        "detail": "Caption-only baseline · overall"
      },
      {
        "lead": "Each answer",
        "detail": "shows its crop"
      }
    ],
    "links": [
      {
        "label": "Open demo ↗",
        "href": "https://gunjannnn30.github.io/fieldnote/"
      },
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/fieldnote"
      }
    ],
    "caseId": "case-fieldnote",
    "repo": "fieldnote",
    "marginNote": null,
    "stack": [
      "Python",
      "CLIP",
      "CLAP",
      "Whisper",
      "PostgreSQL"
    ],
    "cover": "cover-fieldnote.svg",
    "coverAlt": "Cover illustration: a search box over manual, photo and call tiles, feeding an answer card with a page reference."
  },
  {
    "id": "productsignal",
    "num": "03",
    "title": "ProductSignal AI",
    "kind": "Product intelligence",
    "tag": null,
    "line": "Customer feedback goes in; semantic themes, insights that quote the customer, RICE priorities and versioned PRDs come out.",
    "answer": "Yes. ProductSignal AI is the product one: raw customer feedback becomes themes, evidence-backed insights, RICE-scored features and versioned PRDs on a roadmap.",
    "audio": "audio/decode-productsignal.mp3",
    "duration": 20.24,
    "audioLabel": "Listen to ProductSignal AI explained, 0:20",
    "steps": [
      {
        "n": "01",
        "t": "Feedback in, classified",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Themes and quoted insights",
        "tc": "0:07"
      },
      {
        "n": "03",
        "t": "RICE, PRD, roadmap",
        "tc": "0:14"
      }
    ],
    "proof": [
      {
        "lead": "109",
        "detail": "feedback records classified"
      },
      {
        "lead": "4",
        "detail": "themes from real clustering"
      },
      {
        "lead": "2",
        "detail": "versioned PRDs written"
      }
    ],
    "links": [
      {
        "label": "Open it \u2197",
        "href": "https://productsignal-web.vercel.app"
      },
      {
        "label": "View code \u2197",
        "href": "https://github.com/Gunjannnn30/ProductSignal-AI"
      }
    ],
    "caseId": "case-productsignal",
    "repo": "ProductSignal-AI",
    "marginNote": "an insight has to quote the customer, checked against the stored text",
    "stack": [
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "pgvector",
      "Gemini"
    ],
    "cover": "cover-productsignal.svg",
    "coverAlt": "Cover illustration: feedback cards feeding a cluster of themes, then a PRD document."
  },
  {
    "id": "sentinelai",
    "num": "04",
    "title": "SentinelAI",
    "kind": "AI safety",
    "tag": null,
    "line": "A model gateway with PII checks, policy-based routing and a hash-chained audit log.",
    "answer": "SentinelAI checks model requests against PII rules and policy, selects the model and logs decisions in a hash-chained record.",
    "audio": "audio/decode-sentinelai.mp3",
    "duration": 14.72,
    "audioLabel": "Listen to SentinelAI explained, 0:15",
    "steps": [
      {
        "n": "01",
        "t": "Mask before send",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Route by policy",
        "tc": "0:05"
      },
      {
        "n": "03",
        "t": "Verify the log",
        "tc": "0:10"
      }
    ],
    "proof": [
      {
        "lead": "PII filters",
        "detail": "+ model routing"
      },
      {
        "lead": "Audit log",
        "detail": "flags edits"
      },
      {
        "lead": "Policy checks",
        "detail": "before model requests"
      }
    ],
    "links": [
      {
        "label": "Open demo ↗",
        "href": "https://sentinelai-iota-swart.vercel.app"
      },
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/sentinelai"
      }
    ],
    "caseId": "case-sentinelai",
    "repo": "sentinelai",
    "marginNote": "124 tests, 84% coverage",
    "stack": [
      "Python",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "Alembic"
    ],
    "cover": "cover-sentinelai.svg",
    "coverAlt": "Cover illustration: an app request passing through a shield, with allow and block outcomes and a decision log."
  },
  {
    "id": "orbitory",
    "num": "05",
    "title": "Orbitory",
    "kind": "Web product",
    "tag": null,
    "line": "Two solar systems open into ten sourced company books, with downloadable PDFs and citations beside the story.",
    "answer": "Orbitory now covers two solar systems with ten company books. Each book has twelve chapters, source citations and a downloadable PDF.",
    "audio": "audio/decode-orbitory.mp3",
    "duration": 16.48,
    "audioLabel": "Listen to Orbitory explained, 0:16",
    "steps": [
      {
        "n": "01",
        "t": "Pick a solar system",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Open a company book",
        "tc": "0:06"
      },
      {
        "n": "03",
        "t": "Read citations, save a PDF",
        "tc": "0:12"
      }
    ],
    "proof": [
      {
        "lead": "2",
        "detail": "solar systems"
      },
      {
        "lead": "10",
        "detail": "company books"
      },
      {
        "lead": "12 chapters",
        "detail": "in each book"
      }
    ],
    "links": [
      {
        "label": "Open demo ↗",
        "href": "https://orbitory-omega.vercel.app"
      },
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/orbitory"
      }
    ],
    "caseId": "case-orbitory",
    "repo": "orbitory",
    "marginNote": null,
    "stack": [
      "TypeScript",
      "Next.js",
      "Prisma",
      "PostgreSQL"
    ],
    "cover": "cover-orbitory.svg",
    "coverAlt": "Cover illustration: rings of companies around one highlighted company, with industry rows and a sources list."
  },
  {
    "id": "trackpulse",
    "num": "06",
    "title": "TrackPulse",
    "kind": "Web analytics",
    "tag": null,
    "line": "TrackPulse keeps GitHub traffic beyond the API's 14-day window and tracks follower changes by numeric ID.",
    "answer": "TrackPulse keeps GitHub traffic and follower history in an archive you control.",
    "audio": "audio/decode-trackpulse.mp3",
    "duration": 10.84,
    "audioLabel": "Listen to TrackPulse explained, 0:11",
    "steps": [
      {
        "n": "01",
        "t": "Compare history",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Score upkeep",
        "tc": "0:04"
      },
      {
        "n": "03",
        "t": "Read GitHub once",
        "tc": "0:07"
      }
    ],
    "proof": [
      {
        "lead": "GitHub traffic",
        "detail": "beyond 14 days"
      },
      {
        "lead": "6",
        "detail": "Repository maintenance · indicators"
      },
      {
        "lead": "Followers matched",
        "detail": "by numeric ID"
      }
    ],
    "links": [
      {
        "label": "Open demo ↗",
        "href": "https://git-trackpulse.vercel.app"
      },
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/Git-trackpulse"
      }
    ],
    "caseId": "case-trackpulse",
    "repo": "Git-trackpulse",
    "marginNote": "A longer traffic history, saved alongside follower changes.",
    "stack": [
      "TypeScript",
      "Next.js",
      "React",
      "Recharts",
      "GitHub API"
    ],
    "cover": "cover-trackpulse.svg",
    "coverAlt": "Cover illustration: a small dashboard with a rising traffic line, a health grade and a list of people who followed or left."
  },
  {
    "id": "insync",
    "num": "07",
    "title": "InSync",
    "kind": "AI copilot",
    "tag": null,
    "line": "A call copilot for live microphone transcription, AI answers and browser-stored session notes.",
    "answer": "InSync adds live microphone transcription, browser-stored session notes and AI answers with a provider you choose.",
    "audio": "audio/decode-insync.mp3",
    "duration": 10.68,
    "audioLabel": "Listen to InSync explained, 0:11",
    "steps": [
      {
        "n": "01",
        "t": "Limit by address",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Block private IPs",
        "tc": "0:04"
      },
      {
        "n": "03",
        "t": "Stream answers",
        "tc": "0:07"
      }
    ],
    "proof": [
      {
        "lead": "Live transcriptAI answers",
        "detail": "with diagrams"
      },
      {
        "lead": "Session notes",
        "detail": "in your browser"
      }
    ],
    "links": [
      {
        "label": "Open demo ↗",
        "href": "https://insync-ai-copilot.vercel.app"
      },
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/insync-ai-copilot"
      }
    ],
    "caseId": "case-insync",
    "repo": "insync-ai-copilot",
    "marginNote": null,
    "stack": [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind",
      "Mermaid",
      "Web Speech"
    ],
    "cover": "cover-insync.svg",
    "coverAlt": "Cover illustration: a call being listened to, an answer with a small diagram, and notes kept on the device."
  },
  {
    "id": "composio",
    "num": "08",
    "title": "100 Apps Research",
    "kind": "AI research",
    "tag": null,
    "line": "I reviewed official documentation for 100 apps, then hand-checked 15.",
    "answer": "100 Apps Research checked which of 100 apps an AI assistant can really connect to, and what blocks the rest.",
    "audio": "audio/decode-100apps.mp3",
    "duration": 15.12,
    "audioLabel": "Listen to 100 Apps Research explained, 0:15",
    "steps": [
      {
        "n": "01",
        "t": "Sign-in options",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Check app access",
        "tc": "0:05"
      },
      {
        "n": "03",
        "t": "Get the verdict",
        "tc": "0:10"
      }
    ],
    "proof": [
      {
        "lead": "100 app",
        "detail": "docs reviewed"
      },
      {
        "lead": "15 apps",
        "detail": "hand-checked"
      }
    ],
    "links": [
      {
        "label": "Case study ↗",
        "href": "https://gunjannnn30.github.io/composio-app-research/"
      },
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/composio-app-research"
      }
    ],
    "caseId": "case-composio",
    "repo": "composio-app-research",
    "marginNote": null,
    "stack": [
      "Python",
      "Public documentation",
      "Manual checks"
    ],
    "cover": "cover-composio.svg",
    "coverAlt": "Cover illustration: a grid of app tiles, some allowed and some locked, under a magnifier."
  },
  {
    "id": "skill2career",
    "num": "09",
    "title": "Skill2Career",
    "kind": "Gen AI tool",
    "tag": null,
    "line": "Matches skills and résumés to roles with Gemini, backed by deterministic rules for the fallback.",
    "answer": "Skill2Career turns skills or a resume into the roles you are closest to and what to learn next.",
    "audio": "audio/decode-skill2career.mp3",
    "duration": 9.92,
    "audioLabel": "Listen to Skill2Career explained, 0:10",
    "steps": [
      {
        "n": "01",
        "t": "Read the résumé",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Match roles",
        "tc": "0:03"
      },
      {
        "n": "03",
        "t": "Guard sessions",
        "tc": "0:07"
      }
    ],
    "proof": [
      {
        "lead": "Matching with",
        "detail": "fallback rules"
      },
      {
        "lead": "30 skills",
        "detail": ", 4 role templates"
      },
      {
        "lead": "Deterministic rules",
        "detail": "fallback"
      }
    ],
    "links": [
      {
        "label": "Open demo ↗",
        "href": "https://skill2career-frontend.vercel.app/"
      },
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/skill2career-engine"
      }
    ],
    "caseId": "case-skill2career",
    "repo": "skill2career-engine",
    "marginNote": null,
    "stack": [
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB",
      "Gemini"
    ],
    "cover": "cover-skill2career.svg",
    "coverAlt": "Cover illustration: skill chips pointing to role cards and a rising plan line."
  },
  {
    "id": "mcp",
    "num": "10",
    "title": "MCP Security Gateway",
    "kind": "Agent guardrails",
    "tag": "final-year project",
    "line": "A tool-call gateway prototype that checks permissions and flags anomalous activity, built as a final-year project.",
    "answer": "MCP Security Gateway is my final-year project: a checkpoint between an AI agent and the tools it calls.",
    "audio": "audio/decode-mcp.mp3",
    "duration": 12.96,
    "audioLabel": "Listen to MCP Security Gateway explained, 0:13",
    "steps": [
      {
        "n": "01",
        "t": "Check the policy",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Watch activity",
        "tc": "0:04"
      },
      {
        "n": "03",
        "t": "Log decisions",
        "tc": "0:09"
      }
    ],
    "proof": [
      {
        "lead": "Rules plus",
        "detail": "anomaly flags"
      },
      {
        "lead": "Allow, warn",
        "detail": "or block tool calls"
      }
    ],
    "links": [
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/mcp-security-gateway"
      }
    ],
    "caseId": "case-mcp",
    "repo": "mcp-security-gateway",
    "marginNote": null,
    "stack": [
      "Python",
      "MCP",
      "Isolation Forest"
    ],
    "cover": "cover-mcp.svg",
    "coverAlt": "Cover illustration: an assistant sending a tool call through a policy shield into allow, warn and block rows."
  },
  {
    "id": "nexa",
    "num": "11",
    "title": "Nexa",
    "kind": "Messaging",
    "tag": null,
    "line": "I built a chat app for groups that want to host their own messages, files and discussions.",
    "answer": "Nexa is a group chat you host yourself, with live messages, files and threads.",
    "audio": "audio/decode-nexa.mp3",
    "duration": 11.36,
    "audioLabel": "Listen to Nexa explained, 0:11",
    "steps": [
      {
        "n": "01",
        "t": "One server, 3 jobs",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Search messages",
        "tc": "0:04"
      },
      {
        "n": "03",
        "t": "Limit by user",
        "tc": "0:08"
      }
    ],
    "proof": [
      {
        "lead": "Group access",
        "detail": "checked first"
      },
      {
        "lead": "Group messages",
        "detail": "+ files"
      }
    ],
    "links": [
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/nexa"
      }
    ],
    "caseId": "case-nexa",
    "repo": "nexa",
    "marginNote": null,
    "stack": [
      "TypeScript",
      "Next.js",
      "Socket.IO",
      "PostgreSQL"
    ],
    "cover": "cover-nexa.svg",
    "coverAlt": "Cover illustration: a message bubble passing an access check into a group of bubbles."
  },
  {
    "id": "kafal-house",
    "num": "12",
    "title": "Kafal House",
    "kind": "Web demo",
    "tag": null,
    "line": "I made a sample website for a local café, where visitors can find hours, see the menu and start a booking from their phones.",
    "answer": "Kafal House is a one-page site for a small cafe, built to be read on a phone in a hurry.",
    "audio": "audio/decode-kafal.mp3",
    "duration": 14.8,
    "audioLabel": "Listen to Kafal House explained, 0:15",
    "steps": [
      {
        "n": "01",
        "t": "Palette that fits",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Prices in-row",
        "tc": "0:05"
      },
      {
        "n": "03",
        "t": "Big tap buttons",
        "tc": "0:10"
      }
    ],
    "proof": [
      {
        "lead": "Mobile-first layoutBooking opens",
        "detail": "WhatsApp"
      }
    ],
    "links": [
      {
        "label": "Open demo ↗",
        "href": "https://gunjannnn30.github.io/kafal-house-demo/"
      },
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/kafal-house-demo"
      }
    ],
    "caseId": "case-kafal-house",
    "repo": "kafal-house-demo",
    "marginNote": null,
    "stack": [
      "HTML",
      "CSS",
      "WhatsApp"
    ],
    "cover": "cover-kafal-house.svg",
    "coverAlt": "Cover illustration: a phone showing a cafe site with a booking button, and a chat bubble beside it."
  },
  {
    "id": "this-site",
    "num": "13",
    "title": "This Portfolio",
    "kind": "Web project",
    "tag": null,
    "line": "A one-page portfolio with a project rail, browser search, audio walkthroughs and case files.",
    "answer": "This site runs from one HTML page with embedded CSS and JavaScript.",
    "audio": "audio/decode-portfolio.mp3",
    "duration": 10.88,
    "audioLabel": "Listen to This Portfolio explained, 0:11",
    "steps": [
      {
        "n": "01",
        "t": "Play, steps follow",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Search locally",
        "tc": "0:04"
      },
      {
        "n": "03",
        "t": "One HTML file",
        "tc": "0:07"
      }
    ],
    "proof": [
      {
        "lead": "One HTML",
        "detail": "CSS + JavaScript"
      },
      {
        "lead": "15",
        "detail": "project stories in HTML"
      },
      {
        "lead": "GitHub list",
        "detail": "cached for 1 hour"
      }
    ],
    "links": [
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/gunjannnn30.github.io"
      }
    ],
    "caseId": "case-this-site",
    "repo": "gunjannnn30.github.io",
    "marginNote": "One HTML file powers the site; browser search and the hourly GitHub list keep the tour easy to explore.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript",
      "GitHub Pages"
    ],
    "cover": "cover-this-site.svg",
    "coverAlt": "Cover illustration: a dashed route through five numbered stops with one highlighted."
  },
  {
    "id": "rampart",
    "num": "14",
    "title": "Rampart",
    "kind": "Payment review practice app",
    "tag": null,
    "line": "A transparent practice app for scoring fictional payments, reviewing suspicious cases and recording decisions. Nothing connects to a real bank or moves real money.",
    "answer": "Rampart is a practice app for checking fake payments with explainable risk rules, human case review and a database-backed account hold. No real money moves.",
    "audio": "audio/decode-rampart.mp3",
    "duration": 16.88,
    "audioLabel": "Listen to Rampart explained, 0:17",
    "steps": [
      {
        "n": "01",
        "t": "Score with clear rules",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Review a paused payment",
        "tc": "0:06"
      },
      {
        "n": "03",
        "t": "Record the decision",
        "tc": "0:12"
      }
    ],
    "proof": [
      {
        "lead": "0-100",
        "detail": "explainable risk score"
      },
      {
        "lead": "Human review",
        "detail": "approve, decline or confirm fraud"
      },
      {
        "lead": "SQLite trigger",
        "detail": "backs active account holds"
      },
      {
        "lead": "Fictional data",
        "detail": "no real money moves"
      }
    ],
    "links": [
      {
        "label": "Open demo ↗",
        "href": "https://rampart-production-bed0a908.up.railway.app"
      },
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/rampart"
      }
    ],
    "caseId": null,
    "repo": "rampart",
    "marginNote": null,
    "stack": [
      "Python",
      "FastAPI",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "cover": "cover-rampart.svg",
    "coverAlt": "Illustration of a fictional payment moving through risk scoring, human case review and an audit trail."
  },
  {
    "id": "headspace",
    "num": "15",
    "title": "Headspace",
    "kind": "Prompt compression studio",
    "tag": null,
    "line": "Shorten a long prompt and compare the result. Use a server-side AI rewrite or Quick Local Trim, which runs in the browser without uploading your text.",
    "answer": "Headspace shortens prompts through server-side AI or Quick Local Trim, which runs in the browser without uploading text. It saves up to 25 original backups and 100 history runs in localStorage.",
    "audio": "audio/decode-headspace.mp3",
    "duration": 17.68,
    "audioLabel": "Listen to Headspace explained, 0:18",
    "steps": [
      {
        "n": "01",
        "t": "Keep the prompt's goal",
        "tc": "0:00"
      },
      {
        "n": "02",
        "t": "Choose AI or local trim",
        "tc": "0:06"
      },
      {
        "n": "03",
        "t": "Compare before and after",
        "tc": "0:12"
      }
    ],
    "proof": [
      {
        "lead": "2 modes",
        "detail": "AI rewrite or local trim"
      },
      {
        "lead": "No upload",
        "detail": "when you use local trim"
      },
      {
        "lead": "25 backups",
        "detail": "original texts in browser storage"
      },
      {
        "lead": "100 runs",
        "detail": "saved history items"
      }
    ],
    "links": [
      {
        "label": "Open demo ↗",
        "href": "https://headspace-ai.vercel.app"
      },
      {
        "label": "View code ↗",
        "href": "https://github.com/Gunjannnn30/headspace"
      }
    ],
    "caseId": null,
    "repo": "headspace",
    "marginNote": null,
    "stack": [
      "TypeScript",
      "React",
      "Vite",
      "Browser localStorage"
    ],
    "cover": "cover-headspace.svg",
    "coverAlt": "Illustration showing a long prompt compressed through either a local browser trim or server-side AI mode."
  },
{
  "id": "sdlc",
  "num": "16",
  "title": "Kelvin Support",
  "kind": "Support operations",
  "tag": null,
  "line": "Reads a support inbox and drafts each reply: triage first, personal data masked, then a policy check before anyone sends it.",
  "answer": "Kelvin Support is the inbox one: a deterministic triage and reply-drafting pipeline, with a review workbench in front of it.",
  "audio": "",
  "duration": 0,
  "audioLabel": "",
  "steps": [
    {
      "n": "01",
      "t": "Read the inbox",
      "tc": ""
    },
    {
      "n": "02",
      "t": "Triage and draft",
      "tc": ""
    },
    {
      "n": "03",
      "t": "Human review",
      "tc": ""
    }
  ],
  "proof": [
    {
      "lead": "24 / 24",
      "detail": "rubric pass"
    },
    {
      "lead": "19 tests",
      "detail": "15 unit, 4 sample"
    },
    {
      "lead": "134 ms",
      "detail": "for 24 messages"
    }
  ],
  "links": [
    {
      "label": "Open demo ↗",
      "href": "https://gunjannnn30.github.io/sdlc-auto-reply-system/"
    },
    {
      "label": "View code ↗",
      "href": "https://github.com/Gunjannnn30/sdlc-auto-reply-system"
    }
  ],
  "caseId": "case-sdlc",
  "repo": "sdlc-auto-reply-system",
  "marginNote": "standard library only, zero network calls",
  "stack": [
    "Python",
    "unittest",
    "GitHub Actions"
  ],
  "cover": "cover-sdlc.svg",
  "coverAlt": "Cover illustration: three inbox rows feeding a triage line, then a drafted reply card with a check mark."
},
{
  "id": "writing-search",
  "num": "17",
  "title": "Writing Search",
  "kind": "Gen AI search",
  "tag": null,
  "line": "Search my six Substack posts in plain words. Keyword search, embeddings and a reranker run together, and every answer is the passage itself with a link to the post.",
  "answer": "Writing Search is the live one: ask a question about my writing and read the passage that answers it, then open the post it came from.",
  "audio": "",
  "duration": 0,
  "audioLabel": "",
  "steps": [
    {
      "n": "01",
      "t": "Two searches run",
      "tc": "0:00"
    },
    {
      "n": "02",
      "t": "Fuse and rerank",
      "tc": "0:05"
    },
    {
      "n": "03",
      "t": "Show the passage",
      "tc": "0:10"
    }
  ],
  "proof": [
    {
      "lead": "R@1 0.93",
      "detail": "hybrid with rerank, local scorecard"
    },
    {
      "lead": "0.85",
      "detail": "same pipeline on Cloudflare"
    },
    {
      "lead": "378 ms",
      "detail": "p95, local"
    }
  ],
  "links": [
    {
      "label": "Open it ↗",
      "href": "https://gunjannnn30.github.io/writing-search/"
    },
    {
      "label": "View code ↗",
      "href": "https://github.com/Gunjannnn30/writing-search"
    }
  ],
  "caseId": "case-writing-search",
  "repo": "writing-search",
  "marginNote": "asked about pizza it says it has nothing, rather than guessing",
  "stack": [
    "TypeScript",
    "Next.js",
    "Cloudflare Workers",
    "Vectorize",
    "Workers AI"
  ],
  "cover": "cover-writing-search.svg",
  "coverAlt": "Cover illustration: three post cards with one passage lit, and a search ring over a result."
},
{
  "id": "self-correcting-retrieval",
  "num": "18",
  "title": "Self-Correcting Retrieval",
  "kind": "Gen AI search",
  "tag": null,
  "line": "Answers a question about my posts, names the passage behind every sentence, and deletes the sentences the passage does not support.",
  "answer": "Self-Correcting Retrieval writes the answer, checks each line against its source, and refuses when nothing survives the check.",
  "audio": "",
  "duration": 0,
  "audioLabel": "",
  "steps": [
    {
      "n": "01",
      "t": "Find passages",
      "tc": "0:00"
    },
    {
      "n": "02",
      "t": "Write with citations",
      "tc": "0:05"
    },
    {
      "n": "03",
      "t": "Drop what fails",
      "tc": "0:11"
    }
  ],
  "proof": [
    {
      "lead": "Recall@1 0.877",
      "detail": "served strategy, 300 questions"
    },
    {
      "lead": "8.6 ms",
      "detail": "search p95 on CPU"
    },
    {
      "lead": "1.000",
      "detail": "support rate"
    }
  ],
  "links": [
    {
      "label": "Open it ↗",
      "href": "https://web-production-689a1fd7.up.railway.app"
    },
    {
      "label": "View code ↗",
      "href": "https://github.com/Gunjannnn30/self-correcting-retrieval"
    }
  ],
  "caseId": "case-self-correcting",
  "repo": "self-correcting-retrieval",
  "marginNote": "the most accurate strategy lost to the 400 ms latency rule",
  "stack": [
    "Python",
    "FastAPI",
    "SQLite",
    "ONNX",
    "Railway"
  ],
  "cover": "cover-self-correcting.svg",
  "coverAlt": "Cover illustration: four answer lines, two kept with checks and two struck out, beside the passage that backed them."
},
{
  "id": "neuro",
  "num": "19",
  "title": "NeuroAnalysis Agent",
  "kind": "Health AI",
  "tag": "educational prototype",
  "line": "Turns a plain description of symptoms into three possible explanations, the warning signs in your own words, and a score capped at 85 percent in code.",
  "answer": "NeuroAnalysis Agent reads a description of symptoms and answers one question: what might this be, and what in your words says do not wait.",
  "audio": "",
  "duration": 0,
  "audioLabel": "",
  "steps": [
    {
      "n": "01",
      "t": "Describe it plainly",
      "tc": "0:00"
    },
    {
      "n": "02",
      "t": "Match the patterns",
      "tc": "0:05"
    },
    {
      "n": "03",
      "t": "Cap the score",
      "tc": "0:11"
    }
  ],
  "proof": [
    {
      "lead": "53 tests",
      "detail": "across six files"
    },
    {
      "lead": "85%",
      "detail": "confidence ceiling, held by a test"
    },
    {
      "lead": "8",
      "detail": "condition patterns scored"
    }
  ],
  "links": [
    {
      "label": "Open it ↗",
      "href": "https://neuro-analysis-agent.vercel.app"
    },
    {
      "label": "View code ↗",
      "href": "https://github.com/Gunjannnn30/Neuro-analysis-agent"
    }
  ],
  "caseId": "case-neuro",
  "repo": "Neuro-analysis-agent",
  "marginNote": "the confidence ceiling is a constant, not a footer",
  "stack": [
    "Next.js",
    "TypeScript",
    "Tailwind",
    "Vitest",
    "Vercel"
  ],
  "cover": "cover-neuro.svg",
  "coverAlt": "Cover illustration: three ranked explanations with bars, one of them stopped at a ceiling line."
},
];
