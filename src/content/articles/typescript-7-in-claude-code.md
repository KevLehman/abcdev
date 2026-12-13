---
idx: 35
title: "I wanted TypeScript and Oxlint in Codex"
date: 2026-12-12
slug: "typescript-7-in-claude-code"
tags: ["typescript", "oxlint", "codex", "claude code", "open source"]
excerpt: "Oxlint had already told me I left a debugger in the file. So why was the list of problems empty?"
featuredImage: "../../assets/images/ts7-lsp.webp"
draft: false
unlisted: true
featured: false
---

I left a `debugger` in a TypeScript file for the sole purpose of getting [Oxlint](https://oxc.rs/docs/guide/usage/linter/editors) to complain about it.

And it did! As soon as we opened the file it told us we weren't allowed to use `debugger`. It even offered to remove it for us.

Now, all I had to do was ask Oxlint for the list of problems in that very same file and pass it along to Codex.

I got back an empty array.

## Why was I asking Oxlint for a list?

I had written [a plugin for Claude Code](https://github.com/KevLehman/ts7-lsp) to use TypeScript 7 as a language server. I wanted to get back whatever TypeScript had to say about the file I was editing *and* whatever Oxlint had to say about it. So I asked [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) to help me implement it in Codex.

I have a function in `money.ts` that takes an amount in cents and gives me back a string with two decimal places.

```ts
export function formatTotal(cents: number) {
  return (cents / 100).toFixed(2);
}
```

And, for whatever reason, when I imported it in `receipt.ts` I decided to call it `render`.

```ts
import { formatTotal as render } from "./money";

export const label = render("4250");
```

Here's what that looked like in Codex when we were testing the first plugin.

![Codex CLI finds two text matches for formatTotal. TypeScript also finds the call to render on line 3 of receipt.ts.](/images/ts7-codex-alias.webp)

See `receipt.ts:3`? The only line where I'm actually calling `formatTotal` is the only one of the three that doesn't have the word `formatTotal` in it.

I'm also passing it a string and the function takes a number. So I removed the quotes around `4250` and ran it again.

![The original TypeScript example in Codex CLI after removing the quotes. TypeScript reports no diagnostics and the type check passes.](/images/ts7-codex-fixed.webp)

Now, if I leave a `debugger;` right underneath that line, does my code still compile?

Well, yes! I'd still like Codex to let me know I left a `debugger` in there.

## Why don't you just install both plugins?

Well, [other people had already tried that in Claude Code](https://github.com/anthropics/claude-code/issues/32912). When two plugins handled the same file extension, only one of the language servers would start. And I wanted to use both in Codex, too.

Astra wrote [a little Node.js application](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js) that starts TypeScript and Oxlint. Both implement the Language Server Protocol (LSP), so we can send the same file to both, ask each one what's wrong with it and put the results together.

Claude Code talks to that application using LSP. For Codex, Astra exposed a tool called [`inspect_typescript`](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/mcp.js) using the Model Context Protocol (MCP).

So, what happened to the `debugger`? Turns out Oxlint was sending us the warning when we opened the file and our application was waiting for the answer to a question we asked *after* we opened it.

Astra tried the same file with and without [`workspace.diagnostics.refreshSupport`](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L60-L68). With Oxlint 1.97.0, letting it know our application could handle a request to refresh the diagnostics was what got it to answer our question.

If you want to try it, we left both the quotes and the `debugger` in [the example](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/example/receipt.ts). I'm using Node.js 24.24.0.

```sh
git clone https://github.com/KevLehman/ts7-oxc-lsp.git
cd ts7-oxc-lsp
npm ci --ignore-scripts
node demo.js
```

> [!TERMINAL] TypeScript 7.0.2 and Oxlint 1.97.0
>
> ```text
> Definition: money.ts:1
> References: receipt.ts:1, receipt.ts:3
> Hover: (alias) function formatTotal(cents: number): string
> TS2345 Argument of type 'string' is not assignable to parameter of type 'number'.
> eslint(no-debugger) `debugger` statement is not allowed
> ```

## Did Codex use it?

You don't even need Codex to run `demo.js`. It's a little MCP client. So, to make sure we could actually use the thing in Codex, Astra started the Codex app server and called `inspect_typescript` from there.

On what file? Well, on [the one it had just written](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js). We used it to check where we were calling `discover`, the function that figures out which copy of TypeScript and Oxlint to use.

You can try that one, too. Run `node demo.js engine.js 8 18` from the same directory. That's the file, line and column where you'll find `discover`. You'll get the definition in [`engine.js`](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L8), the import in [`server.js`](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/server.js#L3) and the [one place where we call it](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/server.js#L10).

{% embed https://github.com/KevLehman/ts7-oxc-lsp %}

How much did it cost me to start the other two processes? On my machine, starting the original plugin and getting the first diagnostic report for `receipt.ts` took 91 ms. With the new plugin it took 150 ms. That's the median of five runs each, starting from scratch every time.

I'm fine with the extra 59 ms. What I didn't want to do was start TypeScript and Oxlint every time I asked Codex a question. So we leave both running for the duration of the session.
