---
idx: 11
title: "Compressing a file with Node.js streams"
date: 2020-10-02T17:12:33.962Z
rssUpdated: 2026-12-11T21:00:04Z
slug: "the-beauty-of-node-streams"
canonicalUrl: "https://kevinaleman.com/the-beauty-of-node-streams"
devtoUrl: "https://dev.to/kaleman15/the-beauty-of-streams-in-node-28d"
tags: ["nodejs", "javascript", "streams", "beginner"]
excerpt: "Compress a file in Node.js without loading it all into memory. Follow the chunks from a read stream through gzip and back to disk."
draft: false
featured: false
tweet: "An often ignored feature of Node. Why are streams beautiful?"
featuredImage: "../../assets/images/stream.jpg"
---

Probably you have heard of them, probably you don't. But they have been around for a while. We're talking about `streams`, an interesting and often ignored functionality of Node.JS.

## What are streams?
![a river, or stream?](https://extension.unh.edu/sites/default/files/styles/2x_blog_main/public/2MountainStream_MCarp.jpg?itok=DW1-tkGH&timestamp=1516995141)

To make things easier, we will define a stream as a `sequence of data that flows freely`. Think of streams like rivers. Rivers flow from one point to another in a constant way. The receiver doesn't know when the river will stop flowing but it's always there for receiving more water.

In Node, streams are very similar. They are a constant sequence of data. They flow from one point (emitter) to another (receiver). 

The receiver can decide if it wants to receive data or not. Also it decides what to do with the data received. It can `ignore` the data, `pipe` it to another receiver, `parse` it before receiving... 

## Why are streams useful?
This is a really good question. If you have lived without streams your whole life, you will think that you don't need them. And, depending on your use case, this could be true.

But the reality is that we need to use streams for some operations that otherwise will kill us. Let's put an example

### Dealing with files
Suppose I need a gzip copy of a log file. I can read the file, compress the buffer and write the result. Here's the whole-file version for a small input.

```js
import { readFile, writeFile } from 'node:fs/promises';
import { gzip } from 'node:zlib';
import { promisify } from 'node:util';

const file = process.argv[2];
const compressed = await promisify(gzip)(await readFile(file));
await writeFile(file + '.gz', compressed, { flag: 'wx' });
```

The first `await` has to finish before gzip gets a single byte. The input buffer alone needs enough memory for the entire file. That gets expensive when the log is several gigabytes.

### Compress the file as it arrives

Save this version as `compress.mjs` and run `node compress.mjs access.log` with an existing log file.

```js
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';

const file = process.argv[2];
if (!file) throw new Error('Usage: node compress.mjs <file>');
await pipeline(
  createReadStream(file),
  createGzip(),
  createWriteStream(file + '.gz', { flags: 'wx' }),
);
console.log('Done!');
```

The first chunk can reach gzip while the rest of the file is still on disk. If the destination falls behind, backpressure slows the flow of input. That's what keeps the pipeline from building up an entire file's worth of pending writes.

I used to listen for `finish` on the last stream. If the read failed, that handler couldn't tell me why. [The promise returned by pipeline](https://nodejs.org/docs/latest-v22.x/api/stream.html#streampipelinesource-transforms-destination-options) rejects on a stream error. An interrupted write can leave a partial file, so check it before retrying.

> [!NOTE] Updated December 11, 2026
>
> Tested with Node.js 22.22.2. I decompressed the output and compared it with the input. A second run failed as intended because `wx` refuses to replace the existing file.

There's a vast set of details & quirks & functions related to streams which will be covered in other blog posts.

Hope you liked it!
