# Portfolio redesign — homepage review

Milestone one only. Branch `portfolio-redesign`, based on main `c2c723f`.

## Scope

- Homepage-only paper (#F2F0EA), ink (#181818), vermilion (#B64932) visual system.
- Artist. Designer. Builder. headline; broad 23+ years positioning.
- Work disclosure with discipline imagery on pointer/focus, URL-backed filters, Escape/outside-click/focus-leave dismissal.
- Asymmetric six-project grid; persistent labels and credits, real illustration-to-packaging rollover and explicit touch/keyboard toggle.
- Optional 5px pointer offset in hero, disabled for touch and reduced-motion preference. No autoplay or scroll interception.
- Existing published records read through the existing service. Curated cards resolve to actual published slugs. Additional CMS-featured projects remain available below the grid. If the read fails, sourced previews remain available in accessible Radix dialogs.
- Existing routes, gallery/case-study renderers, auth, admin, Supabase schema/data and Doodles disabled flag remain unchanged. The original navigation/footer are retained outside the homepage for this review milestone.
- No invented screenshots, squirrel artwork, database writes, merges or production deployment.

## Image provenance and credit review

All images are the user's existing repository files or originals publicly displayed on Joey Dodd's ArtStation. The user authorized their use for this portfolio redesign. Public availability is not a transferable license: brand/property rights remain with their owners; the source pages do not establish separate photo reuse licenses. Those limitations remain for publication review.

| File | Source and verified role |
| --- | --- |
| static/redesign/shattered-glass-blaster.jpg | https://joeydodd.artstation.com/projects/m8dLZv — Joey identifies these as box-art illustrations for Hasbro Pulse; Blaster image. |
| static/redesign/shattered-glass-packaging.jpg | Same project, following Blaster image. Visually verified same illustration printed on the finished package. Photographer not named. Labelled illustration/finished packaging, not concept sketch or toy design. |
| static/redesign/mech-strike.jpg | https://joeydodd.artstation.com/projects/qA6D4z — caption identifies finished Mech Strike Captain America and Iron Man. Original composition already includes drawings behind products; not fabricated or split into a false before/after pair. Photographer not named. |
| static/case-studies/zera-ledger/cover.jpg | Existing repository cover and case-study seed; unchanged. |
| static/case-studies/piko/cover.jpg | Existing repository cover; visible sample-data/demo disclaimer preserved. |
| static/case-studies/the-last-readers/cover.jpg | Existing repository cover; role corroborated by https://joeydodd.artstation.com/projects/Bm4Ao4 — illustration Joey Dodd, art direction Chris Kalb, Amplify Education. |
| static/case-studies/kosaka-us/cover.jpg | Existing repository cover and case-study seed; unchanged. |

Downloaded originals (no AI edits, cropping or image fabrication):
- https://cdnb.artstation.com/p/assets/images/images/067/869/227/large/joey-dodd-asset.jpg?1696427210
- https://cdna.artstation.com/p/assets/images/images/067/869/230/large/joey-dodd-asset.jpg?1696426941
- https://cdna.artstation.com/p/assets/images/images/046/239/600/large/joey-dodd-asset.jpg?1644614588

Hasbro, Amplify and Loot Crate are grouped as client collaborations supported by source project descriptions. Disney, Marvel and DC are grouped separately as licensed brands/properties per the user's professional history, not asserted as direct clients. The public pages do not independently prove individual contracts. NERF packaging was not used: that source explicitly credits image/package design to Annie Stucky and logo to Day 6 Creative.

## Validation

- Locked dependency installation and Vite build pass; existing large-bundle warning remains.
- No test script or existing test suite is supplied in package.json/repository.
- Supplemental TypeScript check reports errors in untouched lesson/admin/community/toast files and existing path alias configuration; no errors in the redesigned files. These are outside this milestone.
- Read-only published-project query succeeded (HTTP 200); actual slugs verified, including transformers, product-designs, zera-ledger, piko, the-last-readers, kosaka-us.
- Browser reviewed at desktop and 390px mobile: hierarchy, image loading, filtering, menu, keyboard Escape/focus behavior, packaging toggle and existing Transformers gallery route.
- Browser checked for missing images and horizontal overflow; none in the checked homepage viewport.
- Reduced-motion behavior implemented in CSS and pointer handler; OS preference was not changed for the review.
- Dependency installation reported 12 existing audit findings (1 low, 5 moderate, 6 high). Dependency versions were not changed during this visual milestone.

## Review boundary

Stop here for homepage design review. Do not expand the rest of the site, change content models, merge or deploy production without a new instruction.

## Homepage refinement — round punctuation and angel artwork

Replaced the Last Readers hero inset with the full original We Are Not Afraid drawing, verified visually as the angel stepping on a serpent. Source: existing published Supabase project `we-are-not-afraid`, description credits the design to Church 2:14. Original downloaded unchanged from https://shzelywahposneqmaloi.supabase.co/storage/v1/object/public/portfolio-images/heroes/1775090391085-WeAreNotAfraid.jpg to static/redesign/we-are-not-afraid.jpg. No database edits. Last Readers remains in the selected project grid.

Display periods now use circular CSS shapes, preserving literal punctuation for assistive technology. The paper/ink/vermilion editorial palette is retained.
