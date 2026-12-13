---
idx: 35
title: "TypeScript 7 in Codex and Claude Code"
date: 2026-12-12
slug: "typescript-7-in-claude-code"
tags: ["typescript", "codex", "claude code", "open source"]
excerpt: "I asked GPT-6.3 Astra to help me test a TypeScript 7 plugin I wrote for Claude Code. We did the whole thing in Codex."
featuredImage: "../../assets/images/ts7-lsp.webp"
draft: false
unlisted: true
featured: false
---

I asked Codex to help me improve [ts7-lsp](https://github.com/KevLehman/ts7-lsp), a TypeScript 7 plugin I wrote for Claude Code.

Now, I'm using [GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex. So, how do I get Astra to use a plugin I wrote for Claude Code?

Well, the part of the plugin that starts TypeScript's language server is a shell script. Astra wrote a [little Node.js client](https://github.com/KevLehman/ts7-lsp/tree/main/examples/alias) that runs that very same script and talks to TypeScript using the Language Server Protocol (LSP).

After doing all of this in Codex I asked it to write a little bit about what we had done. The title it came up with was “TypeScript 7 in Claude Code”.

## Where am I using this function?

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

If I asked you where I'm calling `formatTotal` you'd probably point me to the line where I'm calling `render`. How did you know it was the same function? Well, you read the import.

Astra can do that, too. But if TypeScript already knows where I'm using `formatTotal`, why don't we just ask TypeScript?

I tried both from [Codex CLI](https://learn.chatgpt.com/docs/codex/cli). First I searched for `formatTotal` using ripgrep and then I asked TypeScript for all the references to `formatTotal`.

![Codex CLI shows two text matches for formatTotal. The TypeScript reference list also includes receipt.ts on line 3, where render is called.](/images/ts7-codex-alias.webp)

See `receipt.ts:3`? The only line where I'm actually calling `formatTotal` is the only one of the three that doesn't have the word `formatTotal` in it.

Now, take a look at what Astra added to [`trace.cjs`](https://github.com/KevLehman/ts7-lsp/blob/main/examples/alias/trace.cjs) right before printing the results.

```js
assert(refs.some(ref =>
  ref.uri === textDocument.uri &&
  ref.range.start.line === call.position.line
));
```

It's checking that one of the references is on line 3 of `receipt.ts`. If TypeScript had given me back the exact same two lines I got from ripgrep, the script would've failed. I could've gotten both of those without installing TypeScript in the first place.

And it works the other way around, too. If I ask TypeScript to take me to the definition of `render`, I end up in `money.ts`. I can even get the same information I'd get if I hovered over `render` in my editor, including the fact that `formatTotal` returns a `string`, which I never specified.

And, if you go back and look at the one place where I'm calling this function, I'm passing it a string instead of a number. That's what the `TS2345` at the bottom of the screenshot is complaining about. I removed the quotes around `4250` and ran the client again.

![Codex CLI shows render(4250), the same references, no diagnostics in receipt.ts and a successful tsc --noEmit check.](/images/ts7-codex-fixed.webp)

## Ok, how do I try it?

If you want to play with it, clone [ts7-lsp](https://github.com/KevLehman/ts7-lsp) and run the following from the root of the repository.

```sh
cd examples/alias
npm install --ignore-scripts --no-package-lock
codex
```

Once you're in Codex, type `!node trace.cjs`. Or just run `node trace.cjs` in your terminal. The positions of `formatTotal` and `render` are hardcoded in the example, so keep that in mind if you move them around.

In [Claude Code](https://code.claude.com/docs/en/plugins/code-intelligence) you don't have to write a client. Install the plugin in a project that uses TypeScript 7 and Claude Code takes care of talking to the language server.

```text
/plugin marketplace add KevLehman/ts7-lsp
/plugin install ts7-lsp@ts7-lsp --scope local
/reload-plugins
```

{% embed https://github.com/KevLehman/ts7-lsp %}

Now, one of the things I wanted the plugin to do was use the version of TypeScript I had installed in the project. So I tried it on this blog and it didn't work.

Turns out I'm using TypeScript 5.9.3 on the very same blog where I'm telling you how to use TypeScript 7.

I added [`--check`](https://github.com/KevLehman/ts7-lsp#check-which-compiler-will-run) to the launcher so I could see which copy of TypeScript it was using. I could've had it look for TypeScript 7 somewhere else on my machine. But how useful is it for me to know that my code compiles with a version of TypeScript I'm not using?
