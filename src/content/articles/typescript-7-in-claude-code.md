---
idx: 35
title: "How I got Codex to talk to TypeScript"
date: 2026-12-12
slug: "typescript-7-in-claude-code"
tags: ["typescript", "oxlint", "codex", "claude code", "open source"]
excerpt: "I asked Codex to show me how it was using a plugin I wrote for Claude Code. Take a look at the command in the screenshot."
featuredImage: "../../assets/images/ts7-lsp.webp"
draft: false
unlisted: true
featured: false
---

I asked Codex to help me improve [a plugin I wrote for Claude Code](https://github.com/KevLehman/ts7-lsp) and, since I wanted to write a little bit about it, I asked it to take a couple of screenshots of itself using the plugin.

![Codex CLI shows a search for formatTotal followed by the output of node trace.cjs. TypeScript also finds the call on line 3 of receipt.ts.](/images/ts7-codex-alias.webp)

See where it says **You ran** `node trace.cjs`?

In [that little script](https://github.com/KevLehman/ts7-lsp/blob/main/examples/alias/trace.cjs#L44-L54) we hardcoded the names of both files, the line and even the column where you'd find the function I wanted to ask TypeScript about.

Which is great if the only function I'm ever going to be interested in is `formatTotal` and I don't move it.

## What did we have to implement?

The plugin I wrote for Claude Code is pretty much [a shell script](https://github.com/KevLehman/ts7-lsp/blob/main/plugins/ts7-lsp/bin/ts7-lsp). In my case it finds the copy of TypeScript 7 I have installed in the project and runs `tsc --lsp --stdio`.

Now, how much code did I have to write to get Claude Code to find all the references to a function? None. [Claude Code](https://code.claude.com/docs/en/plugins/code-intelligence) already knows how to ask and TypeScript already knows how to answer. They both speak the Language Server Protocol (LSP).

Go back to the screenshot. If I search for `formatTotal` I get the definition in `money.ts` and the import in `receipt.ts`. Where am I calling it?

```ts
import { formatTotal as render } from "./money";

export const label = render("4250");
```

On line 3. That's the one TypeScript found for us.

And you can do it the other way around, too. Put the cursor on `render` and ask TypeScript where it's defined and it'll take you to `money.ts`. Hover over it and it'll tell you it takes a number and returns a string. And, as you can see, I'm passing it a string. I removed the quotes around `4250` and ran the script again.

![After removing the quotes around 4250, the original client still finds the call to render and TypeScript reports no errors.](/images/ts7-codex-fixed.webp)

## How do I put the cursor on `render` in Codex?

Well, how does my editor tell TypeScript where I have the cursor? It sends it the file, the line and the column. I can give Codex a tool that takes those three parameters and let it figure out where to put the cursor.

By now I also wanted to use [Oxlint](https://oxc.rs/docs/guide/usage/linter/editors). The problem with installing two plugins for the same file extension in Claude Code was that [only one of the language servers would start](https://github.com/anthropics/claude-code/issues/32912).

So I asked [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) to help me write a plugin for both. We ended up with [a little Node.js application](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L116-L144) that starts both language servers and leaves them running. If I want to know what's wrong with a file we ask both and put the results together. If I want to know where I'm calling a function we just ask TypeScript.

For Claude Code we changed [the command the plugin runs](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/.lsp.json) to `node server.js`. For Codex, Astra added `--mcp` to that very same application and exposed a tool called [`inspect_typescript`](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/mcp.js#L25-L60) using the Model Context Protocol.

If Codex only passes it the file name it gets back the errors and warnings for the saved file. Pass it the line and column, too, and [these are the three requests](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/mcp.js#L54-L58) we make to TypeScript.

```js
for (const method of ['hover', 'definition', 'references']) {
  const params = { textDocument, position };
  if (method === 'references') params.context = { includeDeclaration: true };
  result[method] = await backend.query(method, params);
}
```

{% embed https://github.com/KevLehman/ts7-oxc-lsp %}

If you want to play with it, I'm using Node.js 24 on a Mac. Run the following from your terminal.

```sh
git clone https://github.com/KevLehman/ts7-oxc-lsp.git
cd ts7-oxc-lsp
npm ci --ignore-scripts
codex -c 'mcp_servers.ts7-oxc={command="node",args=["server.js","--mcp"]}'
```

That last line makes the tool available for that particular session. If you're using Claude Code, run `claude --plugin-dir "$PWD"` instead, with any other TypeScript plugins disabled. To use it in [another project](https://github.com/KevLehman/ts7-oxc-lsp#use-it-in-another-project), make sure you trust the project. We're running the copy of TypeScript installed in it.

## Where are we using the code we just wrote?

Astra wrote a function called `discover` to look for TypeScript and Oxlint. So we started the Codex app server and used the plugin to find out where we were calling `discover` in the plugin itself. You can try it, too.

> Use `inspect_typescript` on `server.js`, line 10, column 16. Where's that function defined, what does it return and where else are we using it?

That's the `discover` in `const tools = discover(root)`. We got back the [definition in `engine.js`](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L8), the import and the call in `server.js`. And one of the things TypeScript told us about the return type was that `ox` could be `null`. We wrote the whole thing in JavaScript, BTW.

Now, take a look at [the last two lines of that function](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/engine.js#L29-L30).

```js
const ox = existsSync(path) ? { path, label: version(path) } : null;
return { ts, ox };
```

If I ask you to rename `ox` to `oxlint`, how many files do you have to modify?

We made a copy of the plugin and wrote out the last line like this.

```js
  return { ts, ox: ox };
```

Same file, same line. We asked Codex for the references to the first `ox` and got back, among other things, [the places where we're using `tools.ox` in `server.js`](https://github.com/KevLehman/ts7-oxc-lsp/blob/main/server.js#L15-L32). We moved four columns to the right and asked again. Both references were in `engine.js`.

I can change the name of the variable to `oxlint` and return `{ ts, ox: oxlint }`. If all I asked Codex to do was give my local variable a better name, I don't expect to see `server.js` in the diff.
