# Animal Toothbrush

A one-page web app (in Hebrew) for getting a toddler to brush: every day it picks an animal, so you can say
"בוא נצחצח שיניים כמו אריה!" ("let's brush our teeth like a lion!").

The spoken lines use the phone's Hebrew voice (built in on iPhone; on Android it comes from Google's
text-to-speech, which may need the Hebrew voice downloaded; the app shows how).

## How it works

- **Tap the "?" circle** to reveal today's animal. The phone reads it out loud ("Let's brush our teeth like a lion! Open your mouth super wide and ROAR!").
- **Tap the animal again** and it makes its sound. While brushing it also wriggles, and it leaves the sound out as long as an instruction is being read.
- **Brush 2 min** starts the brushing. The animal turns to face you (a drawn face, not the emoji) and goes through four stages, 30 seconds each, with spoken cues: top teeth with the mouth open, bottom teeth with the mouth open, then top and bottom teeth with the mouth closed in a big grin. An arrow points at the teeth to brush and they light up. Every ten seconds they move along the row (one side, the front, the other side), and the animal makes its sound and says where to brush now ("ROAR! Now the front!"). The last stage ends with a short count: "a little more! three, two, one!". A ring around the animal fills up as time passes, and the screen stays on until the end (but not during a pause). The date and the action line step aside, so the instruction and the time left are large enough to read from arm's length. Finishing earns a star: the animal shuts its mouth in a shining grin and gets a big gold star, which then lands in today's place in the week strip (or fades, when the strip is below the screen), and after about five seconds the buttons are back. While brushing:
  - **הבא** (the big button) skips to the next stage as soon as you're done with one. It takes a tap only after ten seconds in a stage, so that a child poking the screen doesn't end the brushing; it fills up until then, and shakes if it's pressed too early. A stage you've gone back to needs no second wait.
  - **אחורה** goes back one stage and starts it again.
  - **⏸ and the time left** pauses: the clock, ring and voice stop. While paused, the big button reads **ממשיכים** and goes on from the same second (so does the small ▶), and **יציאה מהצחצוח** ends the brushing without a star.
  - **מההתחלה** starts the 2 minutes over from the first stage.
  - Leaving the app (a call, a message, a locked phone) pauses the brushing too, and so does opening the voice check. It stays paused until you go on.
  - A brushing you left waits ten minutes: come back by then and it's there, paused, with the same animal, stage and time. After that it's over, without a star. This also holds when the app was closed or reloaded in the middle, as long as it's opened again on the same day (the brushing is kept on that device only). With the app open in two windows, the brushing goes on in the one opened last.
- The voice reads פה (mouth) as "peh", not "poh": the spoken lines get the word with niqqud (פֶּה), while the screen shows it as usual.
- **This week** shows the last 7 animals and the stars earned each day (saved on that device only).
- **Not this one?** picks a different animal if today's doesn't land. On that phone it stays the day's animal, in the week strip too.
- If the phone has no Hebrew voice, or a line fails or doesn't start within four seconds, a button under the animal says so (**לא נמצא קול בעברית. מה עושים?** or **נראה שהקול לא עובד. מה עושים?**) and opens the voice check with the answer in it. Once it has been pressed it doesn't come back until the app is opened again, and it never shows while brushing or in the finish. After a line that failed it goes away by itself when a line does start; when the Hebrew voice is missing it stays until one turns up, even if the phone reads the line in another voice. It can't notice a muted phone.
- **הקול לא עובד? לבדיקה** (under the week strip) opens a voice check: it reads a test line in Hebrew or English and shows what the phone's speech engine reports, then says what to do (sound muted, Hebrew voice missing, or speech stuck). For a missing Hebrew voice it lists the steps for the phone at hand, iPhone or Android. **העתקת הפרטים** copies the details so you can paste them into a message.

The animal is chosen from the date, so it stays the same all day and is the same on every phone (unless it was swapped there).
All 38 animals appear once before any repeats, and the same animal never shows up two days in a row.

## Use it on your phone

It's a PWA (installable web app) with no build step: `index.html` is the whole app, `manifest.webmanifest`
and the `icon-*.png` files make it installable, and `sw.js` makes it open offline. To host it for free with GitHub Pages:

1. On GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
3. After a minute it's live at `https://itaigree.github.io/Animalstoothbrush/`.
4. Install it on the phone:
   - **iPhone:** open the link in Safari → Share → **Add to Home Screen**.
   - **Android:** open it in Chrome → **Install app** (or ⋮ → **Add to Home screen**).

It then opens full screen from its lion icon and works without internet.

**Updates:** anything merged to `main` goes live in a minute or two. The installed app shows the new version
the second time it's opened after that (the first open fetches it in the background). If you change which files
the app needs, bump `CACHE` in `sw.js` (e.g. to `brush-v3`) so old copies are cleared.

## Visit count

The published app counts visits with [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/): free, no
cookies, nothing stored on the device. It uses the Cloudflare site registered for `itaigree.github.io`, which all the
apps on that address share; Cloudflare tells them apart by path (`/Animalstoothbrush/`). Each visit sends the page
address, the referrer, the browser and device and the load timings, and nothing about the animals or the stars.

The token is at the bottom of `index.html` (it isn't a secret). To turn the count off, set it to `''`. Opening the file
on a computer isn't counted, and neither is opening the app offline.

## Changing the animals

Edit the `A` list near the top of the `<script>` in `index.html`. Each line is
`[emoji, name, sound, what to do, colour, look]` (the comment above the list explains the look). Adding or removing
animals reshuffles the calendar. The sound is also said while brushing, right before "now the front!", so don't use a
direction like "up!".
