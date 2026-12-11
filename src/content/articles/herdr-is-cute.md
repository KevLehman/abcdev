---
idx: 34
title: "Modded software is cute"
date: 2026-12-10
slug: "herdr-is-cute"
devtoUrl: "https://dev.to/kaleman15/modded-software-is-cute-57df"
tags: ["ai", "codingagents", "devtools"]
excerpt: "How many forks of the applications you use every day are you willing to maintain just because you wanted an extra button?"
featuredImage: "../../assets/images/herdr-is-cute.webp"
draft: false
unlisted: false
---

I wanted to add a button to [Herdr](https://herdr.dev/), the application I use to run my coding agents, so I asked Codex to help me implement it.

What does the button do? Well, it restarts Codex!

Every time there's an update available for Codex I have to restart it to use the new version, and I'd like to continue whatever I was doing in the conversation I already had open. So, all I wanted to do was right-click on the conversation, click on **Restart** and continue working.

Now, Herdr is Open Source. I can fork the repository, implement the feature and open a PR, which is great! But, how many forks of the applications you use on a daily basis are you willing to maintain just because you wanted an extra button?

And, being on the other end of those PRs, I know how easy it is to assume that because a feature is incredibly useful to *me*, the maintainers of the project should be willing to review it, merge it and maintain it for everybody else.

What I like about Herdr is that I can implement the feature, use it and, if you're interested in having the same feature, share it with you. And neither one of us has to maintain a fork.

{% embed https://herdr.dev/ %}

## Ok, how does that work?

The sidebar you see when you open Herdr is itself a mod written in JavaScript. If you go to `~/.config/herdr-app/` you'll find, among other things, the code Herdr uses to render that sidebar. So, if I want to add an option to the menu that shows up when I right-click on an agent, I can ask Codex to check how the other options were implemented and add mine.

My actual prompt was “is it possible to add a command to close and reopen all tabs?”

And only *after* we implemented it did I ask if I was going to get the same conversations back, which would've been a pretty good thing to ask before closing all my tabs.

Why was that important? At the time I had two agents working on Rocket.Chat. If you close both and start two instances of Codex in the Rocket.Chat repository, you have exactly what I asked for. You closed and reopened both tabs. Now, what happened to the conversations I was having with each one of them?

So, before closing an instance of Codex we get the session ID to be able to resume that particular conversation. If we can't get the ID, we don't close it. That last part came in pretty handy, cause on my machine the Codex status screen opened on **Overview** and the session ID was one tab over, under **Session**.

Once we fixed that, we tested it with a throwaway conversation and got a new process running in the same pane with the same session ID.

![A sheep jumps onto an oversized restart key.](/images/herdr-restart.webp)

Now, when you restart an agent it takes a little bit of time for it to show up again in the sidebar. I didn't like that. I wanted the agent to stay where it was and have a little spinner next to it so I could see which one was restarting.

Imagine me opening a second PR to add a spinner to the button I'm still trying to convince you to merge in the first PR. With Herdr I was already using the button by the time I figured out I wanted the spinner, and I could just ask Codex to add it.

## Why is Open Source so cool?

How many people have to be interested in a feature for it to be worth implementing?

Well, if I'm the one implementing it and I'm going to use it on a daily basis, *one*.

Now, if you ask me as a maintainer, I'd probably have a few more questions. For example, what happens if you click on **Restart** while the agent is working? How do you resume a conversation if the agent you're using is Claude Code instead of Codex? And who's going to fix this thing if a Codex update breaks it?

Those are pretty valid questions! But, how much time do I need to spend figuring out how to restart Claude Code in order to restart Codex on my machine?

That's one of the things I like the most about Open Source. You can disagree with me on how useful my feature is, close my PR and I can still use the software you wrote, with the changes I made to it. And if tomorrow somebody else has the same problem I had, I can share my changes with them.

![Two sheep lean out of vintage computer screens to pass a floppy disk between them.](/images/herdr-sharing.webp)

Now, I've always been able to do that by maintaining my own fork. Would I go through the hassle of keeping a fork of Herdr up to date just to restart Codex? Probably not.

And this is where I think the folks at Herdr did something pretty cool. They made the sidebar a mod, gave me the source code of the very same sidebar I use every day and even included an [`AGENTS.md` file](https://herdr.dev/guide/) explaining to my coding agent how to modify it.

If tomorrow Codex moves the session ID to another tab, I get to fix my mod. I'm perfectly fine with that. I was the one who wanted the button in the first place.
