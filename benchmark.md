# ZenithW Web 18.1 — Initial load performance

December 17, 2026 · [Baseline revision](https://github.com/boranseasonnew/zenithw/commit/e7e9e2ac36b44ad56c36df49cd3acbb0c0916ec8) · English homepage (`/`)

Under simulated mobile 4G conditions, the first content appeared **664 ms** earlier and the largest content appeared **716 ms** earlier. Initial data transfer decreased by **288,306 bytes (37.4%)** in both profiles.

The most consistent improvement was in data transfer. Timing ranges overlap, and the slowest mobile LCP measurement was recorded on the optimized version (5.068 s). Medians from three runs do not guarantee the same speedup on the live site.

## Before and after

| Metric | Before | After | Median change |
|---|---:|---:|---:|
| Mobile FCP | 2.732 s | 2.068 s | −24.3% |
| Mobile LCP | 3.832 s | 3.116 s | −18.7% |
| Desktop FCP | 0.300 s | 0.296 s | −1.3% |
| Desktop LCP | 0.632 s | 0.496 s | −21.5% |
| HTTP requests | 27 | 26 | −1 request |
| Transferred data | 770,995 B | 482,689 B | −37.4% |

## Separate effects of the logo and language bundle

Cells show the median and the minimum–maximum range in brackets. Request counts and byte totals were identical across all three runs for each row.

| Profile | Change | FCP (ms) | LCP (ms) | CLS | Requests | Bytes |
|---|---|---:|---:|---:|---:|---:|
| Mobile | Before | 2732 [2524–3176] | 3832 [3420–4060] | 0.001821 [0.001307–0.001821] | 27 | 770,995 |
| Mobile | Logo only | 2656 [1576–2832] | 3756 [2908–4880] | 0.001627 [0.001307–0.001821] | 26 | 674,304 |
| Mobile | Logo + language bundle | 2068 [1832–3432] | 3116 [3004–5068] | 0 [0–0.000547] | 26 | 482,689 |
| Desktop | Before | 300 [208–364] | 632 [492–1016] | 0.000386 [0.000270–0.003992] | 27 | 770,995 |
| Desktop | Logo only | 248 [216–324] | 652 [588–748] | 0.003992 [0.000386–0.003992] | 26 | 674,304 |
| Desktop | Logo + language bundle | 296 [268–460] | 496 [452–808] | 0.000270 [0.000270–0.000270] | 26 | 482,689 |

FCP measures when the first content appears, and LCP measures when the largest content element appears. CLS is a unitless score for unexpected layout shifts. Lower values are better for all three metrics.

### Findings

- **Logo** — The lavender theme hides the old image. The 512×512 PNG (96,566 B) was converted to lossless WebP (30,670 B). Deferring the hidden image prevented both files from being requested on initial load. Total transfer decreased by 96,691 B. The menu SVG was retained.
- **Language bundle** — Translations needed by the homepage and download panels were packaged separately. Total transfer decreased by a further 191,615 B compared with the logo-only change. This step did not change the request count.
- **Fonts** — In 17 of 18 measurements, the LCP element was the `.zenith-mark` text rendered using Archivo. In one mobile measurement, the element's class was empty. In a separate experiment, preloading Archivo Latin increased median mobile FCP from 1.708 s to 2.088 s. Deferring Geist Mono saved approximately 72 kB but caused a layout shift of about 5 px in the services panel. Both changes were excluded from the final version.

## Measurement methodology

- Microsoft Edge Chromium 159.0.4402.55, Playwright Core and a local HTTP server were used. Text files were gzip-compressed.
- The mobile profile used a 390 × 844 viewport, DPR 2, 120 ms latency, 1.6 Mbps download, 0.8 Mbps upload and 4× CPU slowdown. The desktop profile used a 1440 × 900 viewport and DPR 1 without network or CPU throttling.
- A new browser context was created for each load, with HTTP caching disabled. Version order changed in each round. After excluding warm-up runs, 18 measurements were evaluated: 2 profiles × 3 versions × 3 repetitions.
- Recording ended 1,450 ms after the page, language bundle and fonts were ready. HTTP requests included the favicon. Transfer size is the sum of `Network.loadingFinished.encodedDataLength` values from the DevTools protocol.

### Limitations of comparison with the live site

A previous live measurement from a single cloud location recorded mobile FCP of 4.12 s and LCP of 4.81 s. Desktop values were 2.91 s and 3.00 s respectively. The local test does not include CDN, TLS or remote connection setup. Percentages were calculated only from measurements under identical local conditions. Neither the live measurement nor the local experiment provides real-user data.

## Individual measurements

Versions were run in a different order in each round. Rows marked "Logo + language bundle" represent the version prepared for release. To reproduce the comparison, run the baseline commit and the version containing these changes in separate directories using the same HTTP server and profiles described above. Record three cold loads after one warm-up run per profile.

| Profile | Run | Version | FCP (ms) | LCP (ms) | CLS | Requests | Bytes |
|---|---:|---|---:|---:|---:|---:|---:|
| Desktop | 1 | Before | 208 | 492 | 0.000386 | 27 | 770995 |
| Desktop | 1 | Logo only | 216 | 652 | 0.003992 | 26 | 674304 |
| Desktop | 1 | Logo + language bundle | 296 | 496 | 0.000270 | 26 | 482689 |
| Mobile | 1 | Before | 2524 | 3420 | 0.001821 | 27 | 770995 |
| Mobile | 1 | Logo only | 2832 | 4880 | 0.001307 | 26 | 674304 |
| Mobile | 1 | Logo + language bundle | 1832 | 3116 | 0.000547 | 26 | 482689 |
| Desktop | 2 | Logo only | 324 | 588 | 0.000386 | 26 | 674304 |
| Desktop | 2 | Logo + language bundle | 460 | 808 | 0.000270 | 26 | 482689 |
| Desktop | 2 | Before | 300 | 632 | 0.000270 | 27 | 770995 |
| Mobile | 2 | Logo only | 1576 | 2908 | 0.001821 | 26 | 674304 |
| Mobile | 2 | Logo + language bundle | 2068 | 3004 | 0.000000 | 26 | 482689 |
| Mobile | 2 | Before | 3176 | 4060 | 0.001307 | 27 | 770995 |
| Desktop | 3 | Logo + language bundle | 268 | 452 | 0.000270 | 26 | 482689 |
| Desktop | 3 | Before | 364 | 1016 | 0.003992 | 27 | 770995 |
| Desktop | 3 | Logo only | 248 | 748 | 0.003992 | 26 | 674304 |
| Mobile | 3 | Logo + language bundle | 3432 | 5068 | 0.000000 | 26 | 482689 |
| Mobile | 3 | Before | 2732 | 3832 | 0.001821 | 27 | 770995 |
| Mobile | 3 | Logo only | 2656 | 3756 | 0.001627 | 26 | 674304 |
