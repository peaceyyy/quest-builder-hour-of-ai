# Hour of AI | Quest Builder

This repository publishes the learner deck and facilitator reference for the DEVCON Kids Cebu and USC CISCO Quest Builder workshop. Open the [workshop homepage](https://peaceyyy.github.io/quest-builder-hour-of-ai/).

To present from the site, open a deck and choose **Presenter mode** from the **Present** menu, or press `P`. Share the audience window.

To use private speaker notes, run `bun scripts/export-presenter-notes.ts` in the original OpenSlide workspace. In the hosted Presenter View, click **Load private notes** and select `.private-presenter/quest-builder.presenter-notes.json` from that workspace. The presenter window reconnects after loading the file. Notes are read in the browser and kept in that presenter tab's session storage. Use **Remove notes** to clear them. Keep the notes file off GitHub and out of shared folders.

Commit public slide and image updates under `slides/quest-builder-hour-of-ai/` or `slides/quest-builder-hour-of-ai-reference/`, then push to `main`. GitHub Actions rebuilds and publishes the site. Edit `site/index.html` to update the homepage. Keep presenter notes, volunteer orientation, and the teacher reporting and raffle slide in the original OpenSlide workspace.

The vendored OpenSlide package is the MIT-licensed build from [upstream commit `04e04339`](https://github.com/open-slide/open-slide/commit/04e0433915d47d7f5809454640959294b9fbe27f).
