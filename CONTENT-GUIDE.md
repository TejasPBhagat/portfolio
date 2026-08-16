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
      tags: ["SAP CPI", "Groovy"],   // small chips under the description
      link: ""                       // full https:// URL, or leave "" for no link
    },
```

- `category` **must** be one of `Enterprise`, `Automation`, `Personal`.
  Those are the filter buttons, and the counts update automatically.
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
    { name: "Certification name", issuer: "Who issued it", category: "Cloud", link: "" },
```

`category` must be exactly one of: `Cloud`, `Security`, `Linux`, `Other`.
The filter buttons and their counts update themselves.

---

## 3. Change contact info

In the `profile:` block near the top of `content.js`:

```js
    email: "tejas.p.bhagat@gmail.com",
    phone: "+91 9096277960",
    location: "Pimple Saudagar, Pune, Maharashtra 411027, India",
    locationShort: "Pune, Maharashtra, India",
```

Changing `email` updates the email card, the footer link **and** the contact form's
mailto target. Changing `phone` updates the phone card and its tap-to-call link.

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
| The three hero numbers | `profile.stats` in `content.js` |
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
