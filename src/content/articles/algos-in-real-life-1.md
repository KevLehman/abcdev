---
idx: 9
title: "Algos in real life: Binary Search"
date: 2020-09-03T17:12:33.962Z
rssUpdated: 2026-12-11T21:00:05Z
slug: "algorithms-in-real-life-binary-search"
canonicalUrl: "https://kevinaleman.com/algorithms-in-real-life-binary-search"
devtoUrl: "https://dev.to/kaleman15/algos-in-real-life-binary-search-18jf"
tags: ["git", "algorithms", "beginners", "development", "advice"]
excerpt: "You probably know about algorithms. You probably don't. So here's a basic definition: an algorithm is a chain of steps for moving from A to B."
draft: false
featured: true
tweet: "You know about algos, but, do you know how to use them in real life?"
featuredImage: "../../assets/images/algos.jpg"
---
You probably know about algorithms. You probably don't. So here's a basic definition: an algorithm is a chain of steps for moving from A to B.

If you want to make a sandwich, you probably have an algorithm for that. Mine is:

- Get the ingredients
- Separate bread and put it on a plate
- Put some dressing on both halves
- Put lettuce, tomatoes, pickles (if any) on one half
- Put ham, cheese, ham again on one half
- Add extra things (this is, probably whatever I can find that fits my sandwich)
- Put the empty half over the other ingredients
- Eat

Whatever your process is, the point is you use an algorithm for that.

Algos are really useful, in programming and real life. Here, I'll show you an example of how I used one of those algos to make my life (and work) easier.

### The task
Suppose that you were assigned to solve an issue at work. Depending on the kind of issue this may be easy peasy lemon squeezy or you can end stressed depressed lemon zest. 
The issue in this example is a simple one: a function was working at some time in the past, but now it's not. Easy.

You fix the function, upload your changes, and create a merge request. Everything fine at this point.

Then, someone from above asks the hard question: "Hey, this worked in the past, could you tell me _when_ it stopped working?". If like mine, your project has a ton of commits, then you'll have fun, more if your commit history looks like this:

![xkcd commit history](https://imgs.xkcd.com/comics/git_commit_2x.png)

### The solution
You have 3 options here:
- Cry in a corner
- Traverse _all_ your commits until you find one where it was working
- Do something good with the knowledge you have

Ok, after doing the first we can start thinking on a real solution. And here's where algorithms come handy. Let's remember one of them!

#### The binary search algo, or the principle of divide and conquer.

You may remember that algorithm from a class, a course, some reading, or any other place. In case you haven't, I'll leave a brief explanation here: 

The main idea of this algorithm is to, given a sorted list and a value to find as inputs, traverse the list to find the value you're looking for.

The main point of difference between this and other search algos is _how_ the list is traversed. 

In traditional searching, you go from the start until the end (in the worst case) to find what you're looking for. If you reach the end and you haven't found the value, then it's not there. Something like this:

![Linearsearch](https://www.tutorialspoint.com/data_structures_algorithms/images/linear_search.gif)

In a binary search, however, you "divide" the list in halves, then compare the middle value with what you're looking for. If the value is greater, then you repeat the process in the left half, otherwise you use the right half. You repeat this until you cannot divide your input list anymore. Something like this:

![Binary search](https://d18l82el6cdm1i.cloudfront.net/uploads/bePceUMnSG-binary_search_gif.gif)

To use a binary search, you just have to follow some rules:
- Your list must be sorted
- Your list must be sorted
- Your list _must_ be sorted

Ok. You got this, the list must be sorted. Let's continue with the solution!

### The solution (part 2)
For this to work, I need a commit where the feature worked and a descendant where it broke. I'm assuming that once the bug appeared, it stayed broken through the end of that range. Sorting by timestamp alone won't tell me that, especially with merges.

I selected some old commit (like 20 days before) as my start point and my current commit as the last item. 
I, then, selected the middle one (this was made visually) and `checkout`ed to that commit.

Was functionality working? Yes? Select a more recent one! Else, use an older one.

You know how the story ends. I was able to verify the whole commit history in like 20 minutes, when it may have taken 2 hours due to the number of commits in the pool.

## Let Git pick the next commit

If I were doing this today, I'd use [git bisect](https://git-scm.com/docs/git-bisect). Start with a clean working tree at the broken revision. In this example, I already know the feature worked five commits back on a linear branch.

```sh
git bisect start HEAD HEAD~5
```

Git checks out a candidate. Run the same test each time. Use `git bisect good` if it passes and `git bisect bad` if the bug appears. If a commit won't build for an unrelated reason, use `git bisect skip`. Skipping a commit next to the regression can leave more than one suspect.

Once Git identifies the first bad commit, inspect the change and run `git bisect reset` to return to your starting point.

> [!NOTE] Updated December 11, 2026
>
> Tested with Git 2.54.0 on a six-commit history with a known regression.
