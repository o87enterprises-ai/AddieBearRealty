# Listing tour template (test)

A data-driven listing page: **overview → floor plan → room photos**, plus optional links to a 3D walkthrough or a
hosted 3D scan. Everything about the property lives in `listing.json`; `template.js` / `template.css` never change
per listing. This folder is a validity test of the template using the 11490 SW Crown Dr #2 listing.

Run: `python3 -m http.server` from the repo root, then open `http://localhost:8000/template/`.
Use `?data=other.json` to load a different listing file.

## listing.json

| Key | Notes |
|---|---|
| `agent`, `property`, `theme.accent` | Header, overview card, brand colour |
| `hero` | Exterior photo for the overview |
| `plan.image` | Floor plan image. `plan.mask[]` = `{x,y,w,h}` percent rects painted white to hide artifacts baked into the image |
| `rooms[]` | `{id, name, size, plan:{x,y}\|null, photos:[{src,caption}]}`. `x`/`y` are **percent of the plan image**. `plan: null` = no hotspot (patio, grounds) but still listed |
| `tour.type` | `rooms` (this viewer), `walkthrough`, or `embed` |
| `tour.walkthroughUrl` | Shows a "3D Walkthrough" button (here: the existing `tour.html`) |
| `tour.embedUrl` | Shows a "3D Scan" button that opens the URL (Matterport, etc.) in a full-screen frame |

## Validation

On load the page checks the JSON (required fields, duplicate room ids, hotspot ranges, tour settings) and that every
image loads. A red box lists problems; a green pill means the listing is valid.

## New listing checklist

1. Copy `listing.json`; replace photos and the plan image.
2. Open the plan image and set each room's `plan.x` / `plan.y` (percent from the top-left).
3. Add `plan.mask` rects only if the plan image has stray UI artifacts.
4. Load the page; fix whatever the validator reports.
