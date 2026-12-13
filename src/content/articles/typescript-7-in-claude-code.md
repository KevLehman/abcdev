---
idx: 35
title: "ts7-oxc-lsp, one plugin for TypeScript 7 and Oxlint"
date: 2026-12-12
slug: "typescript-7-in-claude-code"
devtoUrl: "https://dev.to/kaleman15/ts7-oxc-lsp-one-plugin-for-typescript-7-and-oxlint-3pa8"
tags: ["typescript", "oxc", "oxlint", "codex", "claude code", "open source"]
excerpt: "Search for formatTotal in receipt.ts and you'll miss the only place I'm calling it. TypeScript knows exactly where it is. How do I get Codex to ask TypeScript?"
featuredImage: "../../assets/images/ts7-lsp.webp"
draft: false
unlisted: false
featured: false
---

Search for `formatTotal` in [this file](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/example/receipt.ts) and you'll miss the only place I'm calling it.

```ts
import { formatTotal as render } from './money';

export const label = render('4250');
debugger;
```

Granted, you can always scroll down two lines. Now, am I supposed to pass `render` a string or a number?

I don't even have to open `money.ts` to answer that. Hover over `render` in the editor and TypeScript will tell you the argument is called `cents` and it takes a number. Between TypeScript and [Oxlint](https://oxc.rs/docs/guide/usage/linter/editors) I have two things to fix in a four-line file, and one of the lines is empty.

How do I get Codex and Claude Code to ask the same two tools I'm using in my editor?

[GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) and I wrote [`ts7-oxc-lsp`](https://github.com/KevLehman/ts7-oxc-lsp), a plugin that runs TypeScript 7 and Oxlint. One of the things we used it for in Codex was to go through the code Astra had just written for the plugin.

{% embed https://github.com/KevLehman/ts7-oxc-lsp %}

## Ok, how does that work?

I already had [a shell script](https://github.com/KevLehman/ts7-lsp/blob/main/plugins/ts7-lsp/bin/ts7-lsp) that finds the copy of TypeScript 7 installed in the project and runs `tsc --lsp --stdio`. From then on [Claude Code](https://code.claude.com/docs/en/plugins/code-intelligence) writes to TypeScript's standard input and reads from its standard output using the Language Server Protocol (LSP).

Now, I can start `oxlint --lsp` from that very same script. How do I get Claude Code to write to *that* process, too?

Astra wrote [a little Node.js application](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L116-L140) that starts `tsc --lsp --stdio` and `oxlint --lsp` and keeps a separate connection to each one. As far as Claude Code is concerned, [`node server.js` is the language server](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/.lsp.json).

TypeScript knows where I'm calling `formatTotal`. Oxlint knows how to remove the `debugger`. For the list of problems in `receipt.ts` we ask both.

This is [the part of the plugin](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L127-L130) that puts the two answers together.

```js
async diagnostics(textDocument) {
  const reports = await all((s) =>
    s.rpc.sendRequest('textDocument/diagnostic', { textDocument })
  );
  return reports.flatMap((report) => report.items);
}
```

[`all` is a `Promise.all` over the servers we started](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L116-L120).

## How do I connect Codex to it?

We had Codex start the very same application with `node server.js --mcp`. That gives Codex access to a tool called [`inspect_typescript`](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/mcp.js#L25-L60) using the Model Context Protocol. Pass it the name of a saved file and you get the errors and warnings from both servers. We leave them running for the duration of the session.

> [!FLOW] Each session starts its own copy of the plugin
>
> ```d2 Claude Code connects over LSP or Codex over MCP. The plugin talks to TypeScript 7 and Oxlint.
> claude: Claude Code
> codex: Codex
> plugin: ts7-oxc-lsp {
>   style.fill: "#2347ff"
>   style.font-color: white
>   style.bold: true
> }
> ts: "TypeScript 7\nGo"
> ox: "Oxlint\nRust"
>
> claude -> plugin: LSP
> codex -> plugin: MCP
> plugin -> ts
> plugin -> ox
> ```

If you already have TypeScript 7 and Oxlint installed in your project, you can [get the plugin from npm](https://www.npmjs.com/package/ts7-oxc-lsp). Run this once.

```sh
codex mcp add ts7-oxc -- npx -y ts7-oxc-lsp@0.1.0 --mcp
```

The next time you run `codex` from the root of your project, it'll use the copies of TypeScript and Oxlint you installed there. Keep that in mind when you open somebody else's project. You're going to be running their executables.

If you want to follow along with the examples below, you'll need the plugin's source code. I'm using Node.js 24 on a Mac.

```sh
git clone https://github.com/KevLehman/ts7-oxc-lsp.git
cd ts7-oxc-lsp
npm ci --ignore-scripts
codex
```

If you're using Claude Code, skip the Codex setup, disable any other TypeScript plugins and run `claude --plugin-dir "$PWD"` in place of `codex`. [Here's how to use it in another project](https://github.com/KevLehman/ts7-oxc-lsp#use-it-in-another-project).

## What can I ask it?

Remember the search for `formatTotal`? We actually ran it in Codex when we were testing [the TypeScript-only plugin](https://github.com/KevLehman/ts7-lsp).

![The original TypeScript client in Codex. A text search finds the definition and import of formatTotal. TypeScript finds the call to render on line 3, too.](/images/ts7-codex-alias.webp)

See `receipt.ts:3`? TypeScript found the one call we missed when we searched for `formatTotal`. I was also passing it a string and the function takes a number, so I removed the quotes around `4250` and ran it again.

![The original TypeScript example after removing the quotes. The reference is still there and the type check passes.](/images/ts7-codex-fixed.webp)

Now, see where it says **You ran** `node trace.cjs`? In [that script](https://github.com/KevLehman/ts7-lsp/blob/main/examples/alias/trace.cjs#L44-L54) we hardcoded the file, the line and even the column where you'd find the function.

Those are now the arguments to `inspect_typescript`. Give it a position in the file and you get the equivalent of **Go to Definition**, **Find All References** and hovering over the function in your editor. Try it in Codex.

> Use `inspect_typescript` on `example/receipt.ts`, line 3, column 23. Where's `render` defined? What does it return? Where else am I using it? And what would you change in this file?

We left the quotes in [the new example](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/example/receipt.ts) and added a `debugger` so Oxlint would have something to say, too. Here's what `node demo.js` prints for that same call.

> [!TERMINAL] TypeScript 7.0.2 and Oxlint 1.97.0
>
> ```text
> Definition: money.ts:1
> References: receipt.ts:1, receipt.ts:3
> Hover: (alias) function formatTotal(cents: number): string
> TS2345 Argument of type 'string' is not assignable to parameter of type 'number'.
> eslint(no-debugger) `debugger` statement is not allowed
> ```

What `demo.js` doesn't print is [the edit Oxlint sent back](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/mcp.js#L43-L52) to remove the `debugger`. We tried removing it and got back just the TypeScript error. We put it back, removed the quotes and got back just the warning from Oxlint.

We also used the plugin on [the code Astra had just written](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/server.js#L11). Ask Codex to do the same thing on `server.js`, line 11, column 16. It'll take you to [the function that looks for both executables](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L8-L30) and tell you that `ox` can be `null`.

I made Oxlint optional. It would be a little ridiculous to have to install a linter just to find out where I'm calling a function.

People are doing [some really cool things with GPT-6.3 Astra](https://github.com/flowith-ai/awesome-gpt-6.3-astra). Somebody went and built [a simulator for the Paris Métro](https://metro-paris-simulator.openai.chatgpt.site/) and here I am all excited about a TypeScript plugin. But take a look at [the first commit](https://github.com/KevLehman/ts7-oxc-lsp/commit/b2a7c6c26e03bd1add574fa46107737f08917c4d). Granted, it's a small repo, but Astra pretty much one-shotted the whole thing. It even wrote a test that starts both servers, asks for the errors in `receipt.ts`, fixes the file and asks again to make sure they're gone.
