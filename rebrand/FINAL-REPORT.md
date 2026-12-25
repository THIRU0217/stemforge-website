# Rebrand: final report

Branch `rebrand/steam`. Nothing is committed or deployed.

## Built

| Signature experience | Where |
|---|---|
| 1. The robot at work | Home, opening |
| 2. The STEAM Spark | Home, after the opening |
| 3. Students in action | Home, after Our Solutions |
| 4. Build a robot | Solutions, AI & Robotics Lab |
| 5. Program the robot | Home |
| 6. Ask the AI | Home |
| 7. NEP 2020 path | Home, NEP section |

Also: the new design system on all four pages, supporting motion, a first-visit loader, a branded 404 page,
and an "Illustrative image" label on every AI picture.

## Checks

171 scripted checks in headless Chrome passed, at widths from 360 to 1440 px. Form and email requests were
intercepted, so nothing was sent.

Mobile Lighthouse, run on a local production build:

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Home | 95 | 100 | 100 | 100 |
| Solutions | 87 | 100 | 100 | 100 |
| Academic Integration | 91 | 100 | 100 | 100 |
| Testimonials | 87 | 100 | 100 | 100 |

## Files to look at

- Screenshots of every page, 1440 and 390 px: `screenshots/final/`
- Recordings: `recordings/` (loader, Home scroll, NEP path, rover) and `screenshots/*.mp4` (robot arm, Spark, program the robot, Ask the AI)
- Wording: `text-comparison.md`
- Assets and licences: `third-party-assets.md`

## Restyle after your realestate.ae reference

Style only; no wording changed. Nothing was copied from that site: no code, pictures or layout files.

- Headings in Poppins (light weight); body text stays in Inter.
- Light grey page with white cards, pill buttons and fields, bigger rounded corners.
- Menu links centred, with one white or black button on the right.
- The four hero trust points sit in one white bar.
- Solutions are tall photo tiles that swipe on phones.
- The school photos are a featured carousel over a blurred backdrop.
- Kept: the logo, yellow and ink colours, dark footer, all signature experiences.
- The design before this restyle is saved in `before-reference-restyle.tar.gz` (`src`, `index.html`,
  `tailwind.config.ts`). It contains the school photos; git ignores it.

## Choices made for you

- **3D rover:** TurtleBot3 Burger (Apache-2.0). Swap it if you prefer a purchased model.
- **Students in action** has two video tiles (robot-run, ai-class). The other three tiles were removed at your request.
- **St. Anne's English High School, 2026–2027:** 11 photos you supplied (one of the 12 was a duplicate), as a
  featured carousel on Home and a gallery on Testimonials. They are resized, carry no camera data and name no student.
- **Arunai Higher Secondary School, Puducherry, 2026–2027:** your 7 photos, shown the same way. In the science
  exhibition photo, the student ID cards and a scooter number plate are blurred. The tall classroom photo is cropped
  to remove empty floor, ceiling and an arm at the edge.
- **Icons and translation library:** the icon font now holds only the icons used (run `scripts/subset-icons.py`
  after adding one). The unused translation library is no longer loaded.

## Not done, and why

- **Video clips:** not supplied yet. Put them in `src/assets/videos/` with the names listed there.
- **Real phone, Safari, low-end PC, screen reader:** not tested.
- **Direct page loads returning HTTP 200:** the build writes one file per page, but this can only be confirmed after deploy.
- **Nexa font:** no web licence confirmed, so headings use Poppins.
- **Implementation guide PDF:** no file exists. The button leads to the consultation form.

## Please check before going live

- **Written parental consent, and the school's permission,** for the St. Anne's and Arunai photos and the other
  children's photos. The children's faces are clear and the schools are named. Your brief requires consent before showing them.
- The three teacher quotes on Solutions: real people who agreed to be named?
- The "Priya Sharma" quote on Home looks like template text.
- The canonical address is still `https://example.com/`.
- Privacy Policy, Terms of Service and Sitemap links go nowhere (`#`).
- `backend/.env` is not listed in `.gitignore`, so a commit of everything would include it.
- The hero arm shows Franka lettering, a Franka Robotics trademark.
- Readdy's terms for using its pictures outside Readdy.
