---
idx: 5
title: "Preventing overlapping reservations with PostgreSQL exclusion constraints"
date: 2020-04-03T17:12:33.962Z
rssUpdated: 2026-12-11T21:00:03Z
related: fuzzy-search-with-postgresql
slug: "manage-scheduling-with-postgresql"
canonicalUrl: "https://kevinaleman.com/manage-scheduling-with-postgresql"
devtoUrl: "https://dev.to/kaleman15/how-to-handle-schedules-with-postgresql-ga2"
tags: ["postgresql", "databases", "scheduling", "development"]
excerpt: "Learn how GiST indexes, exclusion operators, and ts-ranges combine in PostgreSQL to enforce collision-free scheduling constraints at the database level."
draft: false
featured: true
featuredImage: "../../assets/images/postgres.jpeg"
---

How many times you tried to build a scheduling system and found too complex to arrange the dates in a way there are no collisions? Nobody? Only me?
Well, in this article you'll learn an easy way to handle scheduling by using some of the hidden features of PostgreSQL!

In case you don't know, PostgreSQL is a fully-featured and open source DB Engine written mostly in C. PostgreSQL contains a ton of features that can make our lives easier, I'll try to cover some of them in other articles. 

In this article, we'll talk about 3 of those powerful features: GiST indexes, Exclusion operators & ts-ranges.

Let's talk about them a little to have context:

### GiST indexes
The rule has two parts. The room IDs have to match, and the times have to overlap. PostgreSQL already supports GiST indexes on ranges. The [btree_gist extension](https://www.postgresql.org/docs/current/btree-gist.html) lets the same index compare integer room IDs for equality.

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;
```

### TS-Ranges
A `ts-range` or Timestamp Range is a kind of Range datatype in Postgres. This datatype will create a "range" (surprise!) between the 2 dates passed.

```sql
SELECT tsrange('2020-01-01', '2020-01-02');

                    tsrange                    
-----------------------------------------------
 ["2020-01-01 00:00:00","2020-01-02 00:00:00")
(1 row)
```

The default `[)` includes the start and excludes the end. A reservation can start the instant the previous one ends. Use `tsrange` for timestamps without a time zone and [`tstzrange`](https://www.postgresql.org/docs/current/rangetypes.html) for timestamps with a time zone.

### Exclusion operators
> [!NOTE] Updated December 11, 2026
>
> I tested this constraint on PostgreSQL 19.0 in PGlite. Two consecutive half-open bookings for one room succeeded. An overlapping booking for that room failed.

```sql
CREATE TABLE reservations (
  room_id int NOT NULL,
  from_to tsrange NOT NULL CHECK (NOT isempty(from_to)),
  EXCLUDE USING GiST (room_id WITH =, from_to WITH &&)
);
```

The exclusion constraint rejects a pair of rows when both comparisons are true. We also require a room and a nonempty time range. Otherwise we could insert a booking that never conflicts with anything.

- Let's book some rooms!

```sql
INSERT INTO reservations VALUES (1, '["2020-01-01", "2020-01-10"]');
INSERT INTO reservations VALUES (2, '["2020-01-01", "2020-01-15"]');
INSERT INTO reservations VALUES (3, '["2020-01-06", "2020-01-12"]');
```

- Test our exclusion rule by inserting a reservation on a scheduled period.
Visually, this is what we're trying to do when inserting the new schedule:
![Current schedule](/images/articles/postgresql-manage-schedules-1.png)
As you can see, the period in red `overlaps` with the current booked period, so it should fail. Let's try it!

```sql
INSERT INTO reservations VALUES (1, '["2020-01-06", "2020-01-15"]');
```

And what happens when we try to insert that scheduling?

```
ERROR:  conflicting key value violates exclusion constraint "reservations_room_id_from_to_excl"
DETAIL:  Key (room_id, from_to)=(1, ["2020-01-06 00:00:00","2020-01-15 00:00:00"]) conflicts with existing key (room_id, from_to)=(1, ["2020-01-01 00:00:00","2020-01-10 00:00:00"]).
```

That means our implementation is correct! #:tada:
Since we're using timestamps, you can be even more specific by specifying minutes, seconds and so on and Postgres will also take care of them!

I hope you learned something new! And, if you already knew about those features but didn't know you could use them for this, there you have it!

Hope you liked the post, bye! 

One detail matters if you allow back-to-back meetings. The examples above include both endpoints. Use an exclusive upper bound to let one booking start exactly when another ends. The [PostgreSQL guide](/postgresql/) walks through that case.
