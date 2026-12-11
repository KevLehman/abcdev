---
idx: 7
title: "Fuzzy search with PostgreSQL and pg_trgm"
date: 2020-05-10T17:12:33.962Z
rssUpdated: 2026-12-11T21:00:02Z
related: getting-query-performance-stats-with-pg
slug: "fuzzy-search-with-postgresql"
canonicalUrl: "https://kevinaleman.com/fuzzy-search-with-postgresql"
devtoUrl: "https://dev.to/kaleman15/fuzzy-searching-with-postgresql-97o"
tags: ["postgresql", "databases", "search", "fuzzy", "sql"]
excerpt: "How does PostgreSQL find a place name you spelled wrong? Use pg_trgm to compare trigrams and rank the closest matches in SQL."
draft: false
featured: true
featuredImage: "../../assets/images/postgres.jpeg"
---

## What's fuzzy search?
A fuzzy search is a type of search where the items are returned even when they are not an exact match. A fuzzy search is performed by a `fuzzy` algorithm that evaluates the likeliness between the search query and the values, even when the search query is misspelled or the order of the words changed.

For example, let's assume that we're using Google to find information about `washin machines`. As you can see, the word `washing` is misspelled. But even when Google knows that it'll return results that are somewhat similar to what you typed. Sometimes it even tries to correct you!

Well, that's a `fuzzy search`. Returning elements that are just `similar` one to another. 

## How's searching occasionally implemented?
Let's take a typical requirement: allow a user to search other users by its name. To accomplish that, you may end up building a query like this one:

```sql
SELECT * FROM users WHERE full_name ilike '%query_param%';
```
Assuming you have a user named `Jonh Doe` in your database, looking for `Jonh`, `JonH`, `jOnh`, `jonh doe`, `Jonh Doe` and so on will return the value you're looking for. But, what if the user types `Doe Jonh`? 

![Nuclear explosion](https://media.giphy.com/media/OMPqWQVhND9Vm/giphy.gif)

Well, for sure your app won't crash with that input. But I'm pretty sure it won't return anything! Why? Because the order of the words is different than what's stored on the database, and `ilike` won't do that rearrange of the words to match. One way to overcome this is to query also for the words in a different order, but that's not elegant.

Apart from that, what happens if now the user (yes, always the user, ugh) types `john doe`? There are some ways to handle this with `ilikes` but, why doing that amount of work when you can let PostgreSQL do that for you?

Let's introduce `pg_trgm`. A PostgreSQL extension based on something called a `trigram` that will be very useful for this! But, first of all, what's a `trigram`?

## PostgreSQL trigrams. What are they?
The basic definition of trigram is: _"A group of 3 consecutive written units, such as words, letters, etc"_. The `pg_trgm` extension allows us to divide a word in such.

## How does a trigram look like?
To see how a trigram look like, let's enable the PostgreSQL extension first!

```sql
CREATE EXTENSION pg_trgm;
```

After that, run:

```sql
postgres=# select show_trgm('abcdefghijk');
                        show_trgm                        
---------------------------------------------------------
 {"  a"," ab",abc,bcd,cde,def,efg,fgh,ghi,hij,ijk,"jk "}
(1 row)

```

As you see, it'll divide the word into groups of 3 characters. Why there are spaces in the first and last trigrams? Well, that's because PostgreSQL assumes that every word to be converted into a trigram has 2 spaces before and one space after. Why? This allows PostgreSQL to create trigrams for words with less than 3 characters (`we`, for example). Also, this makes the similarity to take into account the first and last characters, which otherwise would have less weight when the trigrams are generated.

## How to use them to find similar words?
How similar are `friends` and `friendship`? That depends on whether you care about the whole word or the part that matches.

```sql
SELECT similarity('friends', 'friendship') AS whole,
       word_similarity('friends', 'friendship') AS part;
```

```plaintext
  whole    | part
-----------+-------
 0.5833333 | 0.875
```

The two words share seven trigrams out of twelve distinct trigrams in the combined set. That's the first score. For the second, PostgreSQL looks for the best continuous stretch of trigrams in the second string. The extra letters at the end of *friendship* don't hurt that score as much. The order of the arguments matters.

> [!NOTE] Updated December 11, 2026
>
> I originally used `show_limit()` to explain `<%`. That function gives you the threshold for `%`. The two [pg_trgm operators](https://www.postgresql.org/docs/current/pgtrgm.html) have separate settings.

```sql
SHOW pg_trgm.similarity_threshold;
SHOW pg_trgm.word_similarity_threshold;

SELECT 'friends' % 'friendship' AS whole_match,
       'friends' <% 'friendship' AS part_match;
```

On PostgreSQL 19.0 in PGlite, the defaults were 0.3 and 0.6 respectively. Both comparisons returned true. Raise only the second threshold to 0.9 and the second comparison fails. You can try it inside a transaction without changing the setting for the rest of your session.

```sql
BEGIN;
SET LOCAL pg_trgm.word_similarity_threshold = 0.9;
SELECT 'friends' <% 'friendship';
ROLLBACK;
```

Using trigrams, we can also query for the "distance" between 2 words, which is calculated by taking the `similarity` of the words from `1`.

```
distance = 1 - similarity(word_1, word_2);
```

With the `<->` operator. The lower the number the more similar (or less distance) they have.

```sql
postgres=# select 'friends' <-> 'friendship';
 ?column? 
----------
 0.416667
(1 row)
```

We can use this operator to build something like Google's `did you mean` functionality, which is probably done with n-grams.

### Building a `Did you mean` engine

First, let's create a table and populate it with data. For this example, I'll be using the departments of my country, El Salvador.

```sql
postgres=# create table t_departments(name text);
CREATE TABLE
```

And now, some data:

```sql
postgres=# insert into t_departments(name) 
values ('San Salvador'), ('Chalatenango'), ('Ahuachapan'), ('Cabanas'), ('Sonsonate'), ('La Libertad'), ('Santa Ana'), ('La Union'), ('Cuscatlan'), ('San Vicente'), ('La Paz'), ('Usulutan'), ('Morazan'), ('San Miguel');
INSERT 0 14
```
```sql
postgres=# select * from t_departments;
     name     
--------------
 San Salvador
 Chalatenango
 Ahuachapan
 Cabanas
 Sonsonate
 La Libertad
 Santa Ana
 La Union
 Cuscatlan
 San Vicente
 La Paz
 Usulutan
 Morazan
 San Miguel
(14 rows)
```

Now, what happens if the user is looking for `San Salvador` but it misspells it and write `sn salvador`? Our system should recommend the user to write it properly! How? Let's see:

```sql
postgres=# select * from t_departments order by 'sn salvador' <-> name limit 3;
     name     
--------------
 San Salvador
 Santa Ana
 San Miguel
(3 rows)

```

And #:tada:. By returning the first result, we can tell the user that we know what he was trying to write, and still, return results related to its search, as Google does!

### Solving our initial problem

Well, our initial problem was the user, right? Jk, our initial problem was to handle misspellings when users type a name, but they still want a result. 
It's now trivial to do this with our new knowledge, by querying either the `word similarity` or the `distance` between the words.

```sql
postgres=# select * from ( select unnest(array['jonh doe', 'jane doe', 'mark twain', 'some user', 'a person', 'tommy shelby']) as names) as a order by 'doe jonh' <-> a.names limit 3;
   names    
------------
 jonh doe
 jane doe
 mark twain
(3 rows)
```
_Ignore Mark Twain..._

You can also try the [misspelled city example from my fuzzy search talk](/es/talks/fuzzy-search-adc/) (in Spanish).

I hope you liked the article, and if you are curious and want to delve more, you can read the [whole documentation](https://www.postgresql.org/docs/current/pgtrgm.html) for trigrams and all the operators you can. In my next blog post, I'll share how to index this kind of data so the queries are faster!
