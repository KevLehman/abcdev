---
idx: 35
title: "TypeScript 7 in Codex and Claude Code"
date: 2026-12-12
slug: "typescript-7-in-claude-code"
tags: ["typescript", "codex", "claude code", "open source"]
excerpt: "A search for formatTotal missed a call named render. I tried the same lookup with TypeScript 7 from Codex CLI using the launcher I built for Claude Code."
featuredImage: "../../assets/images/ts7-lsp.webp"
draft: false
unlisted: true
featured: false
---

Search for `formatTotal` in these two files and you'll find the definition and the import. You'll miss the line that calls it.

```ts
export function formatTotal(cents: number) {
  return (cents / 100).toFixed(2);
}
```

In `receipt.ts`, I gave the function from `money.ts` another name.

```ts
import { formatTotal as render } from "./money";

export const label = render("4250");
```

I built [ts7-lsp](https://github.com/KevLehman/ts7-lsp) to connect Claude Code to TypeScript 7's native language server. The part that starts the server is a shell script. I wanted to see what I could get out of it from Codex, too.

## What Codex ran

I used [Codex CLI](https://learn.chatgpt.com/docs/codex/cli) to run ripgrep and then a [small Node.js client](https://github.com/KevLehman/ts7-lsp/tree/main/examples/alias). The client uses the same launcher and asks TypeScript for references, a definition, hover information and diagnostics over the Language Server Protocol. You can run it from a regular terminal, too.

![Codex CLI shows two text matches for formatTotal. The TypeScript reference list also includes receipt.ts on line 3, where render is called.](/images/ts7-codex-alias.webp)

The interesting bit is `receipt.ts:3`. TypeScript found the call to `render` when I asked for references to `formatTotal`. Going the other way, asking for the definition of `render` took me back to `money.ts:1`. The hover result even included the return type I hadn't written.

I also passed a string to a function that expects a number. I removed the quotes around `4250` and ran the client again. Same three lines in the reference list. No more `TS2345`.

![Codex CLI shows render(4250), the same references, no diagnostics in receipt.ts and a successful tsc --noEmit check.](/images/ts7-codex-fixed.webp)

## Try it

From a checkout of [ts7-lsp](https://github.com/KevLehman/ts7-lsp), run `cd examples/alias`, then `npm install --ignore-scripts --no-package-lock`. Start Codex there and enter `!node trace.cjs`. The example uses fixed positions in those two files.

In [Claude Code](https://code.claude.com/docs/en/plugins/code-intelligence), the plugin handles the connection. Run these commands in a TypeScript 7 project.

```text
/plugin marketplace add KevLehman/ts7-lsp
/plugin install ts7-lsp@ts7-lsp --scope local
/reload-plugins
```

I tried the launcher on this blog, too. It picked up TypeScript 5.9.3, which didn't recognize `--lsp` or `--stdio`. That's why I added [`--check`](https://github.com/KevLehman/ts7-lsp#check-which-compiler-will-run). I'd rather see which compiler is too old than quietly switch to a different version on my machine.

{% embed https://github.com/KevLehman/ts7-lsp %}
