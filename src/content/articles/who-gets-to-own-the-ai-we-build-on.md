---
idx: 32
title: "Who gets to own the AI we build on?"
date: 2026-12-01
slug: "who-gets-to-own-the-ai-we-build-on"
tags: ["ai", "opensource", "programming"]
excerpt: "If my database host drops the version I need, I can move it. When an AI provider retires a model, what can I take with me?"
draft: false
unlisted: true
featured: false
featuredImage: "../../assets/images/ai-gatehouse.webp"
---

If my database host drops the version of PostgreSQL my application needs, I have a migration on my hands. I can restore a backup on another machine, run the same version there and upgrade after I've tested it. When Anthropic [retired Claude Sonnet 3.5 from its API](https://platform.claude.com/docs/en/about-claude/model-deprecations) on October 28, 2025, developers could take their prompts and test cases with them. The one thing they couldn't take was the model those tests had passed against.

I don't expect Anthropic to run an old model forever. What worries me about Anthropic and OpenAI helping write the safety rules for frontier AI is that the rules could make renting a model the only practical option. A choice between five database hosts means something because I can take PostgreSQL to a sixth. A choice between five proprietary models still leaves five companies deciding which parts of my application get to keep working.

In his [first essay](https://darioamodei.com/post/we-must-pace-the-frontier), Dario Amodei makes a proposal I like: give outside evaluators access comparable to what the lab's own safety researchers have, and let them publish uncomfortable findings. If a company says its model is safe, somebody outside the company ought to be able to look. He also wants competing labs to work together on safety standards, with the government mediating or allowing that coordination.

{% embed https://darioamodei.com/post/we-must-pace-the-frontier %}

The [second essay](https://darioamodei.com/post/we-must-pace-the-frontier-part-2) puts the decision in government hands: an agency could block training or deployment when a model crosses a capability threshold and its developer hasn't met the safety requirements. Amodei limits the proposal to developers at or near the frontier.

{% embed https://darioamodei.com/post/we-must-pace-the-frontier-part-2 %}

Sam Altman, Greg Brockman and OpenAI make a different case in [*People must remain in control of the future*](https://openai.com/index/people-must-remain-in-control-of-the-future/). They argue that competition gives people choices and helps keep any one company from gaining too much power. But competition also gives each lab a reason to keep going when it ought to stop. OpenAI says it paused training and evaluation of its most capable models in September for safety work, without knowing whether other labs were taking comparable precautions. A shared standard would make it easier for a lab to take that time without handing a rival a lead.

{% embed https://openai.com/index/people-must-remain-in-control-of-the-future/ %}

OpenAI would set limits on how far AI capabilities can exceed our own, then revisit those limits as our ability to supervise the systems improves. For the first threshold, the authors want a lab to show that people can monitor what its model is doing. I think that's a fair thing to ask. I also take their argument for competition seriously: choosing between two hosted models gives me some bargaining power. Being able to take the *same* model to another host gives me more, because I can change who gets my money without having to adopt a different model.

## What happens when a small lab catches up?

Suppose a university team and a commercial lab build models with comparable capabilities. I'd expect both to answer the same hard questions about what their models can do. But there's a difference between requiring evidence and requiring a particular way of producing it. If the only accepted route involves retaining an audit team the university can't afford, the commercial lab gets to ship. The university's cheapest option might be to abandon its own model and buy access to the one that passed. The rule can say nothing about who owns the model and still favor one kind of owner.

That's where the comparison to [Yanis Varoufakis's technofeudalism](https://www.yanisvaroufakis.eu/2023/09/07/technofeudalism-has-just-arrived/) makes sense to me. Paying someone to run GPUs is a perfectly good trade. The troubling part is what happens when you can't take your work anywhere else. You build the application, earn your customers' trust and take the support calls. Someone else can raise the price of every request or retire the model, and you get to explain the consequences to your customers. Varoufakis calls the income owners can extract from dependence on their platforms *cloud rent*. That's a risk of getting the rules wrong, even if the safety case for having rules is sound.

## What open source lets you keep

![A technician moves an orange cartridge between two servers with matching sockets.](/images/ai-portable-model.webp)

Take a team routing support tickets in Spanish. They've tested a model on the difficult cases: a billing question that sounds like a cancellation, or a regional expression that gets mistaken for abuse. A new model might do better overall and still get those cases wrong. With a hosted-only model, the provider's retirement date is the team's migration deadline. With a model they can run and modify, they can keep the tested version in production, compare the replacement on those tickets and switch when it works. They can pay somebody else to host it, too. Nobody on the support team needs to become a GPU expert for that second provider to be a meaningful option.

Downloadable weights already give you part of that freedom. Open source goes further because the next person may want to understand or change how the model was built. [Ai2's OLMo 2](https://allenai.org/olmo2), for example, includes training code, data, recipes and intermediate checkpoints. A researcher investigating a failure can compare stages of training and share what they find without needing a job at Ai2. That's why the [Open Source Initiative's definition](https://opensource.org/ai/open-source-ai-definition) asks for the code and information about the training data as well as the parameters. Being able to run the finished product and being able to work on it are different freedoms.

The hardest argument against releasing model weights is also the strongest argument for keeping them: once I have a copy, the lab can't switch it off. That protects my support team's working software. It also means the lab can't recall a dangerous model. I'd want an independent evaluation before release that takes that second consequence seriously, with public criteria and a way for a small lab to get its evidence heard.

Here's where I'd draw the line. If evaluators can show that a particular model poses a risk serious enough to keep its weights private, I'd support withholding it. But suppose the test for *every* model at the frontier were whether its maker could disable every copy tomorrow. An open model would fail before anyone tested what it could do. We'd have written a rule about who can own the software and called it a safety standard.
