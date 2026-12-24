---
idx: 38
title: "GSoC after AI is very different"
date: 2026-12-24
slug: "gsoc-after-ai-is-very-different"
related: you-got-selected-for-gsoc-2026-now-what-1bdc
tags: ["gsoc", "opensource", "ai", "mentoring"]
excerpt: "I can approve your PR, use your code in production and still have no idea what you learned. That's a problem when I'm your GSoC mentor."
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

And I mean *good*. You found the bug, the fix makes sense, the test fails without your changes and passes with them. I'd approve that PR. I might've used AI to review it too.

It feels like we're all using AI. I use Codex myself. And I think we're going to see a lot more of those good PRs.

**I can approve your PR, use your code in production and still have no idea what you learned.** Which is a little bit of a problem when I'm your mentor.

> [!NOTE] Applying for GSoC?
>
> Check [your organization's AI policy](https://developers.google.com/open-source/gsoc/resources/ai_guidance). Some organizations don't allow AI even for writing the proposal.

## How much of your project did I do?

In [one of my talks](/talks/open-source-contributions/) I use a simple example. You're on a slow connection, you click Send and press Enter and end up sending the same message twice.

The button and the keyboard shortcut call the same function. You add a check there to skip the second request while the first one is pending. Works pretty well.

Now, can I send a message to somebody else while that request is still pending?

You paste my comment into your agent and it moves the check to each individual chat and adds a test. That's actually where the example in my talk ends.

But say I send you these two messages.

> [!CHAT] Same chat, a few seconds apart
>
> - Deploy it
> - to staging

I'd very much appreciate it if the second message went through as well.

![While “Deploy it” is sending, Enter should skip a duplicate but send a new draft saying “to staging”.](/images/gsoc-two-sends.svg)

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

I can keep doing this the whole summer. I find the edge case, I tell you where to look, I suggest a solution and you ask the agent to implement it. By the final evaluation we have a pretty good feature and a bunch of tests.

**Which one of us got better at reviewing code?**

I did. I got to think about all the ways I could break your implementation. I could've given you the opportunity to do the same thing by shutting up a little bit earlier.

## We do this as mentors too

It's Friday, you've been stuck for two days and it takes me five minutes to explain exactly how to fix this. I've just done the same thing I'm asking you to be careful with when using AI.

In [*Mentorship, Interrupted*](https://arxiv.org/abs/2610.38167), the authors went through the GSoC mentors' mailing list and interviewed 15 mentors and organization administrators. One mentor described how much **they** learned debugging something with a contributor. Another had trouble figuring out what their contributors were thinking because they'd gone quiet.

{% embed https://research.google/pubs/mentorship-interrupted-how-ai-disrupts-the-gsoc-pipeline-and-why-mentors-matter-more/ %}

You can be opening PRs, addressing every single one of my comments and still be pretty much absent from the conversation.

I'd much rather get a half-finished PR with a question about something you tried. We can sit down and debug it together. How often do you get to do that with the person who wrote the code?

Back to the chat. How can you tell whether I meant to send the same message twice?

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

Maybe you don't know how the app identifies a draft. Neither do I, I just made up the app. Ask your agent to help you find where the composer clears the text. Does the next draft get a new ID right away or when the server responds? That little detail could make my suggestion completely useless.

And please tell me when you figure that out. Otherwise I'll keep suggesting the same thing to the next person who comes along.

## Ok, now you review my PR

[Sanket Shevkar wrote about an idea from the GSoC Mentor Summit](https://accordproject.org/news/accord-project-at-gsoc-mentor-summit-2026/). Give applicants a problem and let them figure out what to propose. I like that idea. Why stop once you're selected?

{% embed https://accordproject.org/news/accord-project-at-gsoc-mentor-summit-2026/ %}

Say two weeks later I open a PR that disables the upload button while a file is being uploaded. You've spent more time working on the composer than I have. Why am I still the only one reviewing PRs?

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

One of [Google's goals for GSoC](https://developers.google.com/open-source/gsoc/faq) is for people to stick around in open source. We spend quite a bit of time teaching you how to get a PR merged. How much time do we spend teaching you how to decide whether somebody else's PR should be merged?

I'd be very happy to have your project running in production by the end of the summer. I'd be even happier if a few months later somebody opens a PR touching the message composer and the first thing I do is request a review from you.
