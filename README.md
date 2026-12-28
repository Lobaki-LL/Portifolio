# Laerte, portfolio

A static website. No build step: open `index.html` in a browser.

## Structure
    index.html          pages and text
    css/styles.css      design
    js/config.js        your links and project media (edit this first)
    js/utils.js         small shared helpers
    js/content.js       fills links and project cards
    js/bfs.js           breadth-first search demo
    js/word-model.js    next-word demo
    js/router.js        typing intro, navigation, start-up
    assets/             favicon and project screenshots

Scripts share globals, so keep their order in `index.html`.

## Deploy with GitHub Pages
1. Push these files to a repository.
2. In Settings, open Pages, choose "Deploy from a branch", then `main` and `/ (root)`.
