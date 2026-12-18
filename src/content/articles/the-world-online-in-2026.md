---
idx: 36
title: "The world in 2026, as seen from the internet"
date: 2026-12-18
slug: "the-world-online-in-2026"
tags: ["internet", "technology", "ai", "El Salvador"]
excerpt: "A World Cup halftime, a school in Santa Tecla and a 40-minute silence behind the Moon. What could you tell about 2026 just by watching the traffic?"
featuredImage: "../../assets/images/2026-in-review.webp"
draft: false
unlisted: true
featured: false
---

At halftime in June's World Cup match between Algeria and Austria, internet traffic went up in Austria. In Algeria it went down.

Same game. Same fifteen minutes. What were people doing?

[Cloudflare broke down the requests by type](https://blog.cloudflare.com/2026-world-cup-internet-traffic/). In Algeria, streaming and multimedia services accounted for much of the extra traffic during the match. At halftime, that traffic dipped. When the second half started, it came right back.

Think about what you do with your phone at halftime. Watching on TV? You might pick it up to complain about the referee. Watching on your phone? You might finally put it down. That would explain why the graphs went in opposite directions.

How much of 2026 could you piece together just by watching what went over the wire, and when it stopped?

## What a second cable buys you

How many ways can you get data from India to the United States?

[In February, Google announced plans](https://blog.google/intl/en-in/company-news/announcing-america-india-connect-and-new-investments-to-advance-global-ai-access/) for new subsea fiber routes. From Visakhapatnam, on India's east coast, traffic could eventually reach the east coast of the US by going around Africa, or the west coast by way of Singapore and Australia. Quite a detour, until a cable breaks and you need a second route.

A second route does little for you when a government orders a shutdown. On January 8, between 8 and 8:30 p.m. local time, [traffic from Iran fell nearly 90%](https://blog.cloudflare.com/iran-protests-internet-shutdown) on Cloudflare's network. It [stayed close to zero until January 21](https://blog.cloudflare.com/q1-2026-internet-disruption-summary/), when a trickle came back for about a day.

Even with the network up and running, there's a pretty big gap between who can get a signal and who gets online. The [International Telecommunication Union estimated in November](https://www.itu.int/en/mediacentre/Pages/PR-2026-11-03-Facts-and-Figures.aspx) that 97% of the world's population lived within reach of at least a 3G network. **76% actually used the internet.** That left about 2 billion people offline.

Take Rwanda. In September, [the GSMA reported](https://www.gsma.com/newsroom/press-release/digital-reforms-could-connect-over-1-million-more-people-to-mobile-internet-in-rwanda-gsma-finds/) that 4G covered roughly 96% of the population. One of the expenses still keeping families offline was buying the phone in the first place.

## 260 Mbps, occasionally

In April, four astronauts got a pretty decent upload speed on their way around the Moon.

NASA's Orion spacecraft established several **260 Mbps** laser links back to Earth during Artemis II. Over the course of the mission, the optical system exchanged 484 GB with Earth, including the photos of Earth disappearing below the lunar horizon and coming back up on the other side.

{% embed https://www.nasa.gov/missions/artemis/artemis-2/nasa-laser-terminal-enhances-views-during-artemis-ii-mission/ %}

Radio still did the day-to-day work. At lunar distances, NASA's radio systems on this mission managed single-digit megabits per second. The laser needed a clear line of sight to a telescope on Earth.

On April 6, [both went quiet for about 40 minutes](https://www.nasa.gov/blogs/missions/2026/04/06/artemis-ii-flight-day-6-crew-wraps-historic-lunar-flyby/). Right on schedule. There was a Moon in the way.

## The bots had a busy year

Back on Earth, who was asking for all those web pages? In its December review, [Cloudflare estimated](https://blog.cloudflare.com/radar-2026-year-in-review/) that bots made roughly three out of every five requests for HTML on its network. By November, among the bots Cloudflare could verify, crawlers collecting data to train AI models accounted for almost as many requests as search engine crawlers.

Web servers can handle a lot of automated requests. What happens when the person on the receiving end has to read each one?

In January, [Daniel Stenberg announced the end of curl's bug bounty](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/). The maintainers were spending too much time on bogus security reports, many of them generated with AI.

By April, [Stenberg had a much stranger update](https://daniel.haxx.se/blog/2026/04/22/high-quality-chaos/). He suspected that almost everybody submitting reports was still using AI. The junk had largely disappeared. Reports were coming in at about twice the rate of 2025, and roughly 15 to 16% were turning out to be real vulnerabilities.

You can close a bogus report once you've figured out what's wrong with it. A good report is where the work starts. Somebody has to fix the bug, review the patch and get a release out.

The team [paused vulnerability submissions for all of July](https://daniel.haxx.se/blog/2026/08/03/what-the-bliss-taught-us/). Among the things that finally got some attention were pull requests from people who'd been waiting to contribute features.

## What the teacher could see in Santa Tecla

In October, the World Bank described [a sixth-grade classroom in Santa Tecla, El Salvador](https://www.worldbank.org/en/news/feature/2026/10/08/aprender-futuro-el-salvador-utiliza-inteligencia-artificial-transformar-educacion). At the Centro Escolar Organización de los Estados Iberoamericanos, students worked through reading and math exercises with access to an AI tutor that could give them hints.

On the other side of the screen, their teacher, Luis Gustavo Escalante Santillana, could see where students were getting stuck while they were still working. He said that helped him spot gaps earlier.

Say 20 kids decide that 1/2 + 1/3 is 2/5. How many alerts should the teacher get? Probably one, with enough detail to see that all 20 are adding the denominators.

How much did students learn? In July, [1,198 volunteers from 171 Salvadoran schools](https://blogs.worldbank.org/en/latinamerica/el-salvador-sistema-alineado-educacion-tecnologia-servicio-aprendizajes-pueden-acelerar-cambios) in the broader education program took PISA for Schools. Their average reading score was 492 points, well above the national average of 366 the World Bank used for comparison.

That's encouraging. It's also tempting to subtract 366 from 492 and give the AI tutor credit for 126 points. Those numbers come from different groups of students. The volunteers didn't represent the whole country, and the program also changed teaching materials and teacher training.

## The day the Moon got in the way again

On August 12, as a solar eclipse crossed the North Atlantic, Cloudflare compared traffic in five-minute intervals with the same time on the three previous Wednesdays. Near the peak of the eclipse in each country, traffic dipped by as much as 47% in Iceland, 36% in Spain and 29% in Portugal.

{% embed https://blog.cloudflare.com/total-eclipse-internet-traffic-iceland-spain-portugal/ %}

In April, the Moon had blocked the signal. In August, the connection was fine. People had a good reason to put the phone down.
