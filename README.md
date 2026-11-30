# Animal Toothbrush

A one-page web app (in Hebrew) for getting a toddler to brush: every day it picks an animal, so you can say
"בוא נצחצח שיניים כמו אריה!" ("let's brush our teeth like a lion!").

The spoken lines use the phone's Hebrew voice (built in on iPhone; on Android it comes from Google's
text-to-speech, which may need the Hebrew voice downloaded).

## How it works

- **Tap the "?" circle** to reveal today's animal. The phone reads it out loud ("Let's brush our teeth like a lion! Open your mouth super wide and ROAR!").
- **Tap the animal again** and it makes its sound.
- **Brush 2 min** starts a 2-minute timer. The animal turns to face you (a drawn face, not the emoji), opens its mouth wide, and arrows point at the teeth to brush now while those teeth light up: top, bottom, front, then back, 30 seconds each, with spoken cues. A ring around it fills up as time passes. The screen stays on while it runs. Finishing earns a star.
- **This week** shows the last 7 animals and the stars earned each day (saved on that device only).
- **Not this one?** picks a different animal if today's doesn't land.

The animal is chosen from the date, so it stays the same all day and is the same on every phone.
All 38 animals appear once before any repeats, and the same animal never shows up two days in a row.

## Use it on your phone

It's a single file, `index.html`, with no build step. To host it for free with GitHub Pages:

1. On GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
3. After a minute it's live at `https://itaigree.github.io/Animalstoothbrush/`.
4. Open that link on your phone and use **Add to Home Screen** so it opens like an app.

## Changing the animals

Edit the `A` list near the top of the `<script>` in `index.html`. Each line is
`[emoji, name, sound, what to do, colour]`. Adding or removing animals reshuffles the calendar.
