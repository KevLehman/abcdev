-- Run with the library open and the annotations database attached as ann.
PRAGMA query_only = ON;

-- Finished books by year (UTC). Exclude series containers.
SELECT strftime('%Y', ZDATEFINISHED + 978307200, 'unixepoch') AS year,
       count(*) AS finished
FROM ZBKLIBRARYASSET
WHERE ZISFINISHED = 1 AND ZDATEFINISHED IS NOT NULL AND ZCONTENTTYPE IS NOT 5
GROUP BY year ORDER BY year DESC;

-- Count each book separately, even when the titles match.
SELECT b.ZTITLE, b.ZAUTHOR, b.ZASSETID, count(*) AS highlights
FROM ann.ZAEANNOTATION a
JOIN ZBKLIBRARYASSET b ON b.ZASSETID = a.ZANNOTATIONASSETID
WHERE a.ZANNOTATIONDELETED = 0 AND a.ZANNOTATIONSELECTEDTEXT IS NOT NULL
GROUP BY b.ZASSETID, b.ZTITLE, b.ZAUTHOR
ORDER BY highlights DESC, b.ZASSETID;

-- Change the shelf name to match the one in your library.
SELECT b.ZTITLE, b.ZAUTHOR
FROM ZBKCOLLECTIONMEMBER m
JOIN ZBKCOLLECTION c ON c.Z_PK = m.ZCOLLECTION
JOIN ZBKLIBRARYASSET b ON b.ZASSETID = m.ZASSETID
WHERE c.ZTITLE = 'Want to Read'
ORDER BY m.ZSORTKEY;
