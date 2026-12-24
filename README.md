# Jiale Sun

Open index.html in a browser. No build step or server is required.

- Edit the introduction, social links, research and contact details in index.html.
- Edit the papers array in site.js. The first three entries appear on the homepage. Append * to each equal contributor’s name.
- Replace portrait.jpg with a square photograph. Adjust colors in style.css.
- The publications are a manually curated snapshot of Google Scholar with abbreviated author lists. They do not update automatically.

The layout adapts [Spencer Bryngelson’s academic website template](https://sbryngelson.github.io/academic-website-template/) as a static site. LICENSE is the upstream template license.

## Writing notes

Add each note directly below the Notes heading in index.html, newest first.
The empty message disappears automatically when the first article is added.

```html
<article>
  <time datetime="YYYY-MM-DD">Day Month Year</time>
  <h2>Note title</h2>
  <p>First paragraph.</p>
</article>
```

## Hobbies

Add an `<article>` with a heading and paragraph for each hobby below the Hobbies heading in index.html.

The Hobbies page loads the latest public PigYue upload from the
`youtube-latest` branch. GitHub Actions checks YouTube hourly and updates
only that branch. A failed refresh leaves the last successful result intact.
To refresh manually, run “Refresh latest YouTube video” under Actions.
