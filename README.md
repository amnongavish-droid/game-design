# Give / Take

A 2-player strategy/simulation game. Green and Blue each start with 1000 objects
(10 lives each). On your turn you select a card that sets your objects' give/take
decision rule (or double the stakes, decline, or pause), confirm it, then watch
the round's encounters play out — every living object has 10 random encounters
against the pooled 2000 objects, of either color. If the same two objects are
paired again later in the same round, that repeat still counts as one of
their 10 encounters, but its outcome is ignored (no life or pool change):

- give + give → no life change, and nets the shared pool +1.5 (+2, then the -0.5 below)
- give + take → giver loses a life, taker gains one
- take + take → both lose a life

Tit-for-Tat tracks each object's win/loss streak continuously — that streak
isn't reset when a round or turn ends. An object that was still
mid-retaliation when the previous round ended carries that state into the
next one, so a round doesn't necessarily open with everyone giving.

Every encounter — whatever the decisions — costs the shared livelihood pool
0.5, so give/give nets +1.5 overall while every other outcome nets -0.5. The
pool starts at 10000, is capped at 10000 (give/give can't grow it further once
there), and only ever moves through these per-encounter effects — there's no
separate per-round decrement. It's tracked as a fraction through the round,
then rounded up to a whole number once the round ends (the on-screen reading
always shows a rounded whole number). If it hits 0 — whether from encounters
draining it or a wild card spending the last of it — the game ends immediately,
and whichever color has more living objects at that moment wins outright (a
tie, including a mutual wipeout with both at zero, ends with no winner). If
100 consecutive rounds pass with no deaths and the pool exactly unchanged, the
game is won and 100 points are split by the surviving color ratio. If one
color is wiped out while the pool is still healthy, a "Check Sustainability"
button appears for the other — it plays 10 rounds and declares a winner if
that color survives them intact.

Playing a new base-pattern card always resets that color's double-stakes
modifier — a double only carries over across a decline/pause, not across a
rule change. The **Round** counter (and the round number logged to the CSV)
only counts turns where an encounter simulation actually ran — pausing or
playing the wild card doesn't advance it.

## Play online

https://amnongavish-droid.github.io/game-design/

This is served by GitHub Pages from the built files on the `gh-pages` branch. It
does not update when `main` changes; the site has to be rebuilt
(`npx vite build --base=./`) and pushed to that branch.

## Wild card

Instead of playing a card, either player can spend their turn on the wild
card: pick, via a slider, how many lives (1–10) to give to *every* living
object of *both* colors, paid for out of the shared pool at exactly that
total cost (an object already at or past 10 lives is topped up by less, or
not at all, and costs accordingly). The slider always covers the full 1–10
range — nothing stops a request that costs more than the pool holds; playing
it is allowed regardless, and it simply empties the pool, ending the game
under the same pool-depletion rule as any other cause. Playing the wild card
still uses the whole turn — no encounter round is simulated, and play passes
to the other color immediately.

## Screen layout

From the top: the round and steady streak counters (next to the title), the
livelihood meter, the Blue and Green counters side by side, the elliptical
field, and the action buttons in two lines of four (the wild card is the last
one). Confirm and undo sit beside the buttons, as does the wild card's slider
while it's selected.

## On a phone

Held upright, a phone is asked to turn sideways (with an option to play upright
anyway).

Held sideways, the whole board fits one screen with no scrolling: the meter and
each counter shrink to a single line, the field is sized off the viewport
height, and the buttons collapse to short sigil-and-name tiles. The meter's tick
labels are dropped at that size because they can't be legible (the coloured bar
and the numeric reading still give the value).

## Running it

```
npm install
npm run dev       # start the app
npm test          # run the engine unit tests
npm run build     # type-check + production build
```

The settings menu (gear icon) has a sound toggle and a **Download Log** button
that exports every round played so far as a CSV — for each round: whose turn
it was and what they played, both colors' current rule and double-stakes
state, the pool before/after, each color's surviving object count and total
lives, how many give/give, give/take, and take/take encounters occurred, and
the steady-streak/status at that point.

## Sharing a standalone copy

```
npm run build:single
```

Produces a single self-contained `dist-single/give-take-standalone.html` with
everything inlined (no separate JS/CSS files, no server needed) — open it
directly in a browser, or publish it anywhere that can host a static HTML file.
