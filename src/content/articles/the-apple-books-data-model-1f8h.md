---
idx: 16
title: "Inside the Apple Books SQLite database on macOS"
date: "2026-06-22T19:54:21Z"
rssUpdated: 2026-12-11T20:43:08Z
related: i-used-ai-to-cheat-my-way-to-a-156-day-reading-streak
slug: "the-apple-books-data-model-1f8h"
tags: ["macos", "sqlite", "programming", "database"]
excerpt: "Find your Apple Books highlights, shelves and finished books in SQLite. Download a sample schema and run the queries without touching your library."
draft: false
featured: false
canonicalUrl: "https://kevinaleman.com/the-apple-books-data-model-1f8h"
devtoUrl: "https://dev.to/kaleman15/the-apple-books-data-model-1f8h"
coverImage: "https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Farticles%2Fzdsd2dackdju15su4pik.png"
---

Two books can have the same title. If you group your Apple Books highlights by title, SQLite will happily add both counts together. The column you want is `ZASSETID`. It's also the key that connects a book to its shelves.

I ran into these relationships building ReadStats, a Mac menu bar app that shows me what I've read. Here's how to get from the files on disk to the numbers in the app.

## Try the queries on a sample library

Download the [sample schema and data](/apple-books/schema.sql) and the [read-only queries](/apple-books/queries.sql). Save both files in the same folder, open a terminal there and run this command.

```bash
sqlite3 -bail -header -column :memory: '.read schema.sql' '.read queries.sql'
```

The sample has two books called *Go*. Ada's book is finished. Ben's is on the *Want to Read* shelf. Each has one highlight. There's also a deleted highlight and a series entry to trip up a careless count.

The downloads were tested with SQLite 3.54.0 on macOS 27.3 using synthetic data. The schema is a subset of the columns used here. Check the table names and columns against your copy of Books before relying on the results.

## Storage layout

Sandboxed macOS apps keep their data under `~/Library/Containers`. Apple Books uses several SQLite files. Here are the paths from the library I examined.

```plaintext
~/Library/Containers/com.apple.iBooksX/Data/Documents/
├── BKLibrary/
│   └── BKLibrary-1-091020131601.sqlite           # the library: one row per book
├── AEAnnotation/
│   └── AEAnnotation_v10312011_1727_local.sqlite  # highlights and notes
└── BCRecentlyOpenedBooksDB/
    └── BCRecentlyOpenedBooksDB.sqlite            # recently-opened events
```

The numeric suffixes in the filenames are not stable across installs, so match on the prefix (`BKLibrary-1-*.sqlite`) rather than hardcoding the full name.

## Core Data conventions

Every table and column is uppercase and prefixed with `Z`: `ZBKLIBRARYASSET`, `ZTITLE`, `ZANNOTATIONASSETID`. That prefix is the signature of **Core Data**, Apple's persistence framework, which generates the SQLite schema underneath. Recognizing it tells you what to expect:

- `Z_PK` — integer primary key on every entity table.
- `Z_ENT` — which entity (table) a row belongs to.
- `Z_OPT` — Core Data's optimistic-locking version counter.
- Application columns carry the `Z` prefix too (`ZTITLE`, `ZRATING`, ...).

Two quirks follow from this that affect almost every query:

**Booleans are nullable.** Flags like `ZISFINISHED` are `1` or `NULL`, not `1` or `0`. `WHERE ZISFINISHED = 0` matches nothing. Use `ZISFINISHED IS NOT 1` to include unfinished books. A comparison like `!= 1` skips nulls.

**Timestamps use a 2001 epoch.** Core Data counts seconds from `2001-01-01`, not the Unix `1970-01-01`. The two differ by exactly `978307200` seconds. To read any date column as a real date:

```sql
SELECT date(ZDATEFINISHED + 978307200, 'unixepoch') FROM ZBKLIBRARYASSET;
-- 2026-05-16
```

Every date column in every one of these databases uses the same offset.

## Reading the files safely

In [write-ahead logging mode](https://www.sqlite.org/wal.html), recent changes can still be in the `-wal` file. Copying just the main file can leave them behind. Copying several files while Books is writing to them can also give you an inconsistent set.

Quit Books and use SQLite's [backup command](https://www.sqlite.org/backup.html) to take a snapshot of each database. Start in an empty folder. Replace the two paths with the exact filenames you found above.

```bash
sqlite3 -readonly "/path/to/BKLibrary-1-….sqlite" ".backup library.sqlite"
sqlite3 -readonly "/path/to/AEAnnotation_….sqlite" ".backup annotations.sqlite"
```

Each backup captures one database at a time. Keep the copies private. They can include your notes and highlighted passages.

## The central entity: ZBKLIBRARYASSET

`ZBKLIBRARYASSET` is the hub of the model: one row per item in your library, and the table nearly everything else links back to. It has over a hundred columns; these are the ones that carry meaning:

| Column | Meaning |
|---|---|
| `ZASSETID` | stable identifier for the book — the join key for the entire model |
| `ZTITLE`, `ZAUTHOR`, `ZGENRE`, `ZLANGUAGE` | descriptive metadata |
| `ZPAGECOUNT`, `ZREADINGPROGRESS` | length, and progress as a 0–1 float |
| `ZISFINISHED`, `ZDATEFINISHED` | completion flag (1/NULL) and date |
| `ZRATING` | user star rating; `0` means unrated |
| `ZPURCHASEDATE`, `ZLASTENGAGEDDATE` | acquisition and last-interaction timestamps |
| `ZCONTENTTYPE` | format/role of the row (see the series section) |
| `ZSERIESID`, `ZSERIESNEXTFLAG` | series membership and "next up" marker |
| `ZDURATION` | runtime in seconds for audiobooks (`0` otherwise) |

A baseline query, books finished:

```sql
SELECT count(*) FROM ZBKLIBRARYASSET WHERE ZISFINISHED = 1;
```

`ZASSETID` is the thread that runs through the whole model. Hold onto it.

## The relationships

Three relationships connect to `ZBKLIBRARYASSET`, and each uses a different structural pattern: a cross-database join, a junction table, and a self-join.

### 1. Highlights — a cross-database relationship

Highlights and notes are not stored with the books. They live in a separate database, `AEAnnotation`, in the table `ZAEANNOTATION`. Each row is one annotation:

| Column | Meaning |
|---|---|
| `ZANNOTATIONASSETID` | foreign key to the book |
| `ZANNOTATIONSELECTEDTEXT` | the highlighted text |
| `ZANNOTATIONNOTE` | attached note, if any |
| `ZANNOTATIONSTYLE` | highlight color, `0`–`5` |
| `ZANNOTATIONDELETED` | soft-delete flag — filter `= 0` |

The link is `ZANNOTATIONASSETID`, and the non-obvious detail is which library column it targets. It is **not** `ZEPUBID`; it matches `ZASSETID`.

```plaintext
ZBKLIBRARYASSET.ZASSETID  ──1:N──  ZAEANNOTATION.ZANNOTATIONASSETID
```

Because the two tables live in different files, the join requires attaching one database to the other first. SQLite's `ATTACH` makes them queryable as one:

```sql
ATTACH DATABASE 'file:annotations.sqlite?mode=ro' AS ann;

SELECT b.ZTITLE, count(*) AS highlights
FROM ann.ZAEANNOTATION a
JOIN ZBKLIBRARYASSET b ON b.ZASSETID = a.ZANNOTATIONASSETID
WHERE a.ZANNOTATIONDELETED = 0
  AND a.ZANNOTATIONSELECTEDTEXT IS NOT NULL
GROUP BY b.ZASSETID, b.ZTITLE
ORDER BY highlights DESC;
```

```plaintext
Become an Effective Software Engineering Manager | 404
La Atalaya, marzo de 2026                        |  53
The Midnight Library: A Novel                    |  25
```

### 2. Shelves — a many-to-many via junction table

Collections (*Want to Read*, *Finished*, and custom shelves) are a many-to-many relationship: a book can belong to several collections, and a collection holds many books. Core Data models this with a junction table in the middle.

```plaintext
ZBKCOLLECTION           ZBKCOLLECTIONMEMBER          ZBKLIBRARYASSET
  Z_PK   ◄──────────────  ZCOLLECTION                     ZASSETID
  ZTITLE                   ZASSETID  ─────────────────────────►
                           ZSORTKEY
```

`ZBKCOLLECTIONMEMBER` holds one row per membership, pointing both ways: `ZCOLLECTION` references the collection's `Z_PK`, and `ZASSETID` references the book. Listing the contents of a named shelf means traversing the junction:

```sql
SELECT b.ZTITLE
FROM ZBKCOLLECTIONMEMBER m
JOIN ZBKCOLLECTION c   ON c.Z_PK = m.ZCOLLECTION
JOIN ZBKLIBRARYASSET b ON b.ZASSETID = m.ZASSETID
WHERE c.ZTITLE = 'Want to Read'
ORDER BY m.ZSORTKEY;
```

### 3. Series — a self-join with a container row

Series have no dedicated table. Instead, two things encode them inside `ZBKLIBRARYASSET` itself:

1. Every book in a series carries a shared `ZSERIESID`.
2. The series itself is a **placeholder row in the same table**, identified by `ZCONTENTTYPE = 5`. It stores the series' name and metadata but is not a readable book.

Reporting on a series therefore means joining `ZBKLIBRARYASSET` to itself: the real members on one side, the container row on the other, matched on `ZSERIESID`.

```sql
SELECT
  (SELECT c.ZTITLE FROM ZBKLIBRARYASSET c
     WHERE c.ZSERIESID = m.ZSERIESID AND c.ZCONTENTTYPE = 5 LIMIT 1) AS series,
  count(*)                                           AS total,
  sum(CASE WHEN m.ZISFINISHED = 1 THEN 1 ELSE 0 END) AS read
FROM ZBKLIBRARYASSET m
WHERE m.ZSERIESID IS NOT NULL AND m.ZCONTENTTYPE != 5
GROUP BY m.ZSERIESID;
```

The `ZCONTENTTYPE != 5` predicate matters beyond this query. The container row counts as a row in the table, so any aggregate over books, totals, format breakdowns, library size, must exclude type `5` or it will overcount by one per series.

## The model at a glance

![Apple Books schema. Highlights and shelf memberships join to books by asset ID. Series rows join by series ID.](/apple-books/schema.svg)

[Open the schema diagram (SVG)](/apple-books/schema.svg) or [download the sample tables (SQL)](/apple-books/schema.sql).

## A documented limitation: reading sessions

The third database, `BCRecentlyOpenedBooksDB`, contains `ZBCASSETREADINGSESSION`, with `ZTIMEOPENED` and `ZTIMECLOSED` columns that look like they record reading duration. They do not.

```plaintext
opened                | closed               | duration
2026-06-10 17:49:29   | 2026-06-10 17:49:33  | 4 seconds
2026-05-05 14:53:33   | 2026-05-05 14:53:56  | 22 seconds
```

Each session spans a few seconds (an open event, not a reading span), `ZTIMEUPDATED` is empty, and only the most recent handful of rows are retained. Actual time-spent-reading is not persisted and cannot be reconstructed from this data. The open *timestamps* are valid, so they can support an opened-on-this-day signal, but not minutes-read.

## Querying your own library

Save [queries.sql](/apple-books/queries.sql) next to the two backups. The sample schema stays out of this step. Open both copies [read-only](https://www.sqlite.org/uri.html) and run the same reports.

```bash
sqlite3 -bail -readonly -header -column library.sqlite \
  "ATTACH DATABASE 'file:annotations.sqlite?mode=ro' AS ann;" \
  '.read queries.sql'
```

The first report groups completions by year in UTC. The second includes the author and asset ID so you can tell the two copies of *Go* apart. The third uses the shelf name exactly as stored. If your library uses another name, change `'Want to Read'` in the last query.

## Appendix: a reference implementation

To exercise the model end to end, I built **ReadStats**, a small macOS menu-bar app that reads these databases (read-only, via the copy-with-sidecars approach above) and renders the stats they imply: finished-per-year, currently-reading progress, the want-to-read backlog, stalled books, highlight counts and colors, series progress, and a searchable browser over every highlight.


![ReadStats main view](https://dev-to-uploads.s3.us-east-2.amazonaws.com/uploads/articles/497os8zlmrct2i3e5yg7.png)


![ReadStats library view](https://dev-to-uploads.s3.us-east-2.amazonaws.com/uploads/articles/gl2hcen42ibr6p684xh4.png)


Each view in it is, underneath, one of the queries from this document. The library catalog is `ZBKLIBRARYASSET`; the "most highlighted" list is the cross-database join; the backlog is the junction-table traversal; the series card is the self-join. The data model did the hard part. The app is mostly presentation on top of these relationships.

If it's useful as a worked example of mapping a Core Data SQLite schema into a typed domain model, that's the part worth borrowing.

The official disclaimer is that the whole discovery was assisted by Claude. Pretty fun stuff checking the databases and how they connect to each other and being able to re-present the information in a nice way.

