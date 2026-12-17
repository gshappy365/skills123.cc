# AI Hero handbook rewrite contract

Later pull requests restyle `site/guides/aihero-handbook/` as a docs site. This contract pins the current snapshot and the rewrite rules. This pull request leaves handbook HTML, CSS, and article files unchanged.

Regenerate the counts with `node scripts/inventory-aihero-handbook.mjs`. The script reads the committed snapshot and prints category slugs, topic slugs, article hrefs, heading counts, source URLs, first source headings, and current URLs.

## Measured snapshot

The snapshot has 6 category directories under `site/guides/aihero-handbook/`. Each directory with `index.html` is one category slug. The current snapshot has no `/docs/` tree. On this snapshot, a topic slug is the same directory as a category slug.

The handbook home currently says `210 篇`. The Skills123 topic row currently says `210 篇文章` and `6 个主题`. `guides.json` currently records `articleCount` 210 and `topicCount` 6. Keep that homepage copy until ah-4 rewrites the counts from the inventory script.

The inventory script currently prints 6 category slugs, 6 topic slugs, 217 `index.html` paths, and 218 HTML files. The extra HTML file is `404.html`. Article hrefs are the current handbook URLs for every `index.html` except the handbook home, so the script prints 216 article hrefs. Heading counts come from the `main` element of each current page. The home sidebar currently lists 217 handbook hrefs, including the handbook home.

The home fold counts sum to 209. Each fold omits the category home. The fold sum is not the `guides.json` article count.

The 6 category slugs are:

- `articles` has 76 `index.html` paths.
- `dictionary` has 73 `index.html` paths.
- `map` has 9 `index.html` paths.
- `sandcastle` has 16 `index.html` paths.
- `skills` has 38 `index.html` paths.
- `workshops` has 4 `index.html` paths.

## Docs chrome

ah-2 moves live pages under `/guides/aihero-handbook/docs/`. The live chrome follows the Shopify handbook docs layout. The left sidebar is `#site-nav`. The right table of contents is `nav.site-toc`.

The sidebar lists topic groups. `深度文章` and `技能库` open to subgroups before titles. The first expand of either group shows the subgroup labels.

Skill subgroup labels follow the live https://www.aihero.dev/skills groups:

- `01 开始上手`
- `02 主流程`
- `03 方案成形`
- `04 工程维护`
- `05 生产力技能`
- `06 参考技能`

Changelog pages sit under `近期更新`. `/skills/resolving-merge-conflicts/` sits under `已归档`. `/skills/catalog/` sits under `技能总览`.

The local preview locked these skill memberships.

- `01 开始上手` has 2 pages.
  - `/guides/aihero-handbook/skills/setup-matt-pocock-skills/`
  - `/guides/aihero-handbook/skills/ask-matt/`
- `02 主流程` has 6 pages.
  - `/guides/aihero-handbook/skills/grill-with-docs/`
  - `/guides/aihero-handbook/skills/to-spec/`
  - `/guides/aihero-handbook/skills/to-tickets/`
  - `/guides/aihero-handbook/skills/implement/`
  - `/guides/aihero-handbook/skills/code-review/`
  - `/guides/aihero-handbook/skills/retro/`
- `03 方案成形` has 3 pages.
  - `/guides/aihero-handbook/skills/wayfinder/`
  - `/guides/aihero-handbook/skills/prototype/`
  - `/guides/aihero-handbook/skills/research/`
- `04 工程维护` has 5 pages.
  - `/guides/aihero-handbook/skills/improve-codebase-architecture/`
  - `/guides/aihero-handbook/skills/diagnosing-bugs/`
  - `/guides/aihero-handbook/skills/triage/`
  - `/guides/aihero-handbook/skills/wizard/`
  - `/guides/aihero-handbook/skills/implement-spec/`
- `05 生产力技能` has 6 pages.
  - `/guides/aihero-handbook/skills/grill-me/`
  - `/guides/aihero-handbook/skills/handoff/`
  - `/guides/aihero-handbook/skills/to-questionnaire/`
  - `/guides/aihero-handbook/skills/teach/`
  - `/guides/aihero-handbook/skills/wait-what/`
  - `/guides/aihero-handbook/skills/writing-for-agents/`
- `06 参考技能` has 5 pages.
  - `/guides/aihero-handbook/skills/pr/`
  - `/guides/aihero-handbook/skills/codebase-design/`
  - `/guides/aihero-handbook/skills/domain-modeling/`
  - `/guides/aihero-handbook/skills/grilling/`
  - `/guides/aihero-handbook/skills/tdd/`
- `近期更新` has 6 pages.
  - `/guides/aihero-handbook/skills/changelog-v13-implement-spec-pr-retro-and-glossary-md/`
  - `/guides/aihero-handbook/skills/changelog-v12-wait-what-writing-for-agents-claude-code-plugin-and-more/`
  - `/guides/aihero-handbook/skills/changelog-v1-1-wayfinder-to-spec-to-tickets-grilling-improvements/`
  - `/guides/aihero-handbook/skills/changelog-v1-announcement/`
  - `/guides/aihero-handbook/skills/changelog-handoff-prototype-review-and-writing/`
  - `/guides/aihero-handbook/skills/changelog-ubiquitous-language-grill-with-docs/`
- `已归档` has 1 page.
  - `/guides/aihero-handbook/skills/resolving-merge-conflicts/`
- `技能总览` has 1 page.
  - `/guides/aihero-handbook/skills/catalog/`

Article subgroup labels locked from the local preview:

- `入门概念`
- `Vercel AI SDK`
- `MCP`
- `Claude Code 与工作流`
- `评估与提示词`
- `技能相关文章`
- `观点与随笔`

The local preview locked these article memberships. `/guides/aihero-handbook/articles/grill-with-docs/` is outside these seven groups.

- `入门概念` has 14 pages.
  - `/guides/aihero-handbook/articles/what-is-an-llm/`
  - `/guides/aihero-handbook/articles/what-are-llms-used-for/`
  - `/guides/aihero-handbook/articles/what-are-tokens/`
  - `/guides/aihero-handbook/articles/what-are-tools/`
  - `/guides/aihero-handbook/articles/what-is-an-agent/`
  - `/guides/aihero-handbook/articles/what-is-the-context-window/`
  - `/guides/aihero-handbook/articles/what-is-an-ai-engineer/`
  - `/guides/aihero-handbook/articles/what-is-the-ai-sdk/`
  - `/guides/aihero-handbook/articles/messages-system-prompts-and-reasoning-tokens/`
  - `/guides/aihero-handbook/articles/how-to-choose-an-llm/`
  - `/guides/aihero-handbook/articles/how-to-improve-your-llm-powered-app/`
  - `/guides/aihero-handbook/articles/building-effective-agents/`
  - `/guides/aihero-handbook/articles/google-agents-whitepaper-review/`
  - `/guides/aihero-handbook/articles/the-ai-engineer-mindset/`
- `Vercel AI SDK` has 17 pages.
  - `/guides/aihero-handbook/articles/agents-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/create-embeddings-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/describe-images-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/generate-arrays-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/generate-enums-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/generate-text-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/streaming-in-next-question-suggestions-with-the-ai-sdk/`
  - `/guides/aihero-handbook/articles/streaming-objects-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/streaming-text-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/structured-data-from-pdfs-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/structured-outputs-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/swap-ai-models-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/system-prompts-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/tool-calls-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/use-local-models-with-vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/vercel-ai-sdk/`
  - `/guides/aihero-handbook/articles/vercel-ai-sdk-messages-array/`
- `MCP` has 8 pages.
  - `/guides/aihero-handbook/articles/anthropics-new-model-context-protocol-in-2-minutes~hc0tx/`
  - `/guides/aihero-handbook/articles/how-does-the-model-context-protocol-work/`
  - `/guides/aihero-handbook/articles/connect-claude-code-to-github/`
  - `/guides/aihero-handbook/articles/logging-a-huge-mcp-footgun/`
  - `/guides/aihero-handbook/articles/mcp-server-from-a-single-typescript-file/`
  - `/guides/aihero-handbook/articles/publish-your-mcp-server-to-npm/`
  - `/guides/aihero-handbook/articles/the-problem-with-mcp-stateful-server/`
  - `/guides/aihero-handbook/articles/using-mcp-prompts/`
- `Claude Code 与工作流` has 19 pages.
  - `/guides/aihero-handbook/articles/a-complete-guide-to-agents-md/`
  - `/guides/aihero-handbook/articles/my-agents-md-file-for-building-plans-you-actually-read/`
  - `/guides/aihero-handbook/articles/never-run-claude-init/`
  - `/guides/aihero-handbook/articles/creating-the-perfect-claude-code-status-line/`
  - `/guides/aihero-handbook/articles/how-to-kill-the-bloat-in-claude-codes-system-prompt/`
  - `/guides/aihero-handbook/articles/how-to-use-claude-code-hooks-to-enforce-the-right-cli/`
  - `/guides/aihero-handbook/articles/this-hook-stops-claude-code-running-dangerous-git-commands/`
  - `/guides/aihero-handbook/articles/plan-mode-introduction/`
  - `/guides/aihero-handbook/articles/getting-started-with-ralph/`
  - `/guides/aihero-handbook/articles/heres-how-to-stream-claude-code-with-afk-ralph/`
  - `/guides/aihero-handbook/articles/tips-for-ai-coding-with-ralph-wiggum/`
  - `/guides/aihero-handbook/articles/why-the-anthropic-ralph-plugin-sucks/`
  - `/guides/aihero-handbook/articles/real-world-feature-build-with-claude-code/`
  - `/guides/aihero-handbook/articles/essential-ai-coding-feedback-loops-for-type-script-projects/`
  - `/guides/aihero-handbook/articles/how-to-make-codebases-ai-agents-love/`
  - `/guides/aihero-handbook/articles/tracer-bullets/`
  - `/guides/aihero-handbook/articles/my-7-phases-of-ai-development/`
  - `/guides/aihero-handbook/articles/implementing-anthropics-think-tool-in-typescript/`
  - `/guides/aihero-handbook/articles/securing-your-ai-app-with-guardrails/`
- `评估与提示词` has 6 pages.
  - `/guides/aihero-handbook/articles/what-are-evals/`
  - `/guides/aihero-handbook/articles/three-types-of-evals/`
  - `/guides/aihero-handbook/articles/evalite-an-early-preview/`
  - `/guides/aihero-handbook/articles/evalite-v1-preview/`
  - `/guides/aihero-handbook/articles/the-prompt-report/`
  - `/guides/aihero-handbook/articles/storm-generate-high-quality-articles-based-on-real-research/`
- `技能相关文章` has 6 pages.
  - `/guides/aihero-handbook/articles/5-agent-skills-i-use-every-day/`
  - `/guides/aihero-handbook/articles/burn-through-your-backlog-with-my-triage-skill/`
  - `/guides/aihero-handbook/articles/learn-anything-with-my-teach-skill/`
  - `/guides/aihero-handbook/articles/my-grill-me-skill-has-gone-viral/`
  - `/guides/aihero-handbook/articles/skill-test-driven-development-claude-code/`
  - `/guides/aihero-handbook/articles/things-people-get-wrong-with-grill-me-and-grill-with-docs/`
- `观点与随笔` has 4 pages.
  - `/guides/aihero-handbook/articles/2025-the-year-building-with-gen-ais-gets-boring~d53hd/`
  - `/guides/aihero-handbook/articles/personal-software-is-insane-in-the-age-of-ai-u2hx2/`
  - `/guides/aihero-handbook/articles/ways-ai-coding-has-rewired-my-brain/`
  - `/guides/aihero-handbook/articles/my-claude-code-cohort-a-teaser/`

Copyright, the noncommercial archive notice, and original-source links stay visible. The about page stays the copyright page.

## Sandcastle removal

Later pull requests remove the Sandcastle docs module from the sidebar, the handbook home, and handbook search. The current snapshot still contains the 16 Sandcastle `index.html` paths listed by the inventory script.

Each old Sandcastle URL keeps `index.html`. That page returns HTTP 200, says the module was removed, and links the handbook home. The removal page replaces the live Sandcastle article.

## Merge rule

Merge pages that answer the same reader task.

Keep a dictionary lookup separate from a long article.

Keep a viral story or a skill install page separate from a changelog, unless the two pages are duplicate copies of the same changelog.

Merge a pair only after this contract records both source URLs and the first source headings.

## First merge cluster

The v1.3 pair shares one `h1`, `v1.3：/implement-spec、/pr、/retro 与 GLOSSARY.md`, and two source URLs. Both pages have one `h2`, id `sec-1`, text `重大变更：CONTEXT.md → GLOSSARY.md`.

| Page | Current URL | Source URL | First heading |
| --- | --- | --- | --- |
| kept changelog | `/guides/aihero-handbook/skills/changelog-v13-implement-spec-pr-retro-and-glossary-md/` | `https://www.aihero.dev/skills/skills-changelog-v13-implement-spec-pr-retro-and-glossary-md` | `h2` `sec-1` `重大变更：CONTEXT.md → GLOSSARY.md` |
| duplicate changelog | `/guides/aihero-handbook/skills/changelog-changelog-v13-implement-spec-pr-retro-and-glossary-md/` | `https://www.aihero.dev/skills-changelog-v13-implement-spec-pr-retro-and-glossary-md` | `h2` `sec-1` `重大变更：CONTEXT.md → GLOSSARY.md` |

ah-3 merges this pair onto one page. The retired URL stubs to that page and names `sec-1`.

The ubiquitous-language pair uses two titles. The kept page title is `技能变更日志：统一语言（Ubiquitous Language）-> /grill-with-docs`. The duplicate page title is `技能更新日志：统一语言（Ubiquitous Language）-> /grill-with-docs`. Both pages have six `h3` headings and no `h2`. The first heading on both pages is `h3` `sec-1` `/ubiquitous-language -> /grill-with-docs`.

| Page | Current URL | Source URL | First heading |
| --- | --- | --- | --- |
| kept changelog | `/guides/aihero-handbook/skills/changelog-ubiquitous-language-grill-with-docs/` | `https://www.aihero.dev/skills/skills-changelog-ubiquitous-language-grill-with-docs` | `h3` `sec-1` `/ubiquitous-language -> /grill-with-docs` |
| duplicate changelog | `/guides/aihero-handbook/skills/changelog-changelog-ubiquitous-language-grill-with-docs/` | `https://www.aihero.dev/skills-changelog-ubiquitous-language-grill-with-docs` | `h3` `sec-1` `/ubiquitous-language -> /grill-with-docs` |

ah-3 merges this pair onto one page. The retired URL stubs to that page and names `sec-1`.

## Grill cluster

The local preview showed the skill page and the article as one page. Both current pages have an `h1` and no `h2` or `h3`. The inventory prints `none` for the first source heading on both pages.

| Page | Current URL | Source URL | First heading |
| --- | --- | --- | --- |
| skill page | `/guides/aihero-handbook/skills/grill-with-docs/` | `https://www.aihero.dev/skills-grill-with-docs` | `none` |
| article | `/guides/aihero-handbook/articles/grill-with-docs/` | `https://www.aihero.dev/grill-with-docs` | `none` |

ah-3 records heading overlap as none. Both live pages still answer how to run `/grill-with-docs`: each page tells the reader to type `/grill-with-docs`, interview until shared understanding, and write glossary terms and decisions into the repository. ah-3 merges the article onto the skill page. A merged page keeps an empty right table of contents, because neither source page has an `h2` or `h3`. `/guides/aihero-handbook/articles/my-grill-me-skill-has-gone-viral/` stays its own page. `/guides/aihero-handbook/dictionary/agent/` stays separate from `/guides/aihero-handbook/articles/what-is-an-agent/`.

## Merge table

Each row names the old source URL, the new live URL, and the heading id that receives that old URL. The kept changelog and skill pages also feed the merged page, so their source URLs stay on that page.

| Old source URL | New URL | Heading id |
| --- | --- | --- |
| `https://www.aihero.dev/skills/skills-changelog-v13-implement-spec-pr-retro-and-glossary-md` | `/guides/aihero-handbook/docs/skills/changelog-v13-implement-spec-pr-retro-and-glossary-md/` | `sec-1` |
| `https://www.aihero.dev/skills-changelog-v13-implement-spec-pr-retro-and-glossary-md` | `/guides/aihero-handbook/docs/skills/changelog-v13-implement-spec-pr-retro-and-glossary-md/` | `sec-1` |
| `https://www.aihero.dev/skills/skills-changelog-ubiquitous-language-grill-with-docs` | `/guides/aihero-handbook/docs/skills/changelog-ubiquitous-language-grill-with-docs/` | `sec-1` |
| `https://www.aihero.dev/skills-changelog-ubiquitous-language-grill-with-docs` | `/guides/aihero-handbook/docs/skills/changelog-ubiquitous-language-grill-with-docs/` | `sec-1` |
| `https://www.aihero.dev/skills-grill-with-docs` | `/guides/aihero-handbook/docs/skills/grill-with-docs/` | `none` |
| `https://www.aihero.dev/grill-with-docs` | `/guides/aihero-handbook/docs/skills/grill-with-docs/` | `none` |

The retired old URLs are `/guides/aihero-handbook/skills/changelog-changelog-v13-implement-spec-pr-retro-and-glossary-md/`, `/guides/aihero-handbook/skills/changelog-changelog-ubiquitous-language-grill-with-docs/`, and `/guides/aihero-handbook/articles/grill-with-docs/`. Each retired old URL stubs to the new URL and names the heading id. The matching `/docs/` URLs of those retired pages also stub to the merged page. The sidebar lists each merged title once.

## Redirect rule

Deploy serves a committed static snapshot. Each old path keeps `index.html`. That stub page names the new URL. Local verify uses the same files.

The local static server returns HTTP 200 for a stub page. A live check opens the stub, then opens the target URL that the stub names.

## Heading rule

The right table of contents lists `h2` and `h3` headings already present in the source. Pages with no source `h2` or `h3` keep an empty table of contents. Every TOC entry comes from a source heading.

## Rebuild lever

ah-2 generates the docs tree from the committed snapshot with `node scripts/generate-aihero-handbook-docs.mjs`. The archived generator under `docs/aihero-handbook-source/source/` has no `content/` directory, so this pull request does not rebuild HTML from that Astro tree.

Live pages move to the matching `/guides/aihero-handbook/docs/` path. The handbook home stays at `/guides/aihero-handbook/`. `/guides/aihero-handbook/docs/` is the same home. Each old article URL keeps a stub that names the new URL. Each old Sandcastle URL keeps a removal page that names the handbook home.

ah-3 merges the duplicate changelog pairs and the grill-with-docs skill page with its article, using the merge table above. The same generator writes the merged docs pages, the retired stubs, and `redirects.json`.

A stub keeps the old URL in `og:url` and canonical, names the new URL, links there, and includes a refresh tag. The stub has no robots noindex tag. Local verify records HTTP 200 for the stub.

## Verify feature map

`.agents/skills/verify/features/README.md` now lists the AI Hero handbook. Other guides under `site/guides/**` stay out of that map, except the Shopify handbook and this handbook. Drive handbook routes with `node scripts/verify-site.mjs`.
