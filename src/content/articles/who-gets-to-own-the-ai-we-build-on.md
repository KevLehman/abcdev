---
idx: 32
title: "Who gets to own the AI we build on?"
date: 2026-12-01
slug: "who-gets-to-own-the-ai-we-build-on"
tags: ["ai", "opensource", "programming"]
excerpt: "Anthropic and OpenAI have good reasons to slow the AI race. They also have a financial stake in who gets to enter it."
draft: false
unlisted: true
featured: false
featuredImage: "../../assets/images/ai-gatehouse.webp"
---

There's money in building a great AI model. There's likely more money in being the *only* company that can build one. What do Anthropic and OpenAI stand to gain by slowing the race?

OpenAI and Anthropic can both come out ahead under stronger safeguards. If both have to test their next model before shipping it, neither has to worry as much about the other signing up customers by skipping the tests. Meanwhile, their investors can fund the work and their customers can keep paying for the models already on sale. Dario Amodei [makes that case himself](https://darioamodei.com/post/we-must-pace-the-frontier): he wants time for safety work “without sacrificing commercial advantage.”

In 1958, the U.S., Britain and the Soviet Union [suspended nuclear testing](https://history.state.gov/historicaldocuments/frus1961-63v07-09mSupp/summaryvii). They spent the next three years negotiating a ban. In September 1961, the Soviets resumed testing. [Kennedy said afterward](https://www.presidency.ucsb.edu/documents/the-presidents-news-conference-190) that Moscow had prepared the series in secret while the talks were still going on. Washington could see when Moscow broke the pause. It couldn't see how long Moscow had been getting ready to break it.

OpenAI ran into that uncertainty in September. [Sam Altman and Greg Brockman](https://openai.com/index/people-must-remain-in-control-of-the-future/) say they paused training and evaluation of their most capable models for safety work “at a real competitive cost to OpenAI.” Now, let's think for a second: I run a company that wants to make money. I publicly call for pacing the frontier, then I pause training for safety. If my rival keeps training and signs up the customers I was counting on, what are the odds I'm going to lose money being nice a second time?

Both companies want their model to be the gold standard for AI: the one developers reach for when they start a project and keep paying for once it ships. If I can persuade my rival to slow down while I keep going, I get the first shot at becoming that default. That's where the money is.

{% embed https://darioamodei.com/post/we-must-pace-the-frontier %}

The [second essay](https://darioamodei.com/post/we-must-pace-the-frontier-part-2) puts the decision in government hands: an agency could block training or deployment when a model crosses a capability threshold and its developer hasn't met the safety requirements. Amodei limits the proposal to developers at or near the frontier.

{% embed https://darioamodei.com/post/we-must-pace-the-frontier-part-2 %}

Altman and Brockman also make a case for competition in [*People must remain in control of the future*](https://openai.com/index/people-must-remain-in-control-of-the-future/). They argue that competing labs give people choices and help keep any one company from gaining too much power.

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
