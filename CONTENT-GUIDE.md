# Content Guide — how to edit this website

You do **not** need to know how to code to update this site. Almost everything you'd
ever want to change lives in one file:

```
assets/data/content.js
```

Open it in any plain-text editor (VS Code, Notepad++, TextEdit in plain-text mode,
or straight in GitHub's web editor). Save, refresh the page in your browser, done.

---

## The three rules

1. **Keep the quotes.** Text always sits inside `"double quotes"`.
2. **Keep the commas.** Every item in a list ends with a `,` — except, optionally, the last one.
3. **Keep the brackets balanced.** `[ ... ]` is a list. `{ ... }` is one item inside a list.

If the page goes blank or a section disappears after an edit, you deleted a quote,
comma or bracket. Undo your change (Ctrl+Z / Cmd+Z), save, refresh.

> Tip: press **F12** in the browser and open the **Console** tab. If something is broken,
> the red error message names the line number in `content.js`.

---

## 1. Add a project

Find the `projects: [` list. Paste this block anywhere inside it (the order in the file
is the order on the page):

```js
    {
      title: "My new project",
      org: "Tetra Pak",              // company, "College", or "Personal"
      year: "2026",
      category: "Enterprise",        // must be exactly: Enterprise | Automation | Personal
      description: "One or two sentences about what it does and why it mattered.",
      schematic: ["SAP ECC", "PI/PO", "Bank endpoint"], // optional flow strip on the card
      caseStudy: {                    // optional "Read the trace" drawer
        problem: "What was broken or needed.",
        action: "What you did about it.",
        result: "What changed afterwards."
      },
      tags: ["SAP CPI", "Groovy"],   // small chips under the description
      link: ""                       // full https:// URL, or leave "" for no link
    },
```

- `category` **must** be one of `Enterprise`, `Automation`, `Personal`.
  Those are the filter buttons, and the counts update automatically.
- `schematic` and `caseStudy` are optional. Leave them out (or delete the lines) and
  the card simply shows its description and tags, like the personal projects do.
  Keep each `schematic` entry short (2–5 words) so the flow strip wraps nicely on phones.
- If you invent a new category name, add it in `assets/js/main.js` where it says
  `categories: ["Enterprise", "Automation", "Personal"]` — otherwise the card will
  only show under **All**.

### Edit a project

Change the text inside the quotes. Nothing else to do.

### Remove a project

Delete the whole block from the opening `{` to the closing `},` including the comma.

---

## 2. Add a certification

Find `certifications: [` and paste:

```js
    { name: "Certification name", issuer: "Who issued it", category: "Cloud", link: "assets/img/certificates/file.pdf" },
```

`category` must be exactly one of: `SAP` (red), `Cloud`, `Security`, `Linux`, `Other`.
The filter buttons and their counts update themselves. For an external badge (like
Credly), paste the full `https://...` link instead of a local PDF path.

The **Badge Hunt** mini game at the bottom of the Certifications section builds its
five questions automatically from this same list — no extra editing needed. Add,
remove or rename a certification and the game picks it up on the next page load.
Keep at least four entries so the multiple-choice options stay varied.

---

## 2b. Trace lab (hero → bank path)

The interactive "Follow a packet. Or break it." panel is driven by the `trace:` block
in `content.js`:

```js
  trace: {
    packet: "INVOICE → PAIN.002 ACK",
    hops: [ { id, label, role, ok, note }, ... ],   // how packet inspection + "Run trace" narrates each hop
    failures: [ { hop, code, message, fix }, ... ]   // what "Break it" injects; hop must match a hop id
  },
```

- `hops` should stay in order — the packet animates left to right (top to bottom on phones).
- Each failure's `hop` must be the `id` of one of the hops above (for example `as2`).
- Pressing **Run trace** after a failure replays the path with "Fix applied" at the top.
- Keep `label` short; the card is narrow on mobile.

---

## 2c. Impact ledger and "On the bench"

- **Impact ledger** (the four numbers under the hero) lives in `profile.stats`:
  `{ value: 900, suffix: "+", label: "Stuck bank files cleared", note: "..." }`.
  `value` animates up from zero; `suffix` is appended as-is (use `""` for none).
  `note` is optional.
- **On the bench** entries live in the `bench: [ ... ]` list under Interests:
  `{ period, tag, accent, title, detail }`. `accent` can be `lime`, `amber`, `cyan`
  or `red` — it only changes the colour of the period label.

---

## 3. Change contact info

In the `profile:` block near the top of `content.js`:

```js
    email: "tejas.p.bhagat@gmail.com",
    location: "Pimple Saudagar, Pune, Maharashtra 411027, India",
    locationShort: "Pune, Maharashtra, India",
```

Changing `email` updates the email card, the footer link **and** the contact form's
mailto target. The phone number was intentionally removed from the public site.

Social links live just below in the `links:` block:

```js
  links: {
    github: "https://github.com/TejasPBhagat/",
    linkedin: "https://www.linkedin.com/in/tejas-prashant-bhagat/",
    instagram: "https://www.instagram.com/_tejasb13_/",
    ...
  },
```

> The email address is also written once in `index.html` inside the JSON-LD block
> (the search-engine data near the top). Update it there too if it changes.

---

## 4. Swap the photo

1. Save your new photo as `assets/img/me.jpg` (overwrite the existing file).
2. Portrait orientation works best — roughly 3:4, e.g. 900 × 1150 pixels or larger.
3. If you use a different filename, update this line in `content.js`:

```js
    photo: "assets/img/me.jpg",
    photoAlt: "Black-and-white portrait of Tejas Bhagat ...",
```

Always keep `photoAlt` describing the image — screen readers and search engines read it.
The frame crops to fill, so the image is never stretched. To shift the crop up or down,
edit `object-position: 50% 22%;` in `assets/css/style.css` (search for `.portrait__frame img`).

---

## 5. Other quick edits

| What | Where |
| --- | --- |
| Hero rotating words | `profile.rotatingWords` in `content.js` |
| The four hero impact numbers | `profile.stats` in `content.js` (see §2c) |
| Trace lab hops / failures | `trace` in `content.js` (see §2b) |
| "On the bench" log | `bench: [ ... ]` in `content.js` (see §2c) |
| Job history | `experience: [ ... ]` in `content.js` — set `featured: true` for a heavier card |
| Skill chips | `skills: [ ... ]` in `content.js` |
| The four obsessions | `interests: [ ... ]` — `icon` must be `terminal`, `cloud`, `chip` or `gamepad` |
| Education | `education: [ ... ]` in `content.js` |
| Hero paragraph, About paragraphs, section headlines | `index.html` (plain sentences, easy to spot) |
| Page title / description for Google | the `<title>` and `<meta name="description">` lines in `index.html` |

---

## 6. Preview locally before publishing

From the project folder, in a terminal:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser. Press `Ctrl+C` in the terminal to stop.
(Opening `index.html` by double-clicking also mostly works, but a local server matches
the real thing.)

---

## 7. Re-deploy to GitHub Pages

**One-time setup**

1. Create a repository on GitHub — e.g. `TejasPBhagat/tejaspbhagat.github.io`.
2. In the project folder:

   ```bash
   git init
   git add .
   git commit -m "Portfolio v2"
   git branch -M main
   git remote add origin https://github.com/TejasPBhagat/tejaspbhagat.github.io.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
4. Wait ~1 minute. The site is live at `https://tejaspbhagat.github.io/`.

**Every update after that**

```bash
git add .
git commit -m "Added a new project"
git push
```

GitHub Pages rebuilds automatically within a minute or two. If you don't see the change,
do a hard refresh (Ctrl+Shift+R / Cmd+Shift+R) — the browser caches CSS and JS.

> If the repo is named something other than `<username>.github.io`, the site lives at
> `https://<username>.github.io/<repo-name>/`. That works fine — every path in this
> project is relative.
