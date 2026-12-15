# Gyeong Taek Lee

[Academic CV](https://leegyeongtak.github.io/) hosted on GitHub Pages. The site uses plain HTML, CSS and JavaScript without a build step or external font dependencies.

- `index.html` contains the profile, navigation, research overview, appointments, education and contact details.
- `portrait.jpg` is the original photograph. CSS controls its framing.
- `data.js` contains the bibliography, projects, awards, teaching and talks.
- `script.js` renders these records and handles search, filters and navigation.
- `style.css` provides desktop, mobile and print layouts.

## Updating publications

Add entries in `JOURNAL_ARTICLES` or `CONFERENCE_PAPERS` with `year`, `title`, `authors` and `venue`. Optional fields are `detail`, `doi`, `url` and `status`. For accepted papers, replace the status with the final bibliographic details and URL when available. Working papers use a separate list of titles. Records are sorted newest first and retain their order within each list for the same year.

Only use trusted editorial content in the data file. Author strings support inline HTML for emphasis. Refresh the asset version in `index.html` when updating cached CSS or JavaScript.

## Local preview

Run `python -m http.server 8000 --bind 127.0.0.1` in this directory and open [the preview](http://127.0.0.1:8000/).
