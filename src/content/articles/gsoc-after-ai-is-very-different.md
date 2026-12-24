---
idx: 38
title: "GSoC after AI is very different"
date: 2026-12-24
slug: "gsoc-after-ai-is-very-different"
related: you-got-selected-for-gsoc-2026-now-what-1bdc
tags: ["gsoc", "opensource", "ai", "mentoring"]
excerpt: "Your mentor leaves a review. You paste it into your agent. The agent explains the fix and you paste that back into GitHub. What did you learn?"
featuredImage: "../../assets/images/gsoc-after-ai-is-very-different.webp"
draft: false
unlisted: true
featured: false
---

Open [this review comment on a Rocket.Chat PR](https://github.com/RocketChat/Rocket.Chat/pull/43580#discussion_r4497860971) and scroll down a little bit. There's a section called **Prompt for AI agents**.

The bot found something worth checking and went through the trouble of writing the prompt for you too. You can copy it, paste it into your agent and go do something else.

Now imagine you're doing Google Summer of Code and the person leaving you a comment is your mentor. You read it, have absolutely no idea what they're talking about and do exactly the same thing.

Your agent makes the changes, runs the tests and gives you a pretty good explanation of what was wrong. You copy that explanation, paste it into GitHub and request another review.

Your mentor has a follow-up question.

Where do you paste it?

![You forward your mentor's question to the agent and its reply to your mentor. The next question takes the same route.](/images/gsoc-review-loop.svg)

Back in May I wrote this in an [article for the people who got selected for GSoC](/you-got-selected-for-gsoc-2026-now-what-1bdc/).

> [!QUOTE] On spotting AI-generated code
>
> Maintainers can smell it.

Ok, say we can tell. Now what? We're all using AI now. I use Codex myself. And I think we're going to see a lot more *good* PRs. The changes make sense, the tests pass, the feature works and the code goes to production.

But what's the point of doing a GSoC project if you ask AI to write the spec, send an agent to build it and spend the summer forwarding messages between your mentor and your agent?

**The project got a new feature. What did you learn?**

> [!NOTE] Applying for GSoC?
>
> Check [your organization's AI policy](https://developers.google.com/open-source/gsoc/resources/ai_guidance). Some organizations don't allow AI even for writing the proposal.

## What was the bot asking for?

Back to [the actual PR](https://github.com/RocketChat/Rocket.Chat/pull/43580). What I like about this one is that the author took two suggestions from the same bot and made two different decisions.

When several Rocket.Chat servers started at the same time, they loaded settings into memory. One server ran the database migrations while the others waited. By the time they were done waiting, some of the settings they'd loaded could already be outdated.

The fix was to read the settings again. Pretty reasonable. But what happens when a migration *deletes* a setting? You can read the whole database as many times as you want, you're never going to get that setting back. How do you know you have to remove it from memory?

[The bot caught that](https://github.com/RocketChat/Rocket.Chat/pull/43580#discussion_r4497860971). The author [added the cleanup and a test](https://github.com/RocketChat/Rocket.Chat/pull/43580/files). Then the bot [suggested changing another piece of code](https://github.com/RocketChat/Rocket.Chat/pull/43580#discussion_r4498197256) that handles settings removed while the server is running. The author [said that change belonged in a follow-up](https://github.com/RocketChat/Rocket.Chat/pull/43580#discussion_r4498202956).

{% embed https://github.com/RocketChat/Rocket.Chat/pull/43580 %}

<details>
<summary>How can a setting survive a database migration?</summary>

> [!ENV] Simplified setup
>
> Two servers, one database, a separate settings cache on each server.

> [!TIMELINE] During startup
>
> - Both servers cache setting A.
> - A migration deletes A.
> - The second server finishes waiting.

> [!TABLE] Before the reload
>
> | Where | Setting A |
> | --- | --- |
> | Database | Gone |
> | Second server's cache | Still there |

> [!SPEC] After the reload
>
> The cache should no longer contain A.

> [!TREE] Under apps/meteor/server
>
> - settings
>   - startup.ts
>   - startup.test.ts
>   - CachedSettings.ts
> - startup
>   - migrations
>     - xrun.ts

> [!STEPS] How the patch finds deleted settings
>
> 1. Save the IDs already in memory.
> 2. Cross off each ID returned by the database.
> 3. Remove the remaining IDs from the cache.

> [!WARNING] Why save the IDs first?
>
> A setting registered during the read could otherwise look like a deletion.

> [!DIFF] One more distinction
>
> - Removed record — drop the ID.
> - Record with an undefined value — keep the ID.

> [!CHANGELOG] What changed for users
>
> Servers pick up migrated settings without another restart.

</details>

<details>
<summary>What can you tell about a PR just by counting things?</summary>

These numbers come from the [files](https://github.com/RocketChat/Rocket.Chat/pull/43580/files) and [inline review comments](https://api.github.com/repos/RocketChat/Rocket.Chat/pulls/43580/comments), including replies.

> [!STAT] Rocket.Chat PR #43580
>
> - **4** commits
> - **5** files
> - **157** lines added

> [!METER] Lines added in the test file
>
> 63% of the additions (99 of 157, rounded).

> [!RANK] Inline comments by account
>
> - CodeRabbit: 6
> - PR author: 5
> - cubic: 4

> [!WAFFLE] Bot accounts
>
> 67% of inline comments (10 of 15, rounded).

> [!CHART] Inline comments by file
>
> ```text
> startup.ts  █████████████ 13
> xrun.ts     ██             2
> ```

> [!SPARK] Comments per ten minutes starting at 21:30 UTC on November 6, 2026
>
> 3 3 4 3 2

> [!ENDPOINT] GitHub review comments
>
> `GET /repos/RocketChat/Rocket.Chat/pulls/43580/comments`

> [!TERMINAL] Read the comments with the GitHub CLI
>
> ```sh
> gh api repos/RocketChat/Rocket.Chat/pulls/43580/comments --jq '.[].body'
> ```

None of these numbers tell you whether the author should've made that second change.

</details>

## You can disagree with a review

Say that's your GSoC project and you send both comments to your agent. It makes both changes. Your mentor comes back asking why fixing a bug that only happens during startup required changing how every running server handles a deleted setting.

Up until you read that comment you didn't even know there were two places handling this.

Paste the question into Codex and you might get a very convincing explanation of why both changes belong together. Ask it to address the review and you might get a new commit reverting the second change. Which one are you going to submit?

In [*Mentorship, Interrupted*](https://arxiv.org/abs/2610.38167), the authors went through the GSoC mentors' mailing list and interviewed 15 mentors and organization administrators. One mentor described asking contributors why they'd made a change and getting what the mentor identified as an AI-generated answer.

{% embed https://research.google/pubs/mentorship-interrupted-how-ai-disrupts-the-gsoc-pipeline-and-why-mentors-matter-more/ %}

The funny thing is that the first thing you typed into your agent might've been the most useful thing you could've sent your mentor. *I didn't know we handled this in two places. When does the second one run?*

## What do you do with the next comment?

Ask Codex to help you find both places. In a codebase as big as Rocket.Chat, finding the files can take longer than reading them.

Then leave the second file alone and try the upgrade again. Can you still reproduce the bug? What happens if you delete a setting *after* the servers start?

Maybe you've just found a separate bug. Now you can open an issue, explain how to reproduce it and link it in your reply. You could even disagree with your mentor and make a pretty good case for fixing both in the same PR.

<details>
<summary>Try a review question from the same patch</summary>

Why does the patch take a copy of the cached IDs before reading the database?

> [!KEYS] In your editor
>
> - `⌘ F` to find `reloadSettings` on macOS
> - `Ctrl F` on Windows or Linux

> [!FLOW] The case to look for
>
> Start reading → register a setting in memory → finish reading without that setting

> [!COMPARE] When do you collect the IDs?
>
> | | New setting |
> | --- | --- |
> | Before the read | Survives |
> | After the read | Mistakenly removed |

> [!CHECK] In startup.test.ts
>
> - [ ] Find the test that registers a setting during the read.
> - [ ] Predict what happens if you collect the IDs after the read and subtract the IDs returned.
> - [ ] Check your prediction against the assertion for `late`.

> [!CHAT] What to include in your reply
>
> - When the new setting appeared.
> - Why collecting the IDs later would remove it.

> [!DECISION] Keep the original order
>
> Only settings present before the read are candidates for removal.

> [!BOARD] Still unsure?
>
> - **You**
>   - Share the failing case.
> - **Mentor**
>   - Help trace when settings get registered.

> [!FAQ] Is the setting really deleted?
>
> **From the database?** No. This test only checks what stays in memory.

</details>

> [!TIP] When you're stuck
>
> Send your mentor the smallest example where what you expected and what actually happened are different. You don't have to wait until you've fixed it.

One of [Google's goals for GSoC](https://developers.google.com/open-source/gsoc/faq) is for people to stick around in open source. You get a few months to work alongside the people who built the software, ask them questions and have them question your decisions too.

By the end of the summer, somebody else could open a PR touching those same two files. You'd know enough to review it.
