# Design exploration

Not part of the build — nothing here is imported by `src/` or served from `public/`.

## `logo-concepts/`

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

### Before any of these ships

The wordmark is live text referencing `Source Serif 4`. That is fine for
review, but a production logo must have the text converted to outlined
paths — otherwise it renders in a fallback serif on any machine without
the webfont, which is exactly the bug in the current logo (it asks for
Georgia and gets whatever the OS has).
