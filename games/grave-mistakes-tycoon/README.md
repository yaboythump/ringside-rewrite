# Grave Mistakes Tycoon

An idle tycoon about running Great-Uncle Mort's funeral home, starring the cast of
[Grave Mistakes](../funeral-home-ds). It is one offline HTML page with no network requests.

## How it plays

- **Seven floors.** Front desk, prep room, casket showroom, chapel, gift shop, hearse garage, graveyard.
  Guests ride down floor by floor, and each floor charges a fee.
- **Bottlenecks.** A floor holds five waiting guests. When it is full it turns red, and Vivian takes the rest.
- **Staff.** A floor works when tapped until you hire its worker. Staffed floors run alone, and earn while
  you are away (up to 8 hours, or 24 with Night shift).
- **Milestones.** Levels 10, 25, 50, 75, 100 and so on raise fees 1.5x and speed 1.25x, and furnish the room.
- **Disasters.** Once the chapel is open, a service goes wrong every couple of minutes. The right fix pays a tip.
- **Uncle Mort** floats past. Tap him for 2x earnings or cash.
- **Moving.** Earn enough in a building to move to the next of five. You start over with doubled fees and
  permanent halos (+10% each).

## Files

| File | What it is |
|---|---|
| `engine.js` | Rules, prices and goals. No page code, so tests can run it directly |
| `art.js` | Everything drawn on canvas: rooms, people, street, portraits |
| `ui.js` | Buttons, story, disasters, sound, saving |
| `style.css`, `src.html` | Layout, including the side-by-side view for unfolded and landscape screens |
| `fonts/` | Lilita One and Nunito (SIL Open Font License) |

## Build and test

```sh
python3 build.py              # writes ../grave-mistakes-tycoon.html
node tests/balance.mjs -v     # checks the rules and plays through with a bot; -v prints its timeline
node tests/smoke.mjs shots/   # plays the built page in Chromium (needs Playwright); the folder is optional
```

To change the pacing, edit the tables at the top of `engine.js` and rerun `balance.mjs`.

## iPhone app (TestFlight)

`ios/` wraps the built page. The app keeps the save itself, so it survives WebKit storage resets, and adds
haptics. It respects the silent switch and does not stop your music. Bundle ID
`com.ctnetworkstudios.gravetycoon`, using the shared `ringside-testflight` secrets.

The **Grave Tycoon TestFlight** workflow tests and launches the app in a simulator on `claude/**` branches.
On `main` it also signs, uploads and confirms the build. Two one-time steps have to be
done by hand first, because the API key may not create app IDs (Apple answers HTTP 403):

1. At developer.apple.com, **Certificates, Identifiers & Profiles, Identifiers, +, App IDs, App**: register
   the explicit bundle ID above. No capabilities are needed.
2. In App Store Connect, **Apps, +, New App**, iOS, with that bundle ID.

`tools/make_icon.mjs` redraws the app icon.

The wrapper provides `window.GraveNative` (`getItem`, `setItem`, `post`). Save keys are `gmt_save` and `gmt_sound`.

All characters are fictional.
