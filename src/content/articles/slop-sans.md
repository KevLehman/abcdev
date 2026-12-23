---
idx: 37
title: "How Slop Sans fits a model inside a font"
date: 2026-12-23
slug: "slop-sans"
devtoUrl: "https://dev.to/kaleman15/how-slop-sans-fits-a-model-inside-a-font-an0"
tags: ["typography", "ai", "writing"]
excerpt: "Slop Sans underlined four words in my first sentence. To check the whole paragraph for signs of AI writing, its editor measures how wide it is. Twice."
featuredImage: "../../assets/images/slop-sans.webp"
draft: false
unlisted: false
featured: false
---

> It’s worth noting that this command deletes your database.

See the red line under the first four words? That's the font. I'm using [Slop Sans](https://github.com/context-dot-dev/slopsans) for this entire article. It underlines phrases commonly associated with AI-generated text.

I could've saved myself four words and told you the same thing.

> This command deletes your database.

And you see? The first one, even tho it reads more "professional", it also reads very much like AI. Second one doesn't, so the red line doesn't appear. That's what this font is about.

## How does a font do that?

Go back to the first example and look at the last `t` in “that” and the first one in “this”. How does the font know where to stop drawing the line?

> [!NOTE] Characters, glyphs and contextual alternates
>
> A character is what you typed. A glyph is what the font draws. A font can have several drawings of the same letter.
>
> OpenType gives font designers a way to pick one of those drawings based on the surrounding text. The feature is called [contextual alternates](https://learn.microsoft.com/en-us/typography/opentype/spec/features_ae#tag-calt). Its four-letter name in the font file is `calt`.

![A close-up of the first warning. The last t in “that” uses t.flag, the underline stops before the space, and “this” starts with a regular t.](/images/slop-sans-glyphs.webp)

I ran the sentence through `hb-shape` twice, once with `calt` disabled and once with it enabled. This is a command line tool that uses HarfBuzz to do the work of picking and positioning the glyphs. You can actually see their names in the output.

> [!COMPARE] Where the underline ends with calt off and on
>
> | Position | Off | On |
> | --- | --- | --- |
> | Before “that” | `space` | `space.flag` |
> | End of “that” | `t` | `t.flag` |
> | After “that” | `space` | `space` |
> | Start of “this” | `t` | `t` |

Slop Sans has a version of the letter `t` called `t.flag` that comes with a little piece of the red line. My favorite one is `space.flag`. You need **an underlined version of a space** too, otherwise you'd have a gap between every pair of words. This is part of the "magic", `calt` means the fonts can change based on their surroundings. So, when the font detects the phrase to be "AI", it can change the whole part to be `letter.flag` and show it as an error. Nice.

OpenType fonts store these rules in a [glyph substitution table](https://learn.microsoft.com/en-us/typography/opentype/spec/gsub). A rule can check what comes before and after the glyph it's about to replace. Take [this example from the project](https://github.com/context-dot-dev/slopsans#readme).

> Let that sink in.

Keep typing.

> Let that sink into the wood.

We didn't touch the first three words and they all lost their underline. As soon as “in” becomes part of “into”, the rule no longer matches. The browser picks a different set of glyphs for the words you already typed, all of this automatically as you type. Isn't that cool?

{% embed https://github.com/context-dot-dev/slopsans %}

## Why would you measure a paragraph?

I went through the [code for the editor](https://github.com/context-dot-dev/slopsans/blob/5773ac559bea48bc2d12abc88c2ef1474c092f9d/playground/app/Signal.js#L8-L39) to see how they decide whether to show you a warning about AI-generated text. The first thing they do for that calculation is turn off the underlines. And for some reason they're [using a font size of 2,048 pixels](https://github.com/context-dot-dev/slopsans/blob/5773ac559bea48bc2d12abc88c2ef1474c092f9d/playground/app/style.css#L116-L127).

> [!NOTE] Stylistic sets and spacing
>
> A [stylistic set](https://learn.microsoft.com/en-us/typography/opentype/spec/features_pt#tag-ss01---ss20) lets a font designer group changes you can turn on together. The name `ss03` means “stylistic set 3”. What it does depends on the font.
>
> In Slop Sans it changes the **advance width**, the distance the browser moves before drawing the next glyph. Fonts store those distances in their own units. Slop Sans uses 2,048 units per em, so at that font size one unit corresponds to one CSS pixel.

Think about the amount of space between an `A` and a `V`. You can move the V a little closer to the A and save some space without making either letter any smaller. That's kerning. OpenType's [glyph positioning table](https://learn.microsoft.com/en-us/typography/opentype/spec/gpos) lets you do this for longer sequences too.

I ran `hb-shape` again with just the word “noting” from the first example.

![The word “noting” measures 6,070 font units with ss03 off and 6,196 with it on. The difference is 126 units.](/images/slop-sans-width.webp)

With `ss03` enabled, “noting” takes up 126 extra units. Do the same thing with “database” and you get 69 units back.

Where did those numbers come from? The [authors trained a linear model](https://github.com/context-dot-dev/slopsans/blob/main/DESIGN.md#fitting-the-passage-scorer) using scores from [EcoGPT](https://ecogpt.com)'s [DualDet-v3-9B](https://huggingface.co/ecogpt/dualdet-v3-9b). Certain sequences of characters contribute a positive number to the score, others a negative one. They took the weights the model learned and **put them in the font as spacing adjustments**.

Now you need to add up all those numbers. Well, the browser already does that for you every time it figures out how much space the text is going to take up.

Once you have at least 45 words, the [editor](https://slopsans.vercel.app/) takes up to the first 160, cleans them up and puts them in a hidden element on a single line. It measures the width with `ss03` off, then on, and subtracts the first measurement from the second. That gets rid of the width of the letters themselves and leaves you with the score.

I tried it in Safari with the first 54 words of this article, up to and including the second database warning.

> [!TABLE] The first 54 words at 2,048 pixels
>
> | Measurement | CSS pixels |
> | --- | ---: |
> | Stylistic set off | 323,488 |
> | Stylistic set on | 322,530 |
> | Difference | −958 |

The [cutoff for this version](https://github.com/context-dot-dev/slopsans/blob/5773ac559bea48bc2d12abc88c2ef1474c092f9d/source/rank.json) is 1,292. At or above that number the editor reports a strong AI-style signal. My sample came in at −958, so the editor would report no strong signal, even though the font underlined the first four words. Neither result proves who wrote it.

> [!NOTE] How much does this slow down the browser?
>
> I timed text layout in Safari Technology Preview on an M4 Pro with Slop Sans already loaded. Laying out 160 words at 18 pixels took **0.02 to 0.03 ms** with the underlines on or off. The two width measurements at 2,048 pixels took about **0.06 ms** combined.
>
> I took the median time per sample across 21 batches of 256 overlapping excerpts from a draft of this article. I timed updating a hidden element and reading its width. That excludes downloading the font and painting the page. The editor [waits 300 ms](https://github.com/context-dot-dev/slopsans/blob/5773ac559bea48bc2d12abc88c2ef1474c092f9d/playground/app/Signal.js#L40) after you stop typing before doing the check.
>
> So, it's pretty decent to be used as a regular font when writing. The only problem is that i don't like how it looks :(

## Apparently you can run Unix commands in a font too

There's a video on the [Shellvetica](https://eieio.games/shellvetica/) site of a Unix-like shell running inside Apple Pages. You select the font, type a dollar sign, a space and a command. To run it you type a space and a backslash. Pressing Enter doesn't work.

{% embed https://eieio.games/shellvetica/ %}

I can understand somebody wanting to use `grep` to search through a document. How do you even come up with the idea of implementing `grep` **in the font**?

I'd love to have a version of Slop Sans trained on my own writing. I could give an AI agent all the articles I've written in Spanish, ask it to figure out how often I start a paragraph the exact same way and have it generate the OpenType rules for the phrases I keep abusing.

Actually, I could start with one phrase. Have the agent build the font, open a draft in Pages and see what lights up. That's probably my favorite thing about coding with AI. I can afford to spend some time on an idea this ridiculous just because I'm curious to see if it works.

At this point my biggest limitation is my imagination. I can ask an agent to help me implement `grep` in a font. I could've spent another 20 years writing software and it would've never occurred to me to ask for that.
