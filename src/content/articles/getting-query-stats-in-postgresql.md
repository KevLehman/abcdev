---
idx: 6
title: "Finding slow PostgreSQL queries with pg_stat_statements"
date: 2020-04-28T17:12:33.962Z
rssUpdated: 2026-12-11T21:00:01Z
related: manage-scheduling-with-postgresql
slug: "getting-query-performance-stats-with-pg"
canonicalUrl: "https://kevinaleman.com/getting-query-performance-stats-with-pg"
devtoUrl: "https://dev.to/kaleman15/getting-query-performance-stats-with-postgresql-48po"
tags: ["performance", "query", "sql", "postgresql"]
excerpt: "Use pg_stat_statements to find slow PostgreSQL queries, then check table and index statistics to see how often the database uses an index."
draft: false
featured: true
featuredImage: "../../assets/images/postgres-monitoring.jpg"
---
In this article, you will see how to use some hidden features of PostgreSQL to get useful insight into your running queries in PostgreSQL.

## The problem
Have you tried to spot performance problems in your application? Maybe some of them live in the code (a map over thousands of elements maybe...) or maybe the performance issue is caused by another factor: badly defined SQL queries.

As a developer, you will have to deal with SQL someday, maybe sooner than later. And probably you will have to work with queries that other people made, or even with queries that the _you_ from the past created. 

The problem is that, without the right tool and the right information, is very difficult to identify a slow query. Why?

### Some queries are slower with more data

For example, imagine a simple query that joins multiple tables. In your local, with probably 10 users the query won't perform bad (and if it is, it is easier to spot it!). 

### Some queries needs an index

Indexing is probably the root cause of performance issues. The lack of them, as well as the presence of them, can cause problems. With a small set of data, you won't be able to see if a query needs an index or not. Even worse (or better, it depends) PostgreSQL can leave the index out of the query if the dataset is small enough to do a sequential scan (this is, row by row).

Without having the issue happening in a production environment, is very difficult to spot issues like this one, and there's a big possibility of the end-user spotting them before you.

This approach (waiting for the user to tell you the app is slow) is very reactive. You have to wait until the problem happens before working on a fix for the issue. But, what about being able to have this information _before_ the issue happens?

For that scenario is the reason why some PostgreSQL views exist. Those maintenance views are a gold mine for developers that want to track the performance of their queries. Let's talk more about them!

## The solution: PostgreSQL maintenance views

PostgreSQL has a lot of views for this purpose. Some of them give us stats about Disk I/O and network statistics. Others allow us to see replication stats and things like that. Here, we'll talk about 3 views that can help you nail down query issues: `pg_stat_user_tables`, `pg_stat_user_indexes` and `pg_stat_statements`.

### `pg_stat_user_tables`

This view shows you statistics about each table per schema (there's one row per table) and gives you information like the number of `sequential scans` that PG has performed in the table, how much `select/insert` operations are done in it and so on

![pg_stat_user_tables example](/images/articles/getting-query-stats-in-postgresql-1.png)

As you can see here, for the first row, it has performed 1 `sequential scan` and that scan returned 939 rows. There were 2 index scans and they returned 2 rows. Numbers are low because I'm using a local database, but these numbers should be larger in a production database.

From this view, apart from all the useful information, we can answer something really interesting: _which of my tables need an index?_ You can easily answer this question by querying the `seq_scan` and `seq_tup_read` columns!

```sql
select 
  schemaname,
  relname,
  seq_scan,
  seq_tup_read,
  seq_tup_read / seq_scan as avg,
  idx_scan
from pg_stat_user_tables
where seq_scan > 0
order by seq_tup_read desc limit 25;
```

Running that query will return us the following

![pg_stat_user_tables query result](/images/articles/getting-query-stats-in-postgresql-2.png)

As you can see, it is suggesting me to add an index to those tables since they were used recently in sequential scans. With more data and more runtime, this query will give you a good insight on how your tables are behaving.

### `pg_stat_user_indexes`

Even when adding indexes solves many problems, they are not the holy grail, and they come with a cost: space. Indexes are good, yes, we all concord in that. But something worse than not having an index is to have a useless one. Why? Well, first of all, it will take space from your DB server. Indexes on big tables can be very expensive, and get very very big. The second reason is that the index should be recalculated each time you write to the table. And of course, recalculating a useless index is like paying for food you won't eat!

Before dropping an index with few scans, check what it enforces. The GiST index in my [PostgreSQL scheduling example](/manage-scheduling-with-postgresql/) backs the constraint that keeps two people from booking the same room at the same time.

But, what happens if you work on a codebase & DB schema that you didn't design? Is this the world's end? Absolutely! PostgreSQL views to the rescue again! The `pg_stat_user_indexes` table is capable of showing you the _frequency of use_ of your indexes, alongside with the space they are taking. 

![pg_stat_user_indexes view](/images/articles/getting-query-stats-in-postgresql-3.png)

As you can see from the image above, some of my primary keys weren't used yet. But, this doesn't give us too much detail yet. Because we don't know what's the space in disk our index is using! We can get that information by using the `pg_relation_size` function with the `indexrelid` from our results. 

```sql
select schemaname, relname, indexrelname, idx_scan, 
pg_size_pretty(pg_relation_size(indexrelid)) as idx_size,
pg_size_pretty(sum(pg_relation_size(indexrelid))
over (order by idx_scan, indexrelid)) as total
from pg_stat_user_indexes
order by 6;
```

![pg_stat_user_indexes query result](/images/articles/getting-query-stats-in-postgresql-4.png)

The result of this query shows you indexes that hadn't been used in a while alongside with its space consumption. This can give you an idea of which indexes to take care of.

> As a note, the result of this query doesn't mean that you should drop all of those indexes that hadn't been used. You should always investigate why the index isn't being used before deleting it!

### `pg_stat_statements`

> [!NOTE] Updated December 11, 2026
>
> The screenshots came from PostgreSQL 10. I checked the queries below with PostgreSQL 19.0 in PGlite. The [current view](https://www.postgresql.org/docs/current/pgstatstatements.html) reports planning and execution times separately.

#### Load the extension

On a self-managed server, check what PostgreSQL already loads at startup.

```sql
SHOW shared_preload_libraries;
```

If the list doesn't include `pg_stat_statements`, add it to the existing list in your PostgreSQL configuration and restart the server. Keep any libraries already there. On a managed database, check the provider's settings first.

#### Create extension

After enabling the library, you should enable it as an extension. You can do this by running the following query

```sql
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;
```

If that query doesn't give you an error, you are good go! Let's confirm this by running:

```sql
select * from pg_stat_statements;
```

![pg_stat_statements view](/images/articles/getting-query-stats-in-postgresql-5.png)

A query that takes 5 ms and runs a million times costs 5,000 seconds. A query that takes a full second and runs ten times costs ten seconds. Which one would you work on first?

For total time spent executing queries, I sort by `total_exec_time`. To investigate a slow individual request, I'd look at the mean and the variation between calls too.

```sql
SELECT round((100 * total_exec_time /
              NULLIF(sum(total_exec_time) OVER (), 0))::numeric, 2) AS percent,
       round(total_exec_time::numeric, 2) AS total_ms,
       calls,
       round(mean_exec_time::numeric, 2) AS mean_ms,
       stddev_exec_time AS stddev_ms,
       substring(query, 1, 40) AS query
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;
```

![pg_stat_statements query result](/images/articles/getting-query-stats-in-postgresql-6.png)

With that query, you now have a list of the 10 most expensive queries, how much time they used, how many times they have been called and the deviation from the mean-time those queries have. 

Using this, you can track what queries are the ones that take more time and try to fix them (or understand at least why they perform like that).

## Conclusion

Using PostgreSQL to monitor PostgreSQL is very useful and can point you in the right place to understand the performance of your application and the pain points it has. 

I hope you liked the article and learned something from it! 
