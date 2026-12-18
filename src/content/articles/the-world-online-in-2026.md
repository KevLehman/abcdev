---
idx: 36
title: "2026 in tech, from Santa Tecla to the Moon"
date: 2026-12-18
slug: "the-world-online-in-2026"
tags: ["technology", "ai", "education", "security", "El Salvador"]
excerpt: "An AI tutor can help a student finish the assignment. What happens on the exam? This year, software engineers got to take that test too."
featuredImage: "../../assets/images/2026-in-review.webp"
draft: false
unlisted: true
featured: false
---

A sixth grader writes 1/2 + 1/3 = 2/5 in a notebook. A few minutes later, they cross out 2/5 and write 5/6.

It's pretty easy to work out how they got the wrong answer. They added the numbers on top and the numbers on the bottom.

How did they get the right one?

Suppose they used an AI tutor. It could have given them the answer. Or it could have asked a question the kid already knew enough to answer.

*You had half a pizza. Somebody gave you another slice. How did you end up with less than half a pizza?*

Either way, the page in the notebook looks exactly the same.

## What an AI tutor can tell a teacher in El Salvador

The fractions are a made-up example. Sixth graders in Santa Tecla, El Salvador, already have an AI tutor that offers hints as they work through reading and math exercises.

At the Centro Escolar Organización de los Estados Iberoamericanos, their teacher, Luis Gustavo Escalante Santillana, can see where students get stuck while they're still working. In October, [he told the World Bank](https://www.worldbank.org/en/news/feature/2026/10/08/aprender-futuro-el-salvador-utiliza-inteligencia-artificial-transformar-educacion) that this helped him spot gaps earlier.

How much does the kind of help a student gets matter once they close the laptop?

In [a study published in 2025](https://www.pnas.org/doi/10.1073/pnas.2422633122), researchers tried two versions of a GPT-4 tutor with nearly a thousand high school students in Turkey. Students who used a fairly standard chat interface did better on practice problems. On the exam, with the assistant gone, **they scored 17% lower than students who'd practiced without AI**. A version that used hints prepared by teachers all but eliminated that penalty. It didn't establish an advantage over practicing without AI either.

In Benin City, Nigeria, the benefits of [a six-week tutoring program](https://documents1.worldbank.org/curated/en/099548105192529324/pdf/IDU-c09f40d8-9ff8-42dc-b315-591157499be7.pdf) showed up on the regular end-of-term English exam, even though it covered material from the entire school year. In 2024, researchers randomly assigned places to interested students. Those offered a spot did better. The program included twelve 90-minute sessions after school with teachers and an AI tutor. Those extra 18 hours of instruction are part of what the researchers measured.

What about El Salvador? In July 2026, [1,198 volunteers from 171 schools in the education reform program](https://blogs.worldbank.org/en/latinamerica/el-salvador-sistema-alineado-educacion-tecnologia-servicio-aprendizajes-pueden-acelerar-cambios) took PISA for Schools. Their average reading score was 492. The national average the World Bank used for comparison was 366.

It would be wonderful to say those students had gained 126 points. What did they score before? We're comparing volunteers from selected schools with a national average. Even with a measure of their progress, we'd still have to work out how much came from the tutor. The schools changed their teaching materials and teacher training too.

Here's a comparison worth running. Give two groups the same lessons and the same amount of practice time. Randomly assign access to the tutor. A week later, give everyone unfamiliar problems to solve on their own. Keep track of which mistakes come back. That's something a teacher can use to plan Monday's lesson.

## The email that said curl had 45 vulnerabilities

On November 5, an automated email from Anthropic landed in Daniel Stenberg's inbox. The subject line said its scanner had found **45 security vulnerabilities in curl**.

This time the curl team had asked for the review. They'd spent a good chunk of the year trying to get a handle on the unsolicited ones.

In January, [Stenberg announced the end of curl's bug bounty](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/). The maintainers were spending too much time investigating imaginary vulnerabilities. By April, [the junk had largely disappeared](https://daniel.haxx.se/blog/2026/04/22/high-quality-chaos/), even though Stenberg suspected almost everyone was still using AI.

Reports were coming in at roughly twice the 2025 rate. And when the bug is real, you still have to fix it, review the patch and ship a release. In July, [the team paused security submissions for a month](https://daniel.haxx.se/blog/2026/08/03/what-the-bliss-taught-us/) to catch up on the rest of the project.

The November batch came with ways to reproduce the findings and, in many cases, suggested patches. Stenberg spread the work of opening the 45 GitHub issues over several days to give the team a fighting chance.

On November 18, he published the results of the initial review.

> [!TABLE] What the curl maintainers found
>
> | Assessment | Reports |
> | --- | ---: |
> | Confirmed vulnerabilities | 5 |
> | Bugs the team considered ordinary defects | 36 |
> | No bug | 3 |
> | Proposed change would introduce the reported vulnerability | 1 |

{% embed https://daniel.haxx.se/blog/2026/11/18/curl-on-oss-scanner/ %}

That last one is worth a second look. According to Stenberg, the existing code handled the case correctly. Accepting the proposed fix would have created the vulnerability described in the report.

So was the scanner right 5 times out of 45, or 41 times out of 45? Depends on whether you asked it to identify security vulnerabilities or find bugs. That's a pretty important distinction when you're deciding whether to ship an emergency update.

## The striker was in an offside position. Does the goal stand?

A real bug can fall short of a security vulnerability. Football has a surprisingly good parallel in [Law 11](https://www.theifab.com/laws/latest/offside/). Being in an offside position is perfectly legal.

At the 2022 tournament, the semi-automated offside system sent its information to the video assistant referee. [For 2026, FIFA changed who got the alert](https://inside.fifa.com/innovation/news/offside-decisions-referee-body-cams-innovation-world-cup-2026). In clear cases, it could go straight to the officials on the pitch.

Picture a shot from outside the box. A striker in an offside position is standing by the left post. The ball goes in at the right post. The striker never touches it. Now move the striker directly in front of the goalkeeper, blocking the keeper's view as the shot comes in.

The system can locate the striker equally well in both plays. In the second, the officials have to decide whether the striker prevented the keeper from playing the ball by clearly obstructing their view. FIFA left that call to the referees.

Even the people watching at home gave us a good example of how much context matters. At halftime during Algeria's match against Austria, [Cloudflare saw internet traffic rise in Austria and fall in Algeria](https://blog.cloudflare.com/2026-world-cup-internet-traffic/). Streaming services accounted for much of Algeria's extra traffic during play. Watching on TV? Halftime is a good time to pick up your phone. Watching on your phone? You might finally put it down.

## How 271 fixes made it into Firefox

In April, [Mozilla shipped Firefox 150 with fixes for 271 vulnerabilities](https://blog.mozilla.org/en/firefox/ai-security-zero-day-vulnerabilities/) identified with an early version of Claude Mythos Preview. How do you get through that many reports without spending the rest of the year answering email?

In May, the Firefox engineers explained what had changed. Their early attempts at having models read code and flag potential problems had produced too many false alarms to justify scaling up.

{% embed https://hacks.mozilla.org/2026/05/behind-the-scenes-hardening-firefox/ %}

Mozilla already had infrastructure for running automated tests. The team put it to work so an agent could write and run a test to demonstrate a suspected bug. That still leaves a surprising amount of work. Say five tests crash the browser in five different ways. How many fixes do you need? Do you already have one in progress? How serious is the failure?

More than a hundred people contributed code to the effort. Others sorted through reports, tested fixes and coordinated releases. For the person using the browser, the last step might take all of one click to restart Firefox.

## Three astronauts sharing a OneNote page

In April, [Orion exchanged 484 GB of data with Earth over laser links](https://www.nasa.gov/missions/artemis/artemis-2/nasa-laser-terminal-enhances-views-during-artemis-ii-mission/) that reached 260 Mbps on several occasions. As Artemis II passed behind the Moon, [the crew lost contact with Earth for about 40 minutes](https://www.nasa.gov/blogs/missions/2026/04/06/artemis-ii-flight-day-6-crew-wraps-historic-lunar-flyby/), right on schedule.

During that stretch, the astronauts saw faint flashes of light on the lunar surface. How do you figure out whether three people saw the same flash?

Take a look at [the screenshot NASA published](https://science.nasa.gov/feature/artemis-ii-preliminary-lunar-science-report/). Three astronauts marked the spots on a picture of the Moon in OneNote. Reid Wiseman used blue, Victor Glover green and Jeremy Hansen red. Someone drew circles around marks that probably belonged to the same impact.

After ruling out reflections from the spacecraft and cosmic rays, the science team confirmed five impact flashes. Apparently you still have to deal with duplicate reports 46,000 miles from the Moon.

## The programmers had to take a test too

In January, [Anthropic published an experiment with 52 software engineers](https://www.anthropic.com/research/AI-assistance-coding-skills). Most were junior developers. All of them used Python. None had used Trio, the asynchronous programming library they needed to implement two features.

The group with AI assistance finished about two minutes sooner on average. The time difference wasn't statistically significant. On a quiz immediately afterward, without the assistant, that group averaged 50% compared with 67% for those who'd coded by hand. **The biggest gap was on debugging questions.**

It's a small study about learning an unfamiliar library. Still, one of the things those developers had the most trouble with was exactly what curl's maintainers had to do 45 times in November.

Back to that sixth grader's notebook. The next day, with the tutor turned off, the same kid has to add half a cup of milk and a quarter of a cup. They write 2/6.

Will they cross it out on their own?
