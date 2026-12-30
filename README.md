# Chinmay Pethe, portfolio

Live at https://chinmaypethe2710.github.io

## Edit it from any browser

1. Open `src/data.mjs`. It holds the projects (`tapes`) and the jobs (`jobs`).
2. Click the pencil, change the words between the quotes, and choose **Commit changes**.
3. Wait a minute or two. The site rebuilds and publishes itself. The **Actions** tab shows a red cross if something went wrong.

An apostrophe inside the quotes needs a backslash before it, like `don\'t`.

The headings and text around the projects are in `build.mjs`. Colours and layout are in `docs/assets/style.css`, and the 3D room is in `docs/assets/room.js`. Don't edit the `.html` files in `docs`: they are rewritten on every build.

## Build it on a computer

`node build.mjs` writes the pages to `docs/`. There is nothing to install except Node.
