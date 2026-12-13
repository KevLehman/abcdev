---
idx: 35
title: "ts7-oxc-lsp, one plugin for TypeScript 7 and Oxlint"
date: 2026-12-12
slug: "typescript-7-in-claude-code"
tags: ["typescript", "oxc", "oxlint", "codex", "claude code", "open source"]
excerpt: "I can understand having to disable one TypeScript plugin to use another one. But why would I have to disable TypeScript to use Oxlint?"
featuredImage: "../../assets/images/ts7-lsp.webp"
draft: false
unlisted: true
featured: false
---

One of the things I had to explain in [the installation instructions for my TypeScript plugin for Claude Code](https://github.com/KevLehman/ts7-lsp#install) was how to disable the TypeScript plugin for Claude Code.

Which makes sense. What do I want two TypeScript plugins for?

Now, if I want to use TypeScript 7 *and* [Oxlint](https://oxc.rs/docs/guide/usage/linter/editors), which one do I disable?

Other people had [already tried installing two plugins for the same file extension](https://github.com/anthropics/claude-code/issues/32912) and only one of the language servers would start. So I asked [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex to help me write a plugin that started both. And, since I was using Codex to write the thing, I wanted to be able to use it in Codex, too.

We called it `ts7-oxc-lsp`. The `oxc` part of the name comes from [Oxc](https://oxc.rs/), the project behind Oxlint.

{% embed https://github.com/KevLehman/ts7-oxc-lsp %}

## Ok, how does that work?

My first plugin is pretty much [a shell script](https://github.com/KevLehman/ts7-lsp/blob/main/plugins/ts7-lsp/bin/ts7-lsp). It finds the copy of TypeScript 7 I have installed in the project and runs `tsc --lsp --stdio`. From then on [Claude Code](https://code.claude.com/docs/en/plugins/code-intelligence) writes to TypeScript's standard input and reads from its standard output using the Language Server Protocol (LSP).

Now, I can start `oxlint --lsp` from that very same script. How do I get Claude Code to write to *that* process, too?

Astra wrote [a little Node.js application](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L116-L140) that starts `tsc --lsp --stdio` and `oxlint --lsp` and keeps a separate connection to each one. As far as Claude Code is concerned, [`node server.js` is the language server](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/.lsp.json).

If I want to know where I'm calling a function we ask TypeScript. If I want the suggested fix for a warning from Oxlint we ask Oxlint. Now, if I want to know what's wrong with the file I'm editing, we ask *both*.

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
> <svg viewBox="0 0 460 304" width="100%" role="img" aria-label="Claude Code connects over LSP or Codex connects over MCP to ts7-oxc-lsp. The plugin talks to both TypeScript 7 and Oxlint over LSP." style="display:block;max-width:28rem;margin:auto;font-family:var(--font-display)" text-anchor="middle" font-size="25" fill="currentColor">
>   <path d="M94 49V99H366V49M230 99V125M230 179V213M94 238V213H366V238" fill="none" stroke="var(--slate)" stroke-width="2"/>
>   <path d="M1 1H187V49H1ZM273 1H459V49H273ZM1 238H187V303H1ZM273 238H459V303H273Z" stroke="var(--slate)" fill="var(--surface)"/>
>   <rect x="117" y="125" width="226" height="54" fill="var(--signal)"/>
>   <g font-weight="600">
>     <text x="94" y="33">Claude Code</text><text x="366" y="33">Codex</text>
>     <text x="230" y="160" fill="var(--selection-ink)" style="font-family:var(--font-mono)">ts7-oxc-lsp</text>
>     <text x="94" y="265">TypeScript 7</text><text x="366" y="265">Oxlint</text>
>   </g>
>   <g font-size="23" fill="var(--slate)">
>     <text x="230" y="32">or</text>
>     <text x="128" y="81">LSP</text><text x="332" y="81">MCP</text>
>     <text x="94" y="291">Go</text><text x="366" y="291">Rust</text>
>   </g>
> </svg>

To try it on the plugin's own source code, run the following. I'm using Node.js 24 on a Mac.

```sh
git clone https://github.com/KevLehman/ts7-oxc-lsp.git
cd ts7-oxc-lsp
npm ci --ignore-scripts
node server.js --check
codex -c 'mcp_servers.ts7-oxc={command="node",args=["server.js","--mcp"]}'
```

`--check` tells you which copy of each tool we're going to use. The last line connects Codex for that session.

If you're using Claude Code, disable any other TypeScript plugins and run `claude --plugin-dir "$PWD"` instead of that last command. To use it in [another project](https://github.com/KevLehman/ts7-oxc-lsp#use-it-in-another-project), make sure you trust the project. We're running the executables installed in it.

## What can I ask it?

These are the screenshots we took in Codex when we were testing the first plugin. We imported `formatTotal` as `render` in `receipt.ts`.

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

We also used the plugin on [the code Astra had just written](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/server.js#L10). Ask Codex to do the same thing on `server.js`, line 10, column 16. It'll take you to [the function that looks for both executables](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L8-L30) and tell you that `ox` can be `null`.

Why would I want to make Oxlint optional in a plugin I wrote for the sole purpose of running Oxlint and TypeScript together?

Well, if I open a TypeScript project that doesn't use Oxlint, I'd still like to be able to find all the references to a function.
