---
idx: 32
title: "Who gets to own the AI we build on?"
date: 2026-12-01
slug: "who-gets-to-own-the-ai-we-build-on"
tags: ["ai", "opensource", "programming"]
excerpt: "Anthropic and OpenAI have good reasons to slow the AI race. They also have a financial stake in who gets to enter it."
draft: false
unlisted: false
devtoUrl: "https://dev.to/kaleman15/who-gets-to-own-the-ai-we-build-on-40l7"
featured: false
featuredImage: "../../assets/images/ai-gatehouse.webp"
---

There's money in building a great AI model. There's likely more money in being the *only* company that can build one. What do Anthropic and OpenAI stand to gain by slowing the race?

OpenAI and Anthropic can both come out ahead under stronger safeguards. If both have to test their next model before shipping it, neither has to worry as much about the other signing up customers by skipping the tests. Meanwhile, their investors can fund the work and their customers can keep paying for the models already on sale. Dario Amodei [makes that case himself](https://darioamodei.com/post/we-must-pace-the-frontier): he wants time for safety work “without sacrificing commercial advantage.”

In 1958, the U.S., Britain and the Soviet Union [suspended nuclear testing](https://history.state.gov/historicaldocuments/frus1961-63v07-09mSupp/summaryvii). They spent the next three years negotiating a ban. In September 1961, the Soviets resumed testing. [Kennedy said afterward](https://www.presidency.ucsb.edu/documents/the-presidents-news-conference-190) that Moscow had prepared the series in secret while the talks were still going on. Now, was it because each other didn't trust themselves enough to actually _pause_ the development?

OpenAI ran into that uncertainty in September. [Sam Altman and Greg Brockman](https://openai.com/index/people-must-remain-in-control-of-the-future/) say they paused training and evaluation of their most capable models for safety work “at a real competitive cost to OpenAI.” Now, let's think for a second: I run a company that wants to make money. I publicly call for pacing the frontier, then I pause training for safety. If my rival keeps training and signs up the customers I was counting on, what are the odds I'm going to lose money being nice a second time?

Both companies want their model to be the gold standard for AI: the one developers reach for when they start a project and keep paying for once it ships. If I can persuade my rival to slow down while I keep going, I get the first shot at becoming that default. That's where the money is, and there is where the problem starts.

{% embed https://darioamodei.com/post/we-must-pace-the-frontier %}

The [second essay](https://darioamodei.com/post/we-must-pace-the-frontier-part-2) puts the decision in government hands: an agency could block training or deployment when a model crosses a capability threshold and its developer hasn't met the safety requirements. Amodei limits the proposal to developers at or near the frontier, but, again, if you ask the referee to help slow down everyone else when they are close to you, why don't just slow down _everyone_?

{% embed https://darioamodei.com/post/we-must-pace-the-frontier-part-2 %}

[Altman and Brockman](https://openai.com/index/people-must-remain-in-control-of-the-future/) argue that competition keeps power from concentrating in one lab. And they are right! However, they also propose limits on how far models can advance beyond human capabilities. That's exactly what we need!, you could think, but, who do you think it's gonna decide when an _advanced_ model is too advanced? If you're thinking of an independent and incorruptible panel of experts, then you are WRONG. [OpenAI would be the one creating the benchmark.](https://openai.com/index/perplexity-and-intelligence/) Could that be used to slow down rivals? Of course not...


## Everyone else that's not Anthropic and OpenAI

Suppose a university team and a commercial lab build models with comparable capabilities. I'd expect both to answer the same hard questions about what their models can do. But there's a difference between requiring evidence and requiring a particular way of producing it. If the only accepted route involves retaining an audit team the university can't afford, the commercial lab gets to ship. The university's cheapest option might be to abandon its own model and buy access to the one that's vetted. The rule can say nothing about who owns the model and still favor someone.

[Yanis Varoufakis's technofeudalism](https://www.yanisvaroufakis.eu/2023/09/07/technofeudalism-has-just-arrived/) illustrates it very well. Paying someone to run GPUs is a perfectly good trade. The problem is what happens when you can't take your work anywhere else. You build the application, earn your customers' trust and take the support calls. Someone else can raise the price of every request or retire the model, and you get to explain the consequences to your customers. Varoufakis calls the income owners can extract from dependence on their platforms *cloud rent*. At some point, you will _always_ have to pay them for something, cause there would be no viable options.

## How Open Source helps

![A technician moves an orange cartridge between two servers with matching sockets.](/images/ai-portable-model.webp)

Take a team routing support tickets in Spanish. They've tested a model on the difficult cases: a billing question that sounds like a cancellation, or a regional expression that gets mistaken for abuse. A new model might do better overall and still get those cases wrong. What you win is control. You know what you're using and you can use it as long as you want. You are not paying rent, you own.

Downloadable weights already give you part of that freedom. Open source goes further because the next person may want to understand or change how the model was built. [Ai2's OLMo 2](https://allenai.org/olmo2), for example, includes training code, data, recipes and intermediate checkpoints. A researcher investigating a failure can compare stages of training and share what they find without needing a job at Ai2. That's why the [Open Source Initiative's definition](https://opensource.org/ai/open-source-ai-definition) asks for the code and information about the training data as well as the parameters. Being able to run the finished product and being able to work on it are different freedoms.

The hardest argument against releasing model weights is also the strongest argument for keeping them: once I have a copy, the lab can't switch it off. That protects my support team's working software. It also means the lab can't recall a dangerous model. AI companies says that having access to powerful AI is problematic, unsafe, etc. They say that you should not use that, it's bad for your health!

But, currently, how do we know these companies have no "dangerous" models that can be used against us? :)

Worst part is that you don't have to read between lines to see what they plan and why OSS models get in between. They say it out loud. Obviously, they want to frame it as security cause AI could end humanity. So they propose expensive processes (that limit everyone but them from competing) to validate the results.

Now, suppose that one of the rules placed on the regulations is: "every model must have the ability to be recalled if deemed unsafe". An open model would fail before even being released. If that happens, we'd have written a rule about _who_ can own the software and called it a _safety standard_.
