# Design exploration

Not part of the build — nothing here is imported by `src/` or served from `public/`.

## `logo-concepts/`

> **Chosen: 01 Refined Grid.** It is live in `src/components/Logo.tsx`,
> which is the authoritative artwork. The files here are the original
> concept drawings and are kept only as a record of what was considered —
> edit the component, not these.

Ten logo directions for Shoebox Investments, drawn to the brand palette
(forest `#1a3929`, champagne `#c4a25a`, cream `#faf8f2`).

Open `logo-concepts/index.html` in a browser to see all ten side by side,
each with the mark at 16 / 24 / 40px and reversed on forest.

Three files per concept:

| File | Use |
| --- | --- |
| `NN-name.svg` | full lockup, for light backgrounds |
| `NN-name-reversed.svg` | full lockup, for the forest footer and dark surfaces |
| `NN-name-mark.svg` | mark alone, 72×72, for avatars and app icons |

### If one of the others is ever picked

The wordmark in these concept files is live `<text>` referencing
`Source Serif 4`. That is fine for review, but a production logo must
have the text converted to outlined paths — otherwise it renders in a
fallback serif on any machine without the webfont. That was the bug in
the pre-2026 logo: it asked for Georgia, which most Linux and Android
machines do not have, so the wordmark changed shape per platform.

`logo/build-logo.mjs` does that conversion. Point it at different text,
sizes or tracking and it rewrites the paths in `Logo.tsx`.

## `logo/`

`build-logo.mjs` regenerates the outlined wordmark paths in
`src/components/Logo.tsx`. The committed component already contains its
output, so a normal build never runs it. Only needed if the wording,
size or tracking of the lockup changes:

```
npm i --no-save opentype.js
node design/logo/build-logo.mjs
```

It downloads the two static TTFs it needs into `design/logo/.fonts/`
(gitignored) and is idempotent — running it against an unchanged lockup
reports "no change" and writes nothing.
