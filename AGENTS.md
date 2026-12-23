# Project rules

Apply these rules to all writing and editing for this project, including articles, titles, excerpts, captions, documentation and user-facing replies. See [README.md](README.md) for project commands and content conventions.

Use the project's TypeScript 7 for all type checks and language queries. Run `npm run check` for the project and `node_modules/.bin/tsc --lsp --stdio` for the language server.

## Writing voice

- Be concise, with impact. Use concrete language and direct statements; cut padding before cutting substance. Keep a natural rhythm instead of turning every sentence into a short punchline.
- Match the author's recent published work. Useful references: `src/content/articles/the-future-after-ai-2767.md`, `src/content/articles/i-used-ai-to-cheat-my-way-to-a-156-day-reading-streak.md` and `src/content/articles/proof-driven-development.md`. Read relevant passages when needed, not the whole archive.
- Write like an engineer working through a real problem: practical, conversational, skeptical and willing to take responsibility. Use humor only where it comes naturally; don't manufacture jokes or personal experiences.
- Open with a concrete event, observation or technical dilemma. Avoid staged conversations, invented reactions such as "Great, close the ticket", and generic stories about what AI can do.
- State the point directly. Remove preambles such as "It's also a good example of something I think gets lost" and defensive passages arguing against a position nobody raised.
- Don't announce a question or narrate a reaction before making the argument. Cut setups like “So when X says Y, I want to know,” “Which raises the question,” and “I couldn't help but wonder.” Ask the question directly or give the evidence.
- Let evidence carry the argument. Don't follow every example with another version of the same lesson. Keep necessary transitions; remove repeated summaries.
- Prefer short, specific titles and conversational headings that fit the article's actual scope. Avoid vague phrases such as "solving code" and claims broader than the evidence.
- End with a brief, clear position or decision. Avoid a full recap, generic advice, a forced slogan or a separate punchline added just to sound memorable.
- Approved example of tone: "I'd use AI to find the bug and help fix it. But if I can't explain why the patch works, I'm not ready to ship it." Follow its directness, not its wording as a reusable template.

## Claims and technical accuracy

- Check factual claims against primary sources. Verify dates, counts, versions and attribution; place links near the claims they support. Keep opinions distinguishable from reported facts.
- Preserve qualifications when shortening prose. Don't turn "some", "under these conditions" or "for the cases discussed" into universal claims.
- Distinguish a suspected flaw, a reproducible failure, a working exploit, a verified patch and a deployed fix. State relevant starting assumptions, such as an already compromised process.
- Distinguish what an organization observed itself from reports it cited, and exploitation attempts from successful compromise. Date statements about exploitation status.
- Explain what a benchmark actually tests, which models and version it used, and what its score means. Don't present secure implementation tasks as vulnerability-repair tasks or older results as current model failure rates.
- Avoid unsupported claims that only humans can investigate or verify something. Describe the evidence required and who is responsible for accepting it.
- Review runnable code examples for correctness; use the narrowest meaningful test when tests are in scope. Label pseudocode and simplified examples, including material assumptions. Don't claim a source review reproduced an exploit.

## Editing and delivery

- Render important article links as oEmbed cards using `{% embed URL %}`; keep contextual inline links where useful.
- For article figures, start a Markdown blockquote with `[!TYPE]` and an optional title, then a blank quoted line and ordinary Markdown. Supported types: `NOTE`, `TIP`, `WARNING`, `QUOTE`, `STEPS`, `TIMELINE`, `TERMINAL`, `CHANGELOG`, `DECISION`, `CHAT`, `ENV`, `ENDPOINT`, `KEYS`, `FAQ`, `FLOW`, `TREE`, `BOARD`, `STAT`, `SPEC`, `CHECK`, `DIFF`, `TABLE`, `COMPARE`, `CHART`, `RANK`, `METER`, `SPARK`, and `WAFFLE`. Use lists, tables, or code blocks appropriate to the figure. `RANK` draws bars for a list of `label: nonnegative number` rows; `METER` and `WAFFLE` take a paragraph beginning with a percentage from 0 to 100; `SPARK` takes a paragraph of space-separated nonnegative numbers. See `src/content/articles/article-components-preview.md` for examples. Use figures where they clarify the text, with real values and readable labels.
- Make the smallest complete edit. Preserve existing public slugs and publication flags (`draft`, `unlisted`, `featured`) unless the user asks to change them. A request to push prose does not mean to list an unlisted article.
- When the user says to "publish as listed" or "make the article public," publish it on the site and cross-post it to DEV.
- Search before reading; use `rg`, focused ranges and existing repository patterns. Prefer LSP for symbols and ast-grep for structural changes. Don't use Python for routine scripts.
- For article work, run build and verification commands only when the user asks to publish or push the article (including a draft or unlisted version), or asks to preview the full article before pushing. Routine writing, copyedits, feedback, and excerpt previews do not trigger `code-deep`, diff checks, tests, builds, or preview servers.
- For code changes, run `code-deep explore "<goal, paths and data flow or blast radius>" --path /absolute/git/root --detail minimal` before broad reading or editing. Run `code-deep review /absolute/git/root --detail minimal --json` after code changes or as part of the article checks below; add both `--base <ref>` and `--head <ref>` for a commit range. If unavailable, use `npx -y @team-harness/code-deep@3.0.2` in place of `code-deep`.
- Process code-deep review items by descending risk. Follow omissions, low confidence or warnings with targeted exploration; use `--detail standard` for bounded context. Scores are leads, not proven defects: verify concrete failure paths against the diff before reporting them.
- At either article checkpoint, run `git diff --check`, `code-deep review`, and `npm run build`. Check the rendered article; if `draft: true` excludes it from the site build, render it locally without changing its visibility. A preview request does not authorize a push. Reuse successful checks if the inputs have not changed since the preview.
- Skip tests for Markdown- or image-only changes. Instruction-only edits need a diff review, not an application build or tests.
- Review and commit only the intended files. Leave unrelated work and generated exploration artifacts out. Use an explicit commit range for code-deep review when untracked work would otherwise pollute the result.
- When pushing is authorized, finish the checks, commit and push without asking again. Report what changed, what passed and any relevant unchecked outcome; don't claim a live deployment was verified from a successful push alone.
