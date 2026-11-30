# Quotations

To add a quotation, copy one section below. Give it a unique `## id` with lowercase
letters, numbers, and hyphens. This heading is not displayed on the site. It identifies
the quote for page-load selection, so keep it stable when editing the quote.
The `# Quotations` title is only for this file.

Each section needs `author:` and the quotation on one or more lines beginning with
`>`. The quote must begin with a letter A–Z. Plain text is used inside the `>` lines;
inline Markdown is not rendered.

- `source:` is optional. Omit it (or leave it empty) to show only the author.
- `url:` is optional. When a source is present, this makes its title a link. It can
  be a link relative to the site root (for example `./reading/items/abolition-of-man.html`),
  regardless of this file’s folder, or an HTTP(S) URL. Without a source, no link is displayed.
- `drop_cap:` is required. It selects a particular decorative initial from
  [the approved designs](../letters/approved.json). For example, `w-r1` is W’s
  “Seeded 1” design. Each quotation must use a design that no other quotation uses.
  Keep existing assignments stable; the same quotation uses its design on both pages.
  If no unused approved design remains for the starting letter, ask Luke to choose
  another from INITIĀLIS. Do not reuse a design or generate a new one automatically.

Run `node scripts/check-quote-drop-caps.cjs` from the project root to check assignments.
The snapshot builder and publisher also run this check and stop on missing or repeated
designs. Always rebuild the snapshot after editing this file, including for deployment.

These quotations appear in two places: the homepage shows one at random, and the
[Commonplace page](index.html) lists all of them, newest first, under a
search bar. Newest means last in this file, so add new quotations at the bottom.
Remove an entire section to remove its quote from both.

A quotation whose `source:` and `url:` cite a Reading page also contributes to that
book's Commonplace linked reference. Run `python3 scripts/render-reading.py` after
editing quotations to update those cards and counts. The card opens Commonplace
with an exact book filter (`?book=<reading-slug>`); searches can narrow that selection,
and "Show all books" removes the filter.

The hosted site reads this file directly. If you preview by opening `index.html`
as a `file:///` URL, run `python3 scripts/build-home-quote-data.py` from the project root after editing
this file, then reload the page. This refreshes the browser-safe local snapshot;
you do not need to edit JavaScript.

## lewis-irrigate-deserts
author: C. S. Lewis
source: The Abolition of Man
url: ./reading/items/abolition-of-man.html
drop_cap: t-r2

> The task of the modern educator is not to cut down jungles but to irrigate deserts. The right defence against false sentiments is to inculcate just sentiments. By starving the sensibility of our pupils we only make them easier prey to the propagandist when he comes. For famished nature will be avenged and a hard heart is no infallible protection against a soft head.

## lewis-men-without-chests
author: C. S. Lewis
source: The Abolition of Man
url: ./reading/items/abolition-of-man.html
drop_cap: a-p08

> And all the time—such is the tragi-comedy of our situation—we continue to clamour for those very qualities we are rendering impossible. You can hardly open a periodical without coming across the statement that what our civilization needs is more ‘drive’, or dynamism, or self-sacrifice, or ‘creativity’. In a sort of ghastly simplicity we remove the organ and demand the function. We make men without chests and expect of them virtue and enterprise. We laugh at honour and are shocked to find traitors in our midst. We castrate and bid the geldings be fruitful.

## lewis-no-ordinary-people
author: C. S. Lewis
source: The Weight of Glory
url: ./reading/items/weight-of-glory.html
drop_cap: t-r1

> There are no ordinary people. You have never talked to a mere mortal. Nations, cultures, arts, civilizations—these are mortal, and their life is to ours as the life of a gnat. But it is immortals whom we joke with, work with, marry, snub, and exploit—immortal horrors or everlasting splendors. This does not mean that we are to be perpetually solemn. We must play. But our merriment must be of that kind (and it is, in fact, the merriest kind) which exists between people who have, from the outset, taken each other seriously—no flippancy, no superiority, no presumption.

## wilson-language
author: N. D. Wilson
source: Notes from the Tilt-a-Whirl
url: ./reading/items/notes-from-the-tilt-a-whirl.html
drop_cap: i-p07

> Imagine a poem written with such enormous three-dimensional words that we had to invent a smaller word to reference each of the big ones; that we had to rewrite the whole thing in shorthand, smashing it into two dimensions, just to talk about it. Or don’t imagine it. Look outside. Human language is our attempt at navigating God’s language; it is us running between the lines of His epic, climbing on the vowels and building houses out of the consonants.

## berry-speaking
author: Wendell Berry
source: Standing by Words
url: ./reading/items/standing-by-words.html
drop_cap: w-r2

> We are speaking where we stand, and we shall stand afterwards in the presence of what we have said.

## lewis-scent-of-a-flower
author: C. S. Lewis
source: The Weight of Glory
url: ./reading/items/weight-of-glory.html
drop_cap: t-p01

> The books or the music in which we thought the beauty was located will betray us if we trust to them; it was not in them, it only came through them, and what came through them was longing. These things—the beauty, the memory of our own past—are good images of what we really desire; but if they are mistaken for the thing itself they turn into dumb idols, breaking the hearts of their worshipers. For they are not the thing itself; they are only the scent of a flower we have not found, the echo of a tune we have not heard, news from a country we have never yet visited.

## lewis-treated-as-strangers
author: C. S. Lewis
source: The Weight of Glory
url: ./reading/items/weight-of-glory.html
drop_cap: t-r3

> The sense that in this universe we are treated as strangers, the longing to be acknowledged, to meet with some response, to bridge some chasm that yawns between us and reality, is part of our inconsolable secret. And surely, from this point of view, the promise of glory, in the sense described, becomes highly relevant to our deep desire. For glory means good report with God, acceptance by God, response, acknowledgment, and welcome into the heart of things. The door on which we have been knocking all our lives will open at last.

## lewis-sun-has-risen
author: C. S. Lewis
source: The Weight of Glory
url: ./reading/items/weight-of-glory.html
drop_cap: i-p08

> I believe in Christianity as I believe that the sun has risen: not only because I see it, but because by it I see everything else.

## lewis-sound-atheist
author: C. S. Lewis
source: Surprised by Joy
url: ./reading/items/surprised-by-joy.html
drop_cap: i-p04

> In reading Chesterton, as in reading MacDonald, I did not know what I was letting myself in for. A young man who wishes to remain a sound Atheist cannot be too careful of his reading. There are traps everywhere—“Bibles laid open, millions of surprises,” as Herbert says, “fine nets and stratagems.” God is, if I may say it, very unscrupulous.

## lewis-transcendental-interferer
author: C. S. Lewis
source: Surprised by Joy
url: ./reading/items/surprised-by-joy.html
drop_cap: b-r1

> But, of course, what mattered most of all was my deep-seated hatred of authority, my monstrous individualism, my lawlessness. No word in my vocabulary expressed deeper hatred than the word Interference. But Christianity placed at the centre what then seemed to me a transcendental Interferer. If its picture were true then no sort of “treaty with reality” could ever be possible. There was no region even in the innermost depth of one’s soul (nay, there least of all) which one could surround with a barbed wire fence and guard with a notice No Admittance. And that was what I wanted; some area, however small, of which I could say to all other beings, “This is my business and mine only.”

## lewis-seeing-through
author: C. S. Lewis
source: The Abolition of Man
url: ./reading/items/abolition-of-man.html
drop_cap: b-r2

> But you cannot go on ‘explaining away’ for ever: you will find that you have explained explanation itself away. You cannot go on ‘seeing through’ things for ever. The whole point of seeing through something is to see something through it. It is good that the window should be transparent, because the street or garden beyond it is opaque. How if you saw through the garden too? It is no use trying to ‘see through’ first principles. If you see through everything, then everything is transparent. But a wholly transparent world is an invisible world. To ‘see through’ all things is the same as not to see.

## adler-poets-and-progress
author: Mortimer Adler
source: The Syntopicon
url: ./reading/items/syntopicon.html
drop_cap: t-p06

> The philosophers and scientists frequently feel assured that they can improve upon their predecessors. The poets, for the most part, wish only to do as well.

## adler-knowledge-and-wisdom
author: Mortimer Adler
source: The Syntopicon
url: ./reading/items/syntopicon.html
drop_cap: w-p05

> We believe that, with the centuries, knowledge can be steadily increased and learning advanced, but we do not suppose that the same progress can be achieved in wisdom. The individual may grow in wisdom. The race does not seem to.
