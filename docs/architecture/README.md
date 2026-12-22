# Architecture index

Read this index, then only the topic file the task needs. One topic per file; rules in `docs/meta/authoring.md` section 4.

Small static site, so everything fits here:

- `index.html`: page shell (sign, empty lists, footer).
- `assets/projects.js`: the only place projects, tools and device labels are defined.
- `assets/board.js`: pure functions that turn that data into HTML strings (escaped); tested in `tests/board.test.mjs`.
- `assets/main.js`: mounts the rendered lists into the page.
- `assets/style.css`, `assets/fonts/`: look and self-hosted fonts (SIL OFL, from Google Fonts).
- `assets/shots/`: one small grayscale screenshot (320×180 WebP) per notice, named after its id; a test checks each exists.
- `.nojekyll`: Pages serves files as they are.
