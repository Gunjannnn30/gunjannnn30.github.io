# Gunjan Jain | Product Manager & AI Engineer

[Open the portfolio](https://gunjannnn30.github.io/)

A five-stop tour: start, projects, experience, writing and contact. The project tour opens one story at a time. Each story shows the problem, a short diagram, the choice behind it, the tools used and the code or demo where available.

## Projects and skills

| Project | What it does | Tools or approach |
| --- | --- | --- |
| Orbitory | Map of industries and companies with sources behind claims | TypeScript, Next.js, Prisma, PostgreSQL |
| Pathforge | Learning game that rewards showing what you learned; wiki with lessons, quizzes and notes | TypeScript, Next.js, Prisma, PostgreSQL |
| Fieldnote | Finds an answer in service manuals, photos and call notes, then shows the source | Python, CLIP, CLAP, Whisper, PostgreSQL |
| 100 Apps Research | Checks whether and how an AI assistant can connect to 100 apps | Python, public documentation, hand-checked sample |
| Skill2Career | Uses a person's skills or résumé to suggest roles and a learning plan | JavaScript, React, Node.js, MongoDB, Gemini |
| Document Search | Finds answers in local documents and checks their sources | Python, FastAPI, ChromaDB, Ollama |
| SentinelAI | Checks whether an app's request to an AI model can go through and records the decision | Python, FastAPI, Next.js, Alembic |
| MCP Security Gateway | Checks requests from AI assistants to tools; supervised college project | Python, MCP, Isolation Forest |
| Nexa | Group chat, files and threads that teams can host themselves | TypeScript, Next.js, Socket.IO, PostgreSQL |
| Portfolio Demo | Reusable one-page portfolio template | HTML, CSS |
| Kafal House | Sample café site with a menu, hours and a way to message the business | HTML, CSS, WhatsApp |
| This Portfolio | A short tour of projects and experience | HTML, CSS, JavaScript, GitHub Pages |

## How it stays current

Open **What's new on GitHub** under Projects. The site requests the public repository list from GitHub directly. It shows the latest activity first, with the description, main language, stars and last push date. It skips forks, archived repositories, and the profile README. New public personal repositories appear in this list without a manual update. GitHub returns up to the latest 100 repositories in one request.

The site checks the first time a visitor opens that section, and reuses a successful response for up to one hour in the same browser tab across reloads. It uses no account sign-in, API key or scheduled job. If GitHub is unavailable or JavaScript is turned off, the saved list stays readable with its date. The project tour uses separately written case studies, so a change to a repository description does not rewrite a story or turn a demo into a case study.

## Open or change the site

1. Clone this repository.
2. Run `python -m http.server 8000 --bind 127.0.0.1` from the repository root. Open `http://localhost:8000/`.
3. Edit `index.html`. The layout, styles and actions are in this one file. The other files are images and the résumé. There are no packages to install and no build step.
4. To add a tour project, add a `.station` and a matching link in `#project-index`. Copy a neighboring project for the structure. The tabs and counts are made from those sections. Add a real screenshot or a clearly labeled illustration.

GitHub Pages serves the root of `main`. Merge a pull request, wait for Pages, and check the live link on both a desktop browser and a phone.

## Images and access

- The portrait is Gunjan's existing photo. Pathforge and Orbitory show real product screenshots. Orbitory has three views. The `cover-*.svg` images are original project illustrations, not product screens.
- The arrows and project tabs work with touch or keyboard. A link to a project opens that project directly. With JavaScript off, the same stories are shown in order and the extra Orbitory images are links. Readers who request reduced motion get the same layout without the panel movement.
- The motion is CSS. There is no WebGL, tracking code, or framework. Fonts load from Google Fonts and fall back to local fonts. Images below the opening panel load as needed.
- The résumé is available as a PDF from this repository. The experience section keeps the full role list, with the short version first.
