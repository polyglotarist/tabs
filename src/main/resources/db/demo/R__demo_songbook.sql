-- Public demo only (application-demo.properties adds this folder).
-- The songs from V4 are still under copyright, so the public site doesn't show them; these are all in the
-- public domain. Flyway runs this again whenever the file changes, so it clears its own rows first.
DELETE FROM song WHERE artist_id IN
  (SELECT id FROM artist WHERE name IN ('Neil Young', 'Simon & Garfunkel', 'Fleetwood Mac', 'Robert Burns', 'Stephen Foster'));
DELETE FROM artist WHERE name IN ('Neil Young', 'Simon & Garfunkel', 'Fleetwood Mac', 'Robert Burns', 'Stephen Foster');
DELETE FROM song WHERE title IN ('Greensleeves', 'When the Saints Go Marching In', 'Wayfaring Stranger')
  AND artist_id IN (SELECT id FROM artist WHERE name = 'Traditional');

INSERT INTO artist (name, bio) VALUES
  ('Robert Burns', 'Scottish poet (1759–1796) who wrote and collected hundreds of songs.'),
  ('Stephen Foster', 'American songwriter (1826–1864), often called the father of American music.');
INSERT INTO artist (name, bio)
  SELECT 'Traditional', 'Folk songs passed down for generations.'
  WHERE NOT EXISTS (SELECT 1 FROM artist WHERE name = 'Traditional');

INSERT INTO song (artist_id, title, original_key, capo, tempo, difficulty, body) VALUES
  ((SELECT MIN(id) FROM artist WHERE name = 'Robert Burns'), 'Auld Lang Syne', 'G', 0, 88, 'Beginner',
$$[Verse 1]
Should [G]auld acquaintance [D]be forgot
And [G]never brought to [C]mind?
Should [G]auld acquaintance [D]be forgot
And [C]auld [D]lang [G]syne?

[Chorus]
For [G]auld lang [D]syne, my dear
For [G]auld lang [C]syne
We'll [G]take a cup o' [D]kindness yet
For [C]auld [D]lang [G]syne$$),

  ((SELECT MIN(id) FROM artist WHERE name = 'Stephen Foster'), 'Oh! Susanna', 'D', 0, 112, 'Beginner',
$$[Verse 1]
I [D]come from Alabama with my banjo on my [A]knee
I'm [D]going to Louisiana, my true love [A]for to [D]see
It [D]rained all night the day I left, the weather it was [A]dry
The [D]sun so hot I froze to death, Susanna, [A]don't you [D]cry

[Chorus]
[G]Oh! Susanna, oh [D]don't you cry for [A]me
I [D]come from Alabama with my banjo [A]on my [D]knee$$),

  ((SELECT MIN(id) FROM artist WHERE name = 'Stephen Foster'), 'Hard Times Come Again No More', 'G', 0, 72, 'Intermediate',
$$[Verse 1]
Let us [G]pause in life's pleasures and [C]count its many [G]tears
While we [G]all sup [D]sorrow with the [G]poor
There's a [G]song that will linger for[C]ever in our [G]ears
Oh, [G]hard times, [D]come again no [G]more

[Chorus]
'Tis the [G]song, the sigh of the [C]weary
[G]Hard times, hard times, [A7]come again no [D]more
Many [G]days you have lingered a[C]round my cabin [G]door
Oh, [G]hard times, [D]come again no [G]more$$),

  ((SELECT MIN(id) FROM artist WHERE name = 'Traditional'), 'Greensleeves', 'Am', 0, 100, 'Intermediate',
$$[Verse 1]
A[Am]las, my [C]love, you [G]do me [Em]wrong
To [Am]cast me off dis[E]courteously
And [Am]I have [C]loved you [G]so [Em]long
De[Am]lighting [E]in your [Am]company

[Chorus]
[C]Greensleeves was [G]all my [Em]joy
[Am]Greensleeves was my de[E]light
[C]Greensleeves was my [G]heart of [Em]gold
And [Am]who but my [E]lady [Am]Greensleeves$$),

  ((SELECT MIN(id) FROM artist WHERE name = 'Traditional'), 'When the Saints Go Marching In', 'G', 0, 120, 'Beginner',
$$[Verse 1]
Oh, when the [G]saints go marching in
Oh, when the saints go marching [D]in
Oh Lord, I [G]want to [G7]be in that [C]number
When the [G]saints go [D]marching [G]in

[Verse 2]
Oh, when the [G]sun begins to shine
Oh, when the sun begins to [D]shine
Oh Lord, I [G]want to [G7]be in that [C]number
When the [G]sun be[D]gins to [G]shine$$),

  ((SELECT MIN(id) FROM artist WHERE name = 'Traditional'), 'Wayfaring Stranger', 'Am', 0, 70, 'Intermediate',
$$[Verse 1]
I am a [Am]poor wayfaring stranger
Travelling [Dm]through this world of [Am]woe
And there's no [Am]sickness, toil or danger
In that bright [Dm]land to which I [Am]go

[Chorus]
I'm going [F]there to see my [C]father
I'm going [F]there no more to [E]roam
I'm only [Am]going over Jordan
I'm only [Dm]going over [Am]home$$);
