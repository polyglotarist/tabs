-- Public-domain traditional songs with full verses, safe to show in public demos.
INSERT INTO artist (name, bio) VALUES
  ('Traditional', 'Folk songs passed down for generations; the songwriters are unknown and the songs are in the public domain.');

INSERT INTO song (artist_id, title, original_key, capo, tempo, difficulty, body) VALUES
  (
    (SELECT id FROM artist WHERE name = 'Traditional'),
    'Amazing Grace', 'G', 0, 80, 'Beginner',
    '[Verse 1]
A[G]mazing grace, how [G7]sweet the [C]sound
That [G]saved a wretch like [D]me
I [G]once was lost, but [G7]now am [C]found
Was [G]blind, but [D]now I [G]see

[Verse 2]
''Twas [G]grace that taught my [G7]heart to [C]fear
And [G]grace my fears re[D]lieved
How [G]precious did that [G7]grace ap[C]pear
The [G]hour I [D]first be[G]lieved

[Verse 3]
Through [G]many dangers, [G7]toils and [C]snares
I [G]have already [D]come
''Tis [G]grace hath brought me [G7]safe thus [C]far
And [G]grace will [D]lead me [G]home'
  ),
  (
    (SELECT id FROM artist WHERE name = 'Traditional'),
    'House of the Rising Sun', 'Am', 0, 76, 'Intermediate',
    '[Intro]
[Am] [C] [D] [F] [Am] [E] [Am] [E]

[Verse 1]
There [Am]is a [C]house in [D]New Or[F]leans
They [Am]call the [C]Rising [E]Sun
And it''s [Am]been the [C]ruin of [D]many a poor [F]boy
And [Am]God, I [E]know I''m [Am]one [C] [D] [F] [Am] [E] [Am] [E]

[Verse 2]
My [Am]mother [C]was a [D]tailor [F]
She [Am]sewed my [C]new blue [E]jeans
My [Am]father [C]was a [D]gamblin'' [F]man
[Am]Down in [E]New Or[Am]leans

[Verse 3]
Now the [Am]only [C]thing a [D]gambler [F]needs
Is a [Am]suitcase [C]and a [E]trunk
And the [Am]only [C]time he''s [D]satis[F]fied
Is [Am]when he''s [E]on a [Am]drunk'
  ),
  (
    (SELECT id FROM artist WHERE name = 'Traditional'),
    'Scarborough Fair', 'Am', 0, 96, 'Intermediate',
    '[Verse 1]
[Am]Are you going to [G]Scarborough [Am]Fair?
[C]Parsley, [Am]sage, rose[D]mary and [Am]thyme
Re[Am]member [C]me to one who [G]lives [F]there
[Am]She once [G]was a true love of [Am]mine

[Verse 2]
[Am]Tell her to make me a [G]cambric [Am]shirt
[C]Parsley, [Am]sage, rose[D]mary and [Am]thyme
With[Am]out no [C]seams nor [G]needle[F]work
[Am]Then she''ll [G]be a true love of [Am]mine'
  ),
  (
    (SELECT id FROM artist WHERE name = 'Traditional'),
    'Shenandoah', 'D', 0, 66, 'Beginner',
    '[Verse 1]
Oh [D]Shenan[G]doah, I [D]long to [Bm]see you
A[G]way, you [D]rolling [Bm]ri[A]ver
Oh [D]Shenan[G]doah, I [D]long to [Bm]see you
A[A]way, I''m [D]bound a[Bm]way, ''cross the [A]wide Mis[D]souri

[Verse 2]
Oh [D]Shenan[G]doah, I [D]love your [Bm]daughter
A[G]way, you [D]rolling [Bm]ri[A]ver
For [D]her I''d [G]cross your [D]roaming [Bm]waters
A[A]way, I''m [D]bound a[Bm]way, ''cross the [A]wide Mis[D]souri'
  );
