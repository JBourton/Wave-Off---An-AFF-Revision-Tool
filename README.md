# Wave Off

Wave Off is a revision app for the British Skydiving AFF ground school & Level 1, built for my course at Sky High Skydiving in Peterlee. It's a single `index.html` with the fonts & photos embedded, so it works offline once it has loaded.

The content follows the ground school topics in the Operations Manual, then the AFF levels, malfunctions, canopy flight, landings & kit. I revise with section quizzes, a 2-minute drill, a malfunction spotter, a timed handle drill & a mock written exam. Wherever it disagrees with my instructors or the Operations Manual, they win.

## Hosting on GitHub Pages

Create a public repository & upload `index.html` to the root. In Settings, open Pages, choose Deploy from a branch, select `main` & `/ (root)` and save. The site goes live at `https://<username>.github.io/<repo>/` after a minute or 2.

## Saving scores

Scores save to the browser's localStorage, so they stay on 1 device. Settings exports them as a `.txt` backup & imports it again elsewhere. Safari clears a site's storage after a week of use without a visit, so on an iPhone the page needs adding to the Home Screen, which is exempt.

I avoided writing scores to a file in the repo because a static page can only do that with a GitHub token embedded in it, & anyone could copy the token from the page source.

## Syncing with Neon

For 2 devices, `api/progress.js` stores the same data in a Neon table. A browser can't keep a database password safe, so a small function sits between the page & the database, & Vercel's free tier runs it. The app works the same with sync switched off.

1. In Neon, create a project & copy the connection string from the Connect button.
2. Push this repository to GitHub, import it in Vercel & leave the framework preset on Other.
3. Add `DATABASE_URL` (the connection string) & `SYNC_TOKEN` (a long random passphrase) as environment variables, then deploy.
4. Open the Vercel URL, go to Settings, enter the passphrase under Sync & press Save and test.

The function creates its own table on the first request. The newest save wins, which suits 1 person using 1 device at a time. Neon's free tier suspends an idle database, so the 1st sync after a quiet spell can take a moment longer. Sync only works from the Vercel URL, because the function lives there.

## Drop zone settings

British Skydiving leaves the malfunction drill wording to each Chief Instructor, & I couldn't find Sky High's drill or decision height published anywhere. Settings therefore starts with a common drill & no decision height, & holds the real ones once I have them.

## Sources

- British Skydiving Operations Manual, June 2026 (Amendment 2/26)
- British Skydiving Accelerated Free Fall Manual, September 2025
- British Skydiving Canopy Training Manual, Student CT, CT1 & CT2
- British Skydiving Forms 273 & 286, & the Safety and Training Committee minutes of 30 July 2026
- Sky-High Skydiving's Learn to Skydive page
- USPA Skydiver's Information Manual, as an independent cross-check with its US numbers flagged in the app

Photos come from Wikimedia Commons under public domain or Creative Commons licences & are only resized. Links & credits are on the in-app Sources & credits page.
