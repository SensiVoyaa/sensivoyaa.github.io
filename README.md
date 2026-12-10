# Sensivoya

Healthcare Beyond Barriers.

## Open or deploy

- Open `dist/index.html` directly to preview the site. The planner and passport work in modern browsers without a server. Browser settings may limit local storage for files opened directly.
- For GitHub Pages, upload the **contents** of `dist` to the publishing branch’s root, including `.nojekyll`. Choose **Settings → Pages → Deploy from a branch**, then select the branch and **/(root)**. All links use relative paths and work under a repository subdirectory.
- Keep `review/` beside `dist/` in your source copy. Only the contents of `dist/` belong on a public host.
- To preview the local review copy in the website interface, open `dist/index.html` from disk and append `?review=1` to its address. `?review=1#procedures` opens the guide section. This mode loads `review/drafts.js` only from a local file URL. Under HTTP or HTTPS, the review switch has no effect.

## Editable content

Every translatable field uses an array in the order **English, Azerbaijani, Russian**. Retain stable IDs during edits. Media paths are relative to `dist/index.html`. Put approved images under `dist/assets/` and use meaningful alternative text in all three languages. Leave a slot’s `src` empty until a photograph is available.

| Change | File and identifiers |
| --- | --- |
| Hero image and caption | `dist/content/editorial.js` → `heroImage`, slot `hero-consultation` |
| Founder image and biography | `dist/content/editorial.js` → `founder`, slot `founder-portrait` |
| Clinic profiles and journey photos | `dist/content/clinics.js` → `SV.clinics` |
| Sensory map and accessibility details | `dist/content/clinics.js` → each clinic’s `sensory` and `accessibility` |
| Appointment questions and procedure names | `dist/content/procedures.js` → `SV.procedures` |
| Specialist review drafts and procedure photo slots | `review/drafts.js` → `SV.drafts` |
| Approved clinical guides and toolkit materials | `dist/content/released.js` → `SV.released` |
| Gallery, metrics and visit preferences | `dist/content/editorial.js` → `gallery`, `metrics`, `preferences` |
| Navigation, controls, statuses and disclaimer | `dist/content/translations.js` → `SV.ui` |

For a future edit, name the relevant section or slot. For example, “Replace `founder-portrait` with this uploaded photograph, keep the photograph authentic and leave the biography unchanged.”

## Clinic and gallery records

Duplicate the example clinic record, assign a unique lowercase ID and enter the clinic’s own name, location, logo and cover. Replace its journey text and photos, using a unique ID for every step and photo. A step can have multiple photo records with `id`, `src`, translated `alt` and optional translated `caption`. Confirm the clinic’s participation and permission to publish before setting `confirmed: true`.

Within a confirmed clinic, only accessibility rows and sensory fields marked `confirmed: true` display. An accessibility row is `{confirmed:true,text:[…]}`. A sensory field is keyed by `lighting`, `noise`, `waiting`, `quiet` or `accommodations` and uses the same shape. Store the clinic’s confirmation in your own records.

Gallery entries use `{id, category, approved, title, caption, photo, logo}`. Use a key from `galleryCategories` and set `approved: true` only after verifying the caption and obtaining permission to share the media. The logo is optional. Impact metrics display after `verified: true` and a nonnegative integer `value` are provided.

## Clinical review and release

The public explorer currently provides appointment questions. Six full procedure drafts with photo slots and three toolkit drafts are included in `review/drafts.js`. They are source-informed and still require a qualified specialist to verify all wording and translations, clinical scope and imagery. The draft file records references by entry. The public toolkit’s blank observation worksheet is available now.

After approval, copy the approved record to the matching key under `procedures` or `toolkit` in `dist/content/released.js`. Add `review: {status:"approved", reviewer:"Name", date:"YYYY-MM-DD"}` and keep the dated release authorization with project records. Procedure entries use a `steps` array with `id`, translated `title`, `text`, `sensory`, `say` and `photos`. Toolkit entries use a `sections` array with translated `title` and `text`. Replace approved procedure photo slots with authentic visuals cleared for use. A draft or incomplete review record does not unlock released material.

## Assets and privacy

The hero is an AI-generated editorial illustration presented as an illustrative photograph. It does not depict the founder or a Sensivoya clinic. The example clinic and founder portrait use labeled placeholders. No clinic participation, patient reach, findings or endorsements are claimed.

The static site uses no third-party scripts, analytics, account system or form submission. Text size, language and motion preferences are stored in the current browser. The passport is stored only when the visitor selects **Save on this device**. Its download and the visit checklist are self-contained printable HTML files. Sensivoya provides educational preparation resources and does not replace professional medical advice.
