-- A starter songbook: gypsy jazz and jazz standards, blues, folk and Americana.
-- Every song was published in the US in 1930 or earlier, or is traditional, so its words and music are in the US
-- public domain. (Recordings are a separate copyright, and later songs by these artists are still protected.)
-- The artist is someone known for playing the song; the last line of each song credits who wrote it.
-- Anything already in the songbook with the same artist or title is left as it is.
INSERT INTO artist (name, bio) VALUES
  ('Django Reinhardt', 'Belgian-born Romani guitarist (1910–1953) who founded gypsy jazz with the Quintette du Hot Club de France. These are standards he recorded; his own tunes are still under copyright.'),
  ('Duke Ellington', 'American composer, pianist and bandleader (1899–1974). His earliest tunes are free to share; later classics such as Take the A Train are not yet.'),
  ('Louis Armstrong', 'Trumpeter and singer from New Orleans (1901–1971) who changed how everyone after him played and sang jazz.'),
  ('Fats Waller', 'Pianist, singer and songwriter (1904–1943), the great showman of Harlem stride piano.'),
  ('Bessie Smith', 'The Empress of the Blues (1894–1937), the most popular blues singer of the 1920s.'),
  ('Mississippi John Hurt', 'Farmer and fingerpicking guitarist from Avalon, Mississippi (1893–1966), recorded in 1928 and rediscovered in 1963. These are traditional songs of the kind he played.'),
  ('Lead Belly', 'Louisiana-born singer and king of the twelve-string guitar (1888–1949), who carried hundreds of old songs into the folk revival.'),
  ('Woody Guthrie', 'Oklahoma-born folk singer (1912–1967) who wrote about working people. These are older songs from the tradition he sang; his own, such as This Land Is Your Land, are not included.'),
  ('The Carter Family', 'The first family of country music, from Maces Spring, Virginia, recorded from 1927. These are the older songs behind their repertoire, in their original words.'),
  ('Bob Dylan', 'Singer and songwriter from Minnesota (born 1941), who learned his craft from old folk songs like these. His own songs are under copyright and not included.'),
  ('Robert Burns', 'Scottish poet (1759–1796) who wrote and collected hundreds of songs.'),
  ('Stephen Foster', 'American songwriter (1826–1864), often called the father of American music.')
ON CONFLICT (name) DO NOTHING;

INSERT INTO song (artist_id, title, original_key, capo, tempo, difficulty, body)
SELECT a.id, s.title, s.original_key, 0, s.tempo, s.difficulty, s.body
FROM (VALUES
  ('Django Reinhardt', 'Dark Eyes (Les Yeux Noirs)', 'Dm', 200, 'Intermediate',
$$[Intro]
[Dm6] [A7] [Dm6] [A7]

[Verse 1]
[A7]Ochi chyornye, [Dm6]ochi strastnye
[A7]Ochi zhguchie [Dm6]i prekrasnye
[Gm6]Kak lyublyu ya vas, [Dm6]kak boyus' ya vas
[A7]Znat' uvidel vas [Dm6]ya v nedobryi chas

[Solo]
[A7] [A7] [Dm6] [Dm6]
[A7] [A7] [Dm6] [D7]
[Gm6] [Gm6] [Dm6] [Dm6]
[Bb7] [A7] [Dm6] [A7]

Russian traditional; words by Yevhen Hrebinka, 1843$$),

  ('Django Reinhardt', 'After You''ve Gone', 'C', 190, 'Advanced',
$$[Chorus]
After [F]you've gone and [Fm6]left me crying
After [C6]you've gone, there's [A7]no denying
You'll feel [D7]blue, you'll feel [G7]sad
You'll [C6]miss the dearest pal you've [C7]ever had
There'll come a [F]time, now don't for[Fm6]get it
There'll come a [C6]time when you'll re[A7]gret it
Some[Dm7]day, when [A7]you grow [Dm7]lonely[Fm6]
Your [C6]heart will [E7]break like [Am]mine and [D7]you'll want me [C6]only
After [D7]you've gone, after [G7]you've gone a[C6]way

Henry Creamer and Turner Layton, 1918$$),

  ('Django Reinhardt', 'I''ll See You in My Dreams', 'F', 170, 'Advanced',
$$[Chorus]
[Bb6]I'll see you [Bbm6]in my [F6]dreams[E7][F6]
Hold you [E7]in my [D7]dreams
[G7]Someone took you out of my arms
[C7]Still I feel the thrill of your charms
[Bb6]Lips that [Bbm6]once were [F6]mine[E7][F6]
Tender [E7]eyes that [D7]shine
[G7]They will [A7]light my [Dm]way to[F7]night
I'll [Bb6]see you [C7]in my [F6]dreams

Isham Jones and Gus Kahn, 1924$$),

  ('Django Reinhardt', 'Sweet Georgia Brown', 'F', 210, 'Advanced',
$$[Chorus]
[D7]No gal made has got a shade on [D9]Sweet Georgia [D7]Brown
[D7]Two left feet, but oh so neat has [D9]Sweet Georgia [D7]Brown
[G7]They all sigh and want to die for [G9]Sweet Georgia [G7]Brown
I'll [G7]tell you just why, you know I don't lie, not much

[Verse 1]
[C7]It's been said she knocks 'em dead when [C9]she lands in [C7]town
[F6]Since she came, why, [C7]it's a shame how [F6]she cools 'em [A7]down
[D7]Fellers she can't get are [G7]fellers she ain't met
[F6]Georgia claimed her, [D7]Georgia named her
[G7]Sweet [C7]Georgia [F6]Brown

Ben Bernie, Maceo Pinkard and Kenneth Casey, 1925$$),

  ('Django Reinhardt', 'Dinah', 'G', 200, 'Intermediate',
$$[Verse 1]
[G6]Dinah, is there anyone finer
In the state of Caro[D7]lina?
If there is and you know her, show her to [G6]me
[G6]Dinah, with her Dixie eyes blazin'
How I love to sit and [D7]gaze in
To the eyes of Dinah [G6]Lee

[Bridge]
Every [Em]night, why do I [Em7]shake with fright?
Because my [A7]Dinah might change her [D7]mind about me

[Verse 2]
[G6]Dinah, if she wandered to China
I would hop an ocean [D7]liner
Just to be with Dinah [G6]Lee

Harry Akst, Sam M. Lewis and Joe Young, 1925$$),

  ('Django Reinhardt', 'Avalon', 'F', 200, 'Beginner',
$$[Chorus]
I found my [C7]love in Avalon be[F6]side the bay
I left my [C7]love in Avalon and [F6]sailed away
I dream of [D7]her and Avalon from [Gm7]dusk till [Bbm6]dawn
And [F6]so I [D7]think I'll [Gm7]travel [C7]on to Ava[F6]lon

Vincent Rose, Al Jolson and Buddy DeSylva, 1920$$),

  ('Django Reinhardt', 'It Had to Be You', 'G', 120, 'Intermediate',
$$[Chorus]
It had to be [G6]you, it had to be [E7]you
I wandered a[A7]round and finally found the somebody who
Could make me be [D7]true, could make me be [G6]blue
And even be [Em7]glad, just to be [A7]sad, thinking of [D7]you

[Verse 1]
Some others I've [G6]seen might never be [E7]mean
Might never be [A7]cross or try to be boss, but they wouldn't do
For nobody [C6]else gave me a [Cm6]thrill
With all your [G6]faults, I love you [E7]still
It had to be [A7]you, wonderful [D7]you, it had to be [G6]you

Isham Jones and Gus Kahn, 1924$$),

  ('Django Reinhardt', 'Georgia on My Mind', 'F', 72, 'Advanced',
$$[Verse 1]
[F6]Georgia, [A7]Georgia, the [Dm7]whole day [Bb6]through[Bbm6]
Just an [F6]old sweet [D7]song keeps [Gm7]Georgia [C7]on my [F6]mind[C7]

[Verse 2]
[F6]Georgia, [A7]Georgia, a [Dm7]song of [Bb6]you[Bbm6]
Comes as [F6]sweet and [D7]clear as [Gm7]moonlight [C7]through the [F6]pines[A7]

[Bridge]
[Dm]Other [Gm6]arms reach [Dm]out to [Bb7]me
[Dm]Other [Gm6]eyes smile [Dm]tender[G7]ly
[Dm]Still in [Gm6]peaceful [Dm]dreams I [E7]see
The [Am7]road leads [D7]back to [Gm7]you[C7]

[Verse 3]
[F6]Georgia, [A7]Georgia, no [Dm7]peace I [Bb6]find[Bbm6]
Just an [F6]old sweet [D7]song keeps [Gm7]Georgia [C7]on my [F6]mind

Hoagy Carmichael and Stuart Gorrell, 1930$$),

  ('Duke Ellington', 'Creole Love Call', 'Bb', 92, 'Intermediate',
$$[Intro]
[Bb6] [F7]

[Solo 1]
[Bb6] [Eb7] [Bb6] [Bb7]
[Eb7] [Ebm6] [Bb6] [G7]
[Cm7] [F7] [Bb6] [F7]

[Solo 2]
[Bb6] [Bb7] [Eb7] [Ebm6]
[Eb7] [Ebm6] [Bb6] [G7]
[Cm7] [F7] [Bb6] [Bb6]

Duke Ellington, Bubber Miley and Rudy Jackson, 1928. An instrumental, simplified as a 12-bar blues$$),

  ('Duke Ellington', 'Black and Tan Fantasy', 'Bbm', 110, 'Intermediate',
$$[Intro]
[Bbm] [Bbm] [Bbm] [Bbm]
[Ebm] [Ebm] [Bbm] [Bbm]
[F7] [F7] [Bbm] [F7]

[Solo]
[Bb7] [Bb7] [Bb7] [Bb7]
[Eb7] [Eb7] [Bb7] [Bb7]
[Cm7] [F7] [Bb7] [F7]

[Outro]
[Bbm] [Ebm] [Bbm] [F7] [Bbm]

Duke Ellington and Bubber Miley, 1927. An instrumental, simplified$$),

  ('Duke Ellington', 'Rose Room', 'G', 150, 'Advanced',
$$[Chorus]
In sunny [A7]Roseland, where summer [D7]breezes are playing
Where the honey [G6]bees are a-maying
There all the [G7]roses are swaying
[C6]Dancing while the meadow [Cm6]brook flows
[G6]The moon when [E7]shining
[A7]Is more than ever designing
For 'tis ever then I am [D7]pining

[Verse 1]
Pining to be [A7]sweetly reclining
[D7]Somewhere in [G7]Roseland
[C6]Beside a [Cm6]beauti[D7]ful [G6]rose

Art Hickman and Harry Williams, 1917$$),

  ('Duke Ellington', 'Three Little Words', 'C', 180, 'Advanced',
$$[Chorus]
[C6]Three little words
Oh, what I'd [D#dim7]give for that [Dm7]wonderful [G7]phrase
To [Dm7]hear those three little [G7]words
That's all I'd live for the rest of my [C6]days

[Bridge]
And [C7]what I feel in my heart they [F6]tell sincerely
[D7]No other words can tell it [G7]half so clearly

[Verse 1]
[C6]Three little words, [E7]eight little [A7]letters
Which [Dm7]simply [G7]mean I love [C6]you

Harry Ruby and Bert Kalmar, 1930$$),

  ('Louis Armstrong', 'St. James Infirmary', 'Am', 92, 'Beginner',
$$[Verse 1]
I went [Am]down to St. [E7]James In[Am]firmary
Saw my [Dm]baby [E7]there
Stretched [Am]out on a [E7]long white [Am]table
So [F7]sweet, so [E7]cold, so [Am]fair

[Chorus]
Let her [Am]go, let her [E7]go, God [Am]bless her
Wher[Dm]ever she may [E7]be
She can [Am]look this [E7]wide world [Am]over
She'll never [F7]find a sweet [E7]man like [Am]me

[Verse 2]
When I [Am]die, want you to [E7]dress me in straight-laced [Am]shoes
A box-back [Dm]coat and a Stetson [E7]hat
Put a [Am]twenty-dollar [E7]gold piece on my [Am]watch chain
So the [F7]boys will know I [E7]died standing [Am]pat

American traditional; printed by Carl Sandburg in 1927$$),

  ('Louis Armstrong', 'Ain''t Misbehavin''', 'C', 112, 'Advanced',
$$[Verse 1]
[C6]No one to [C#dim7]talk with, [Dm7]all by my[D#dim7]self
[C6]No one to [E7]walk with, but [F6]I'm happy on the [Fm6]shelf
[C6]Ain't misbe[A7]havin', I'm [Dm7]savin' my [G7]love for [E7]you[A7][D7][G7]

[Verse 2]
[C6]I know for [C#dim7]certain the [Dm7]one I [D#dim7]love
[C6]I'm through with [E7]flirtin', it's [F6]just you I'm thinkin' [Fm6]of
[C6]Ain't misbe[A7]havin', I'm [Dm7]savin' my [G7]love for [C6]you[F7][C6][E7]

[Bridge]
[Am]Like Jack Horner [F7]in the corner
[D7]Don't go nowhere, [A7]what do I care?
[G6]Your kisses are [C#dim7]worth [Am7]waitin' [D7]for
Be[G7]lieve [A7]me[D7][G7]

[Verse 3]
[C6]I don't stay [C#dim7]out late, [Dm7]don't care to [D#dim7]go
[C6]I'm home about [E7]eight, just [F6]me and my radi[Fm6]o
[C6]Ain't misbe[A7]havin', I'm [Dm7]savin' my [G7]love for [C6]you

Fats Waller, Harry Brooks and Andy Razaf, 1929$$),

  ('Louis Armstrong', 'St. Louis Blues', 'G', 96, 'Intermediate',
$$[Verse 1]
I [G7]hate to see that [C7]evening sun go [G7]down
Yes, I [C7]hate to see that evening sun go [G7]down
'Cause my [D7]baby, he's [C7]done left this [G7]town

[Verse 2]
Feelin' to[G7]morrow like I [C7]feel to[G7]day
Feelin' to[C7]morrow like I feel to[G7]day
I'll [D7]pack my trunk and [C7]make my geta[G7]way

[Bridge]
St. Louis [Gm]woman with her [D7]diamond rings
[D7]Pulls that man around by her [Gm]apron strings
[Gm]'Twasn't for powder and for [D7]store-bought hair
The [D7]man I love wouldn't have gone no[Gm]where, no[D7]where

[Chorus]
Got the [G7]St. Louis blues, just as blue as I can be
That man's got a [C7]heart like a rock cast in the [G7]sea
Or else he [D7]wouldn't have gone so [C7]far from [G7]me

W. C. Handy, 1914$$),

  ('Louis Armstrong', 'When the Saints Go Marching In', 'G', 150, 'Beginner',
$$[Chorus]
Oh, when the [G]saints go marching in
Oh, when the saints go marching [D7]in
Oh Lord, I [G]want to [G7]be in that [C]number[Cm6]
When the [G]saints go [D7]marching [G]in

[Verse 1]
Oh, when the [G]sun begins to shine
Oh, when the sun begins to [D7]shine
Oh Lord, I [G]want to [G7]be in that [C]number[Cm6]
When the [G]sun be[D7]gins to [G]shine

[Verse 2]
Oh, when the [G]trumpet sounds the call
Oh, when the trumpet sounds the [D7]call
Oh Lord, I [G]want to [G7]be in that [C]number[Cm6]
When the [G]trumpet [D7]sounds the [G]call

American traditional spiritual$$),

  ('Louis Armstrong', 'On the Sunny Side of the Street', 'C', 126, 'Intermediate',
$$[Verse 1]
Grab your [C6]coat and get your [E7]hat
Leave your [F6]worry on the [G7]doorstep
Just di[Am7]rect your [D7]feet
To the [Dm7]sunny [G7]side of the [C6]street[G7]

[Verse 2]
Can't you [C6]hear a pitter-[E7]pat?
And that [F6]happy tune is [G7]your step
Life can [Am7]be so [D7]sweet
On the [Dm7]sunny [G7]side of the [C6]street

[Bridge]
I used to [C7]walk in the shade
With those [F6]blues on parade
But [D7]I'm not afraid
This [G7]rover crossed over

[Verse 3]
If I [C6]never have a [E7]cent
I'd be [F6]rich as Rocke[G7]feller
Gold dust [Am7]at my [D7]feet
On the [Dm7]sunny [G7]side of the [C6]street

Jimmy McHugh and Dorothy Fields, 1930$$),

  ('Louis Armstrong', 'Exactly Like You', 'C', 132, 'Intermediate',
$$[Verse 1]
[C6]I know why I've waited, [D7]know why I've been blue
[G7]Prayed each night for someone ex[C6]actly like you[G7]

[Verse 2]
[C6]Why should we spend money [D7]on a show or two?
[G7]No one does those love scenes ex[C6]actly like you

[Bridge]
You [C7]make me feel so [F6]grand
I [F6]want to hand the [Fm6]world to [C6]you
You [Am7]seem to under[D7]stand
Each foolish little [Dm7]scheme I'm scheming, [G7]dream I'm dreaming

[Verse 3]
[C6]Now I know why mother [D7]taught me to be true
[G7]She meant me for someone ex[C6]actly like you

Jimmy McHugh and Dorothy Fields, 1930$$),

  ('Louis Armstrong', 'Nobody Knows the Trouble I''ve Seen', 'F', 66, 'Beginner',
$$[Chorus]
[F]Nobody knows the [Bb]trouble I've [F]seen
Nobody knows but [C7]Jesus
[F]Nobody knows the [Bb]trouble I've [F]seen
Glory [C7]halle[F]lujah

[Verse 1]
[F]Sometimes I'm up, sometimes I'm down
[F]Oh, yes, [C7]Lord
[F]Sometimes I'm almost to the ground
[F]Oh, [C7]yes, [F]Lord

African American spiritual, 1800s$$),

  ('Louis Armstrong', 'Go Down Moses', 'Am', 76, 'Beginner',
$$[Verse 1]
When [Am]Israel was in [E7]Egypt's [Am]land
[E7]Let my people [Am]go
Op[Am]pressed so hard they [E7]could not [Am]stand
[E7]Let my people [Am]go

[Chorus]
Go [Dm]down, [Am]Moses
Way down in [E7]Egypt's [Am]land
Tell [Dm]old [Am]Pharaoh
To [E7]let my people [Am]go

African American spiritual, 1800s$$),

  ('Fats Waller', 'Honeysuckle Rose', 'F', 138, 'Intermediate',
$$[Verse 1]
Every honey [Gm7]bee fills with jealou[C7]sy
When they see you [Gm7]out with [C7]me
I don't blame them, [F6]goodness [D7]knows
[Gm7]Honey[C7]suckle [F6]Rose

[Verse 2]
When you're passin' [Gm7]by, flowers droop and [C7]sigh
And I know the [Gm7]reason [C7]why
You're much sweeter, [F6]goodness knows
[Gm7]Honey[C7]suckle [F6]Rose

[Bridge]
Don't buy [F7]sugar
You just have to [Bb6]touch my cup
You're my [G7]sugar
It's sweet when you [C7]stir it up

[Verse 3]
When I'm takin' [Gm7]sips from your tasty [C7]lips
Seems the honey [Gm7]fairly [C7]drips
You're confection, [F6]goodness knows
[Gm7]Honey[C7]suckle [F6]Rose

Fats Waller and Andy Razaf, 1929$$),

  ('Bessie Smith', 'Nobody Knows You When You''re Down and Out', 'C', 84, 'Intermediate',
$$[Verse 1]
[C]Once I [E7]lived the [A7]life of a millionaire
[Dm]Spending my [A7]money, I [Dm]didn't care
[F]Carried my [F#dim7]friends out [C]for a good [A7]time
[D7]Buying bootleg liquor, [G7]champagne and wine

[Verse 2]
[C]Then I be[E7]gan to [A7]fall so low
[Dm]Didn't have a [A7]friend and no [Dm]place to go
So [F]if I ever [F#dim7]get my hands on a [C]dollar a[A7]gain
I'm gonna [D7]hold on to it till them [G7]eagles grin

[Chorus]
[C]Nobody [E7]knows you [A7]when you're down and out
[Dm]In my [A7]pocket, not [Dm]one penny
And my [F]friends, I [F#dim7]haven't [C]any[A7]
But [D7]if I ever get on my [G7]feet again
[C]Then I'll [E7]meet my [A7]long-lost friend
It's [Dm]mighty [A7]strange, with[Dm]out a doubt
[F]Nobody [F#dim7]knows you [C]when you're [A7]down and [D7]out[G7][C]

Jimmy Cox, 1923$$),

  ('Bessie Smith', 'Careless Love', 'G', 88, 'Beginner',
$$[Verse 1]
[G]Love, oh [D7]love, oh careless [G]love
[G]Love, oh love, oh careless [D7]love
[G]Love, oh [G7]love, oh [C]careless [Cm6]love
You [G]see what [D7]careless love has [G]done

[Verse 2]
[G]I love my [D7]mama and my papa [G]too
[G]I love my mama and my papa [D7]too
[G]I love my [G7]mama and my [C]papa [Cm6]too
But I'd [G]leave them [D7]both to go with [G]you

American traditional, 1800s$$),

  ('Mississippi John Hurt', 'Frankie and Johnny', 'G', 104, 'Beginner',
$$[Verse 1]
[G]Frankie and Johnny were lovers
Oh Lordy, how they could [G7]love
[C]Swore to be true to each other
True as the stars a[G]bove
He was her [D7]man, but he was doing her [G]wrong

[Verse 2]
[G]Frankie went down to the corner
Just for a bucket of [G7]beer
[C]She said, Mister bartender
Has my lovin' Johnny been [G]here?
He was her [D7]man, but he was doing her [G]wrong

[Verse 3]
[G]I don't want to cause you no trouble
I ain't gonna tell you no [G7]lie
[C]I saw your lover an hour ago
With a gal named Nellie [G]Bly
He was your [D7]man, but he's doing you [G]wrong

American traditional, around 1900$$),

  ('Mississippi John Hurt', 'Stagolee', 'D', 100, 'Beginner',
$$[Verse 1]
[D]I got up one morning, just about four o'clock
[G]Stagolee and big bully done have one finished [D]fight
What [A7]about? All about that rawhide Stetson [D]hat

[Verse 2]
[D]Stagolee, Stagolee, what's that in your grip?
[G]Nothing but my Sunday clothes, I'm going to take a [D]trip
That [A7]bad man, Stagolee done [D]come

American traditional; collected by Howard Odum in 1911$$),

  ('Mississippi John Hurt', 'Make Me a Pallet on Your Floor', 'C', 92, 'Beginner',
$$[Chorus]
[F]Make me a pallet on your [C]floor
[F]Make me a pallet on your [C]floor
Make it [C]soft, make it [E7]low, so my [F]good gal will never [Fm]know
[C]Make me a [G7]pallet on your [C]floor

[Verse 1]
[F]Don't turn good man from your [C]door
[F]Don't turn good man from your [C]door
He may [C]be a [E7]friend that you [F]never will see a[Fm]gain
[C]Don't turn [G7]good man from your [C]door

American traditional; collected by Howard Odum in 1911$$),

  ('Mississippi John Hurt', 'Since I Laid My Burden Down', 'E', 112, 'Beginner',
$$[Chorus]
[E]Glory, glory, halle[E7]lujah
[A]Since I laid my burden [E]down
[E]Glory, glory, halle[C#m]lujah
[E]Since I [B7]laid my burden [E]down

[Verse 1]
[E]I feel better, so much [E7]better
[A]Since I laid my burden [E]down
[E]I feel better, so much [C#m]better
[E]Since I [B7]laid my burden [E]down

[Verse 2]
[E]Burden down, Lord, burden [E7]down, Lord
[A]Since I laid my burden [E]down
[E]Burden down, Lord, burden [C#m]down, Lord
[E]Since I [B7]laid my burden [E]down

African American spiritual$$),

  ('Mississippi John Hurt', 'See See Rider', 'A', 84, 'Beginner',
$$[Verse 1]
[A7]See, see, rider, see what you have [D7]done, Lord, Lord, [A7]Lord
[D7]See, see, rider, see what you have [A7]done
You [E7]made me love you, [D7]now your gal done [A7]come

[Verse 2]
I'm [A7]going away, baby, I won't be back till [D7]fall, Lord, Lord, [A7]Lord
[D7]Going away, baby, won't be back till [A7]fall
If I [E7]find me a good man, [D7]I won't be back at [A7]all

American traditional blues, recorded by Ma Rainey in 1924$$),

  ('Mississippi John Hurt', 'John Henry', 'D', 132, 'Beginner',
$$[Verse 1]
[D]John Henry was a little baby
Sitting on his papa's [A7]knee
He [D]picked up a hammer and a [G]little piece of steel
Said, [D]hammer's gonna be the death of me, Lord, Lord
[D]Hammer's gonna [A7]be the death of [D]me

[Verse 2]
[D]John Henry said to his captain
A man ain't nothing but a [A7]man
But be[D]fore I let your steam drill [G]beat me down
I'll [D]die with a hammer in my hand, Lord, Lord
[D]Die with a [A7]hammer in my [D]hand

[Verse 3]
[D]John Henry hammered in the mountain
His hammer was striking [A7]fire
But he [D]worked so hard, he [G]broke his poor heart
He [D]laid down his hammer and he died, Lord, Lord
[D]Laid down his [A7]hammer and he [D]died

American traditional, late 1800s$$),

  ('Lead Belly', 'Midnight Special', 'D', 116, 'Beginner',
$$[Verse 1]
Well, you [G]wake up in the morning, hear the [D]ding dong ring
Go [A7]marching to the table, see the [D]same old thing

[Chorus]
Let the [G]Midnight Special shine her [D]light on me
Let the [A7]Midnight Special shine her ever-loving [D]light on me

[Verse 2]
Yonder comes Miss [G]Rosie, how in the world do you [D]know?
Well, I [A7]know her by her apron and the [D]dress she wore

American traditional, early 1900s$$),

  ('Lead Belly', 'In the Pines', 'E', 84, 'Beginner',
$$[Chorus]
In the [E]pines, in the [A7]pines, where the [G]sun never [E]shines
I shivered the [B7]whole night [E]through

[Verse 1]
Little [E]girl, little [A7]girl, don't [G]lie to [E]me
Tell me where did you [B7]stay last [E]night?

[Verse 2]
The [E]longest [A7]train I [G]ever did [E]see
Went down that [B7]Georgia [E]line

American traditional, 1870s$$),

  ('Woody Guthrie', 'Goin'' Down the Road Feeling Bad', 'G', 144, 'Beginner',
$$[Verse 1]
I'm [G]goin' down the road feeling bad
I'm [C]goin' down the road feeling [G]bad
I'm [C]goin' down the road feeling [G]bad, Lord, [Em]Lord
And I [D7]ain't gonna be treated this a[G]way

[Verse 2]
I'm [G]goin' where the climate suits my clothes
I'm [C]goin' where the climate suits my [G]clothes
I'm [C]goin' where the climate suits my [G]clothes, Lord, [Em]Lord
And I [D7]ain't gonna be treated this a[G]way

American traditional, early 1900s$$),

  ('Woody Guthrie', 'Worried Man Blues', 'G', 120, 'Beginner',
$$[Chorus]
It takes a [G]worried man to sing a worried song
It takes a [C]worried man to sing a worried [G]song
It takes a [G]worried man to sing a worried [Em]song
I'm worried [D7]now, but I won't be worried [G]long

[Verse 1]
I [G]went across the river and I lay down to sleep
I [C]went across the river and I lay down to [G]sleep
I [G]went across the river and I lay down to [Em]sleep
When I [D7]woke up, had shackles on my [G]feet

American traditional$$),

  ('Woody Guthrie', 'Red River Valley', 'G', 96, 'Beginner',
$$[Verse 1]
From this [G]valley they [D7]say you are [G]going
We will miss your bright eyes and sweet [D7]smile
For they [G]say you are [G7]taking the [C]sunshine
That has [D7]brightened our pathway a[G]while

[Chorus]
Come and [G]sit by my [D7]side if you [G]love me
Do not hasten to bid me a[D7]dieu
But re[G]member the [G7]Red River [C]Valley
And the [D7]cowboy who loved you so [G]true

North American traditional, 1800s$$),

  ('Woody Guthrie', 'I Ride an Old Paint', 'D', 84, 'Beginner',
$$[Verse 1]
I [D]ride an old paint, I [A7]lead an old [D]Dan
I'm [D]going to Montana to [A7]throw the hooli[D]han
They [A7]feed in the coulees, they [D]water in the draw
Their [A7]tails are all matted, their [D]backs are all raw

[Chorus]
Ride a[A7]round, little dogies, ride a[D]round them slow
For the [A7]fiery and snuffy are a-raring to [D]go

American cowboy song; printed by Carl Sandburg in 1927$$),

  ('Woody Guthrie', 'Buffalo Gals', 'D', 120, 'Beginner',
$$[Verse 1]
As [D]I was walking down the street
[A7]Down the street, [D]down the street
A [D]pretty little girl I chanced to meet
Under the [A7]silvery [D]moon

[Chorus]
[D]Buffalo gals, won't you come out tonight
[A7]Come out tonight, [D]come out tonight?
[D]Buffalo gals, won't you come out tonight
And [A7]dance by the light of the [D]moon?

American traditional; published by Cool White in 1844$$),

  ('The Carter Family', 'Keep on the Sunny Side', 'G', 126, 'Beginner',
$$[Verse 1]
There's a [G]dark and a [C]troubled side of [G]life
There's a bright and a sunny side [D7]too
Though we [D7]meet with the darkness and [G]strife
The [D7]sunny side we also may [G]view

[Chorus]
[G]Keep on the sunny side, [C]always on the [G]sunny side
Keep on the sunny side of [D7]life
It will [G]help us every day, it will [C]brighten all the [G]way
If we'll keep on the [D7]sunny side of [G]life

Ada Blenkhorn and J. Howard Entwisle, 1899$$),

  ('The Carter Family', 'Wildwood Flower', 'C', 112, 'Intermediate',
$$[Verse 1]
I'll [C]twine 'mid the ringlets of my [G7]raven black [C]hair
The [C]lilies so pale and the [G7]roses so [C]fair
The [C]myrtle so bright with an [F]emerald [C]hue
And the [C]pale aronatus with [G7]eyes of bright [C]blue

Maud Irving and J. P. Webster, 1860$$),

  ('The Carter Family', 'Will the Circle Be Unbroken', 'G', 88, 'Beginner',
$$[Verse 1]
There are [G]loved ones in the glory
Whose dear [C]forms you often [G]miss
When you [G]close your earthly story
Will you [G]join them [D7]in their [G]bliss?

[Chorus]
Will the [G]circle be unbroken
By and [C]by, by and [G]by?
Is a [G]better home awaiting
In the [G]sky, [D7]in the [G]sky?

Ada R. Habershon and Charles H. Gabriel, 1907$$),

  ('Bob Dylan', 'Man of Constant Sorrow', 'D', 92, 'Beginner',
$$[Verse 1]
[D]I am a man of constant [G]sorrow
I've seen [A7]trouble all my [D]days
I'll bid fare[D]well to old Ken[G]tucky
The place where [A7]I was born and [D]raised

[Verse 2]
[D]It's fare you well, my own true [G]lover
I never ex[A7]pect to see you a[D]gain
For I'm [D]bound to ride that northern [G]railroad
Perhaps I'll [A7]die upon this [D]train

American traditional; printed by Dick Burnett around 1913$$),

  ('Bob Dylan', 'Barbara Allen', 'G', 80, 'Beginner',
$$[Verse 1]
In [G]Scarlet town, where [C]I was [G]born
There was a [C]fair maid [D]dwelling
Made [C]every youth cry [G]well-a-day
Her [C]name was [D]Barbara [G]Allen

[Verse 2]
All [G]in the merry [C]month of [G]May
When green buds [C]they were [D]swelling
Young [C]William on his [G]death-bed lay
For [C]love of [D]Barbara [G]Allen

[Verse 3]
And [G]slowly, slowly [C]she came [G]up
And slowly [C]she came [D]nigh him
And [C]all she said when [G]there she came
Young [C]man, I [D]think you're [G]dying

British traditional ballad, 1600s$$),

  ('Bob Dylan', 'The Water Is Wide', 'G', 72, 'Beginner',
$$[Verse 1]
The water is [G]wide, I [C]cannot get [G]o'er
And neither [Em]have I [C]wings to [D]fly
Give me a [Bm]boat that will carry [Em]two
And both shall [C]row, my [D7]love and [G]I

[Verse 2]
O, love is [G]handsome and [C]love is [G]fine
And love's a [Em]jewel [C]while it is [D]new
But when it is [Bm]old, it groweth [Em]cold
And fades a[C]way like [D7]morning [G]dew

British traditional; printed by Cecil Sharp in 1906$$),

  ('Bob Dylan', 'Froggie Went a-Courtin''', 'D', 138, 'Beginner',
$$[Verse 1]
[D]Froggie went a-courtin' and he did ride, uh-huh
[D]Froggie went a-courtin' and he did ride, uh-[A7]huh
[D]Froggie went a-courtin' and [G]he did ride
[D]Sword and a pistol [A7]by his side, uh-[D]huh

[Verse 2]
He [D]rode up to Miss Mousie's door, uh-huh
[D]Rode up to Miss Mousie's door, uh-[A7]huh
[D]Rode up to Miss [G]Mousie's door
[D]Where he'd been many [A7]times before, uh-[D]huh

[Verse 3]
He [D]took Miss Mousie on his knee, uh-huh
[D]Took Miss Mousie on his knee, uh-[A7]huh
[D]Took Miss Mousie [G]on his knee
[D]Said, Miss Mousie, will you [A7]marry me? Uh-[D]huh

Scottish and American traditional, from 1549$$),

  ('Bob Dylan', 'Pretty Peggy-O', 'G', 84, 'Beginner',
$$[Verse 1]
As [G]we marched down to [Em]Fennario
As [G]we marched down to [D]Fennario
Our [Em]captain fell in [C]love with a [G]lady like a [C]dove
And they [G]called her by name, [D]pretty Peggy-[G]O

[Verse 2]
Come [G]tripping down the stairs, pretty [Em]Peggy-O
Come [G]tripping down the stairs, pretty [D]Peggy-O
Come [Em]tripping down the [C]stairs, [G]combing back your yellow [C]hair
Bid a [G]last farewell to your [D]Wil[G]liam-O

Scottish traditional, 1700s$$),

  ('Traditional', 'Greensleeves', 'Am', 100, 'Intermediate',
$$[Verse 1]
A[Am]las, my [C]love, you [G]do me [Em]wrong
To [Am]cast me off dis[E]courteously
And [Am]I have [C]loved you [G]so [Em]long
De[Am]lighting [E]in your [Am]company

[Chorus]
[C]Greensleeves was [G]all my [Em]joy
[Am]Greensleeves was my de[E]light
[C]Greensleeves was my [G]heart of [Em]gold
And [Am]who but my [E]lady [Am]Greensleeves

English traditional, 1580$$),

  ('Traditional', 'Wayfaring Stranger', 'Am', 70, 'Intermediate',
$$[Verse 1]
I am a [Am]poor wayfaring stranger
Travelling [Dm]through this world of [Am]woe
And there's no [Am]sickness, toil or danger
In that bright [Dm]land to which I [Am]go

[Chorus]
I'm going [F]there to see my [C]father
I'm going [F]there no more to [E]roam
I'm only [Am]going over Jordan
I'm only [Dm]going over [Am]home

American traditional, 1800s$$),

  ('Traditional', 'Streets of Laredo', 'D', 96, 'Beginner',
$$[Verse 1]
As [D]I walked [A7]out in the [D]streets of La[A7]redo
As [D]I walked [G]out in La[D]redo one [A7]day
I [D]spied a poor [A7]cowboy wrapped [D]up in white [A7]linen
Wrapped [D]up in white [G]linen as [A7]cold as the [D]clay

[Chorus]
Oh, [D]beat the drum [A7]slowly and [D]play the fife [A7]lowly
[D]Play the dead [G]march as you [D]carry me a[A7]long
[D]Take me to the [A7]graveyard and [D]lay the sod [A7]o'er me
For I'm [D]a young [G]cowboy and I [A7]know I've done [D]wrong

American cowboy song; printed by John Lomax in 1910$$),

  ('Robert Burns', 'Auld Lang Syne', 'G', 88, 'Beginner',
$$[Verse 1]
Should [G]auld acquaintance [D]be forgot
And [G]never brought to [C]mind?
Should [G]auld acquaintance [D]be forgot
And [C]auld [D]lang [G]syne?

[Chorus]
For [G]auld lang [D]syne, my dear
For [G]auld lang [C]syne
We'll [G]take a cup o' [D]kindness yet
For [C]auld [D]lang [G]syne

Robert Burns, 1788$$),

  ('Stephen Foster', 'Oh! Susanna', 'D', 112, 'Beginner',
$$[Verse 1]
I [D]come from Alabama with my banjo on my [A]knee
I'm [D]going to Louisiana, my true love [A]for to [D]see
It [D]rained all night the day I left, the weather it was [A]dry
The [D]sun so hot I froze to death, Susanna, [A]don't you [D]cry

[Chorus]
[G]Oh! Susanna, oh [D]don't you cry for [A]me
I [D]come from Alabama with my banjo [A]on my [D]knee

Stephen Foster, 1848$$),

  ('Stephen Foster', 'Hard Times Come Again No More', 'G', 72, 'Intermediate',
$$[Verse 1]
Let us [G]pause in life's pleasures and [C]count its many [G]tears
While we [G]all sup [D]sorrow with the [G]poor
There's a [G]song that will linger for[C]ever in our [G]ears
Oh, [G]hard times, [D]come again no [G]more

[Chorus]
'Tis the [G]song, the sigh of the [C]weary
[G]Hard times, hard times, [A7]come again no [D]more
Many [G]days you have lingered a[C]round my cabin [G]door
Oh, [G]hard times, [D]come again no [G]more

Stephen Foster, 1854$$),

  ('Stephen Foster', 'Beautiful Dreamer', 'C', 66, 'Intermediate',
$$[Verse 1]
[C]Beautiful dreamer, [Dm]wake unto me
[G7]Starlight and dewdrops are [C]waiting for thee
[C]Sounds of the rude world [Dm]heard in the day
[G7]Lulled by the moonlight have [C]all passed away

[Chorus]
[G7]Beautiful dreamer, [C]queen of my song
[D7]List while I woo thee with [G7]soft melody
[C]Gone are the cares of [Dm]life's busy throng
[G7]Beautiful dreamer, a[C]wake unto me

Stephen Foster, 1864$$)
) AS s (artist, title, original_key, tempo, difficulty, body)
JOIN artist a ON a.name = s.artist
WHERE NOT EXISTS (SELECT 1 FROM song x WHERE x.artist_id = a.id AND x.title = s.title);
