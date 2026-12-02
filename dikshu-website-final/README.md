# A Little World for Dikshu ♡

A responsive, interactive, pastel scrapbook website built from the selected photographs in the supplied 20-page PDF and the two separately supplied drawings.

## Run locally

This is a static site. Open `index.html` in a browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy

The simplest deployment is Netlify or Vercel:

1. Create a private GitHub repository and upload the contents of this folder.
2. Import that repository into Netlify (or Vercel).
3. Set the publish/output directory to `.` and leave the build command empty.
4. Deploy; the host will provide a shareable HTTPS URL.

## Important password/privacy note

The requested password `221010` is implemented as a front-end entrance screen. This is a presentation gate only, **not genuine privacy**: anyone who can inspect the site files or asset URLs can bypass it. Do not put sensitive/private material on this static version. For real privacy, add server-side authentication and serve the photos through authenticated routes/storage before sharing the site. The date-like password may also be guessable by someone who knows its significance.

## Included media selection

- Main gallery: PDF pages 1, 2, 3, 8, 9, 12, 16 and 17.
- Childhood gallery: PDF pages 13, 15 and 18.
- Shared photographs: PDF pages 5 and 20 were curated as the two-person memory set; the duplicate alternate crop on page 19 was not repeated.
- Drawings: the two separately uploaded drawings are displayed in their own section.

The original letter is reproduced in full. Music buttons open YouTube search results for the requested track names; they do not claim to autoplay or embed audio.

## Photo categorisation correction
The childhood section uses PDF pages 12, 14, and 17 (the three childhood photographs). The grown-up gallery uses selected recent portraits, including PDF page 18. Shared photographs remain separate, and the two drawings remain in their own section.
