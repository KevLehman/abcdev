---
idx: 38
title: "GSoC after AI is very different"
date: 2026-12-24
slug: "gsoc-after-ai-is-very-different"
related: you-got-selected-for-gsoc-2026-now-what-1bdc
tags: ["gsoc", "opensource", "ai", "mentoring"]
excerpt: "AI wrote the spec, built the feature and fixed every issue your mentor found. The project works. What did you learn this summer?"
featuredImage: "../../assets/images/gsoc-after-ai-is-very-different.webp"
draft: false
unlisted: true
featured: false
---

Back in May I wrote this in an [article for the people who got selected for Google Summer of Code](/you-got-selected-for-gsoc-2026-now-what-1bdc/).

> [!QUOTE] Me, a few months ago
>
> Maintainers can smell it.

I was talking about AI-generated code. Sometimes the person even forgets to delete part of the conversation with the LLM lol.

But what happens when the code is good?

And I mean *good*. The fix makes sense, the test fails without your changes and passes with them. The PR gets merged and the code goes to production.

We're all using AI now. I use Codex myself. And I think we're going to see a lot more of those good PRs.

But what's the point of spending a whole summer on a project if you ask AI to write the spec, hand it to an agent to build the whole thing and never bother to check what it's doing?

The project got a new feature. **What did you learn?**

> [!NOTE] Applying for GSoC?
>
> Check [your organization's AI policy](https://developers.google.com/open-source/gsoc/resources/ai_guidance). Some organizations don't allow AI even for writing the proposal.

## What does “send the same message twice” mean?

In [one of my talks](/talks/open-source-contributions/) I use a simple example. You're on a slow connection, you click Send and press Enter and end up sending the same message twice.

The button and the keyboard shortcut call the same function. You add a check there to skip the second request while the first one is pending. Your test clicks Send, presses Enter and checks that only one request went out. It passes.

Your mentor asks whether you can still send a message to somebody else while that request is pending.

You paste the comment into your agent. It moves the check to each individual chat and adds a test. That's actually where the example in my talk ends.

But say you send these two messages before the server responds.

> [!CHAT] Same chat, a few seconds apart
>
> - Deploy it
> - to staging

That second message is pretty important lol. And the fix you just submitted blocks it.

![After clicking Send on “Deploy it”, pressing Enter again should deliver just one message. Typing “to staging” before pressing Enter should deliver both.](/images/gsoc-two-sends.svg)

<details>
<summary>Reproduce it on paper</summary>

> [!ENV] Fictional chat app
>
> ```text
> RESPONSE_DELAY_MS=5000
> ```

> [!TREE] Two ways to send
>
> - Composer
>   - Send button
>   - Keyboard shortcut

> [!KEYS] In the composer
>
> - `Enter` sends
> - `Shift + Enter` inserts a line break

> [!ENDPOINT] Send a message
>
> `POST /rooms/42/messages`

> [!STEPS] With the per-chat check
>
> 1. Send “Deploy it”.
> 2. Two seconds later, send “to staging”.
> 3. Count the requests.

> [!TERMINAL] Expected trace with the bug
>
> ```text
> 0s  POST  "Deploy it"
> 2s  SKIP  "to staging"
> 5s  201   "Deploy it"
> ```

> [!WARNING] Check the draft too
>
> Does the first response clear what you just typed?

</details>

You could spend the whole summer like this. Your mentor finds a problem, you send the comment to your agent and a few minutes later the PR is ready for another review.

Now imagine you're the one who tried sending that second message. You open the network tab, type “to staging”, press Enter and nothing happens. There's only one request. Which, funny enough, is exactly what your test says should happen.

**What did you leave out of the spec?**

You wanted to prevent somebody from sending one message twice. You ended up preventing them from sending two messages.

Make a copy of your test and type “to staging” before pressing Enter. Now you expect *two* requests. Codex could've written both tests for you. You still had to figure out how the app should behave, and you learned why the first test alone gave you a false sense of security.

## You get to figure this out with somebody

In [*Mentorship, Interrupted*](https://arxiv.org/abs/2610.38167), the authors went through the GSoC mentors' mailing list and interviewed 15 mentors and organization administrators. One mentor thought AI helped contributors ask more specific questions. Another had trouble figuring out what their contributors were thinking because they'd gone quiet.

{% embed https://research.google/pubs/mentorship-interrupted-how-ai-disrupts-the-gsoc-pipeline-and-why-mentors-matter-more/ %}

GSoC gives you a few months to learn how to contribute to an open source project. Sometimes you get to take that half-finished PR to the very person who wrote the message composer and debug it together. How often do you get to do that?

And what happens when you actually want to send “Deploy it” twice?

<details>
<summary>Would comparing the text work?</summary>

> [!SPEC] While the first request is pending
>
> Each new draft gets a unique ID. Two actions on one draft share its ID. Each draft should go through once.

> [!TABLE] How many requests should start?
>
> | Second action | Total |
> | --- | --- |
> | Enter on the original draft | 1 |
> | Send in another chat | 2 |
> | Send “to staging” here | 2 |
> | Type “Deploy it” again and send | 2 |

> [!COMPARE] Two identical messages in one chat
>
> | | First ID | Second ID |
> | --- | --- | --- |
> | Accidental double submission | A | A |
> | Deliberate repetition | A | B |

> [!DECISION] What counts as a duplicate?
>
> Check the pending draft ID. I'm perfectly capable of sending “hello” twice, especially when you're ignoring me.

> [!FLOW] One possible implementation
>
> Capture draft → skip pending IDs → mark pending → send → release ID on completion

</details>

<details>
<summary>Compare the fixes across four ways of sending a message</summary>

> [!RANK] Predicted passes in the four examples above
>
> - Check draft ID: 4
> - Check text within the chat: 3
> - Check chat: 2
> - One global flag: 1

> [!METER] Where my talk ended
>
> 50% of these cases work with one pending flag per chat.

> [!WAFFLE] Comparing text
>
> 25% of the cases still fail. You can't deliberately repeat yourself.

> [!CHART] Requests started across the four cases
>
> ```text
> No check  ████████ 8
> Draft ID  ███████  7
> Text      ██████   6
> Chat      █████    5
> Global    ████     4
> ```

> [!SPARK] Pending requests as both sends start and finish
>
> 0 1 2 1 0

> [!STAT] With the draft ID check
>
> - **1** duplicate prevented
> - **0** intentional sends blocked

</details>

Ask your agent to find where the composer clears the text. Put a breakpoint there. Does the next draft get a new ID right away or when the server responds? Does it even have an ID? I have no idea, I just made up the app.

## Ok, now you review my PR

[Sanket Shevkar wrote about an idea from the GSoC Mentor Summit](https://accordproject.org/news/accord-project-at-gsoc-mentor-summit-2026/). Give applicants a problem and let them figure out what to propose. I like that idea. Why stop once you're selected?

{% embed https://accordproject.org/news/accord-project-at-gsoc-mentor-summit-2026/ %}

Two weeks later I open a PR that disables the upload button while a file is being uploaded. You've already spent quite a bit of time figuring out all the different ways to send a message. What would you try first?

<details>
<summary>What would you ask me before approving?</summary>

> [!DIFF] My pull request
>
> - Added a pending flag to the button.
> - Kept drag and drop as it was.

> [!CHECK] Try it
>
> - [x] Check that the button stays disabled.
> - [ ] Drop another file into the chat.
> - [ ] Paste a screenshot.

> [!FAQ] Can two uploads run at once?
>
> **Does the app support it?** Check what happens when you select two files together.

> [!TIMELINE] A failure worth checking
>
> - Start uploading a video.
> - Paste a screenshot.
> - The screenshot finishes first. Is the video still listed?

> [!BOARD] Split the review
>
> - **You**
>   - Check the other ways to upload.
> - **Me**
>   - Check what the server accepts.

> [!CHANGELOG] A possible release note after your review
>
> - Fixed an issue where uploading a screenshot hid an ongoing video upload.

</details>

> [!TIP] Reviewing your mentor's PR
>
> You can leave a comment asking how something works. You don't need to find a bug to justify being there.

One of [Google's goals for GSoC](https://developers.google.com/open-source/gsoc/faq) is for people to stick around in open source. We spend quite a bit of time teaching you how to get a PR merged. How much time do we spend teaching you how to review somebody else's?

By the end of the summer, you could be the person a new contributor asks for help with the message composer. You already know why that one weird check is there. You put it there.
