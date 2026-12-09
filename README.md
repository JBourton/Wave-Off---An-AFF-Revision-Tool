# Wave Off

Wave Off is a single-page revision app I use to refresh my British Skydiving AFF theory & Level 1 before going back to the drop zone. Everything lives in `index.html`, including the fonts & photos, so there's no build step, no server & nothing to install. It also works offline once it's loaded, which matters on the bus.

It's a revision aid, not a manual. My instructors & the British Skydiving Operations Manual always take priority over anything in here.

## What's inside

- **The jump, top to bottom.** 7 sections ordered by altitude, from the climb down to the ground, plus kit, rules & a Level 1 walk-through. Together they map onto the 10 topics British Skydiving requires in AFF ground school.
- **2-minute drill.** 8 questions against the clock, weighted towards the ones I've got wrong before.
- **Malfunction spotter.** 16 canopies to call, using real photos where freely licensed ones exist & clearly labelled diagrams where they don't.
- **Handle drill.** I tap the steps of my malfunction drill in order, timed, with the red & silver steps coloured to match the handles.
- **Mock written exam**, flashcards for every section & a review mode that only serves up what I've got wrong.
- XP, ranks from Whuffo to A licence & a daily streak.

## Getting it live on GitHub Pages

1. Create a new **public** repository on GitHub, because Pages on a free account only works with public repos.
2. Upload `index.html` & this `README.md` with **Add file** then **Upload files**, & commit them.
3. Open **Settings** then **Pages**. Under **Build and deployment** I set the source to **Deploy from a branch**, pick the `main` branch & the `/ (root)` folder, then save.
4. After a minute or so the site appears at `https://<username>.github.io/<repo-name>/`.
5. On my phone I open that link & use **Add to Home Screen**, which makes it behave like an app.

I can also open `index.html` straight from my laptop, although scores saved that way stay with that browser & that copy of the file.

## How my scores are saved

Progress is stored in the browser's `localStorage`, which keeps it on the device between visits without needing a server. I chose this instead of writing to a `.txt` file in the repo, because a static GitHub Pages site can only write back to GitHub with an access token baked into the page, & anyone could lift that token & use it on my account.

The trade-off is that scores live in one browser on one device, & clearing site data wipes them. To get around this, the **Settings** page exports everything as a `.txt` backup (which I can commit to the repo if I want a copy there) & imports it again, including on a different device.

## Making it match my drop zone

British Skydiving's AFF Manual leaves the exact malfunction drill wording to each Chief Instructor, & landing patterns & decision heights are set locally. The app ships with a common default drill, so on day 1 I should update **Settings** with my DZ, its decision height & the exact words of its drill. The app then uses them everywhere, including the handle drill.

## Sources

Every card shows the sources it was checked against, & British Skydiving documents come first.

- British Skydiving Operations Manual, June 2026 (Amendment 2/26)
- British Skydiving Accelerated Free Fall Manual, revised September 2025
- British Skydiving Canopy Training Manual (Student CT, CT1 & CT2)
- British Skydiving Forms 273 & 286, plus the Safety & Training Committee minutes from 30 July 2026
- USPA Skydiver's Information Manual, used only as an independent cross-check. US numbers differ, so the app flags them

Full links & photo credits are on the in-app **Sources & credits** page. The photos come from Wikimedia Commons under public domain or Creative Commons licences & have only been resized.
