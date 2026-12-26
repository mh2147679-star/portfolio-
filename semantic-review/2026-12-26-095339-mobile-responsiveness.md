# Mobile responsiveness audit across the portfolio

Manual source-code audit of mobile layout behavior across all six areas of the portfolio, targeting 375–430 px viewports (iPhone SE through iPhone 14).

**Watch for:** The projects grid uses a fixed `auto-rows-[280px]` with `md:col-span-2 md:row-span-2` for the first card — on mobile every card is 280 px tall with no height adjustment, and the featured card gets no special treatment since `md:` doesn't fire. Project links ("Live Demo", "GitHub") are hidden behind hover-only transitions unreachable on touch. The Messages page has no mobile back navigation: selecting a message renders the detail pane below the full list with no way back. The contact form references `API` without importing it — every submission is a ReferenceError.

**Verdict**: NEEDS_CHANGES

---

## High-level view

Hero's column-to-row layout flip at `lg:` is correct, but two issues remain. The ambient glow blobs use `position: fixed` in `index.css`, and those placed with large negative offsets (`left-[-200px]`, `bottom-[-200px]`) can trigger horizontal scroll on older Safari for iOS, which doesn't clip fixed children to the layout viewport. The typewriter headline sits in `h-8` (32 px fixed), which can clip the cursor glyph on system fonts with tall ascenders.

The navbar hamburger button's tap area is about 28×28 px (`p-2` on a narrow visual element), below the 44×44 px minimum. The admin top-bar hamburger is worse at approximately 24×24 px — and it's the only entry point to all admin navigation on mobile.

The `id="skills"` scroll anchor and its `scroll-mt-24` offset live on an inner `div` inside `About.jsx`, not on the `<section>`. On mobile, tapping "Skills" in the nav scrolls the inner div into view but buries the section heading under the fixed navbar by 60–80 px.

The public projects grid's `auto-rows-[280px]` has no mobile override, and all interactive content — tags, description, both action links — is `opacity-0` until hover. Touch users see only the project title and category with no path to the links.

The contact form has a confirmed ReferenceError: `Contact.jsx` calls `fetch(\`${API}/contact\`, ...)` with no import for `API`, so every submission fails regardless of network state.

The admin Messages page stacks list and detail on mobile without a back button, and the Skills add/edit modal uses `grid-cols-2` for the Name/Icon row with no mobile collapse, squeezing inputs to ~140 px wide on a 375 px screen.

---

<details>
<summary>Issues (11)</summary>

1. **Missing API import in Contact form** — `Contact.jsx` uses `${API}/contact` with no `import API from '../api'`. Every form submission throws a ReferenceError. Add the import.

2. **Project hover-only links unreachable on touch** — Tags, description, "Live Demo", and "GitHub" are `opacity-0` until `group-hover`, which never fires on touch devices. Add a `@media (hover: none)` override or restructure to show content by default with hover as enhancement.

3. **Project cards locked at 280 px** — `auto-rows-[280px]` has no mobile override. Switch to `min-h-[280px]` or add `auto-rows-[320px] md:auto-rows-[280px]` so content isn't clipped.

4. **Messages page: no back navigation on mobile** — The detail pane renders below the message list in the DOM. After selecting a message, there's no way back without scrolling. Add a `← Back` button (visible `lg:hidden`) that sets `selected` to `null`.

5. **Skills scroll anchor on wrong element** — `id="skills"` and `scroll-mt-24` are on an inner `div` in `About.jsx`, not the `<section>`. Tapping "Skills" in the nav buries the section heading under the navbar. Move both attributes to the `<section>` element.

6. **Navbar hamburger tap target too small** — `p-2` gives roughly 28×34 px. Increase to `p-3` or add `min-w-[44px] min-h-[44px]`.

7. **Admin sidebar toggle tap target too small** — The `lg:hidden` hamburger in `AdminLayout.jsx`'s top bar has no padding, rendering at ~24×24 px. Add `min-w-[44px] min-h-[44px] flex items-center justify-center`.

8. **Skills modal two-column row on mobile** — `grid-cols-2` for Name/Icon inputs with no responsive guard squeezes each input to ~140 px on 375 px screens. Change to `grid-cols-1 sm:grid-cols-2`.

9. **Fixed glow blobs triggering horizontal scroll** — `.glow-blob` is `position: fixed`. Blobs with large negative position offsets can extend beyond the layout viewport on iOS Safari and trigger horizontal scroll. Switch section-scoped blobs to `position: absolute`; the parent sections already have `overflow-hidden`.

10. **Hero profile ring oversized on 320 px devices** — The dashed ring is `w-64 h-64` with no breakpoint below `md`. On a 320 px viewport this fills 80% of the width. Add `w-48 h-48 md:w-64 md:h-64`.

11. **Typewriter line clips on tall-ascender fonts** — `h-8` (32 px fixed) with `text-xl` can clip the blinking cursor glyph `|` on some system fonts. Use `min-h-[2rem]` instead.

</details>

---

<details>
<summary>Details</summary>

## Project card height lock and hover-only content on touch

The public projects grid in `Projects.jsx` sets `auto-rows-[280px]` on the grid container. Each card's tags, description paragraph, and both action links are wrapped in `opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0` transitions. On touch devices `group-hover` never fires — a visitor on mobile sees only the project title and category label; the live demo and GitHub links are invisible and unreachable. This is a confirmed content-access failure.

The minimum fix is a CSS `@media (hover: none) { .group .hover-reveal { opacity: 1; transform: none; } }` rule (or Tailwind's `[@media(hover:none)]:opacity-100` variant), making the content visible by default on touch devices. Alternatively, restructure cards to always show content and use hover effects only as visual enhancement.

## Contact form ReferenceError

`Contact.jsx` calls `fetch(\`${API}/contact\`, ...)` but has no import statement for `API`. Every other data-fetching file in the project (`About.jsx`, `Projects.jsx`) correctly imports `API from '../api'`. Without the import, `API` is `undefined` at runtime, the fetch URL becomes `"undefined/contact"`, the request fails, and the catch block sets `status` to `'error'` — appearing to the user as a generic network failure. The fix is one line: `import API from '../api';` at the top of the file. (confirmed — absent in source)

## Skills scroll anchor buried under navbar

`About.jsx` places `id="skills"` and `scroll-mt-24` on an inner `<div>` that wraps only the skill cards grid. The "Technical Skills" badge, "My Stack" heading, and subtext paragraph are siblings above that div, outside the scroll-target element. When the browser scrolls `#skills` into view and applies the 96 px top margin, it positions the top of the card grid 96 px below the viewport top — but the visual section header sits above that and scrolls under the fixed navbar. The 60–80 px of hidden content is consistent across browsers. Moving `id="skills"` and `scroll-mt-24` to the `<section>` element resolves this for the Skills nav link; `id="about"` on the About strip lower in the same section has the same fix applied there already and is not affected.

## Messages mobile: no path back from detail view

`Messages.jsx` renders `grid grid-cols-1 lg:grid-cols-5`. On mobile the message list (col-span-2) and detail pane (col-span-3) stack vertically in DOM order: list first, then detail. After tapping a message, `selected` is set and the detail renders below the list — the user must scroll down to read it and scroll back up to pick another message. There is no `setSelected(null)` trigger accessible without scrolling. The fix:

```jsx
{/* at the top of the detail column, mobile only */}
{selected && (
  <button
    onClick={() => setSelected(null)}
    className="lg:hidden flex items-center gap-2 text-sm text-stone-400 hover:text-white mb-4 transition-colors"
  >
    ← Back to messages
  </button>
)}
```

## Admin tap targets and Skills modal

The admin top-bar hamburger in `AdminLayout.jsx` is an unsized button containing a 24×24 px SVG with no padding — tap area is exactly 24×24 px. Because this button is the only way to open the sidebar on mobile, it's the highest-impact touch-target issue in the admin panel. Adding `className="lg:hidden p-3 text-stone-400 hover:text-white transition-colors"` to the existing button (replacing the current unsized version) is sufficient.

The Skills add/edit modal (`Skills.jsx`) uses `grid grid-cols-2 gap-4` for the Name and Icon inputs. On a 375 px viewport with `p-6` modal padding, each input is ~139 px wide — usable but tight for emoji picker interaction on the icon field. `grid-cols-1 sm:grid-cols-2` makes both inputs full-width on the smallest screens.

## Glow blobs and fixed positioning

`.glow-blob` in `index.css` is `position: fixed`. On iOS Safari (pre-15.4), `position: fixed` elements are positioned relative to the visual viewport, not the layout viewport, and large elements with negative coordinate offsets (`left-[-200px]`, `bottom-[-200px]`) can extend the scrollable area horizontally. The sections that use glow blobs already have `overflow-hidden` on the section wrapper, but that only clips `position: absolute` children — fixed children escape it. Changing `.glow-blob` to `position: absolute` and confirming each parent section has `overflow-hidden` and `relative` confines the blobs to the section and eliminates the scroll risk.

</details>

---

<details>
<summary>Files reviewed</summary>

| File | What was examined |
|---|---|
| `src/sections/Hero.jsx` | Column/row layout, typewriter height, glow blob positioning, profile ring sizing |
| `src/components/Navbar.jsx` | Mobile drawer, hamburger tap target, scroll detection |
| `src/sections/About.jsx` | Skills grid breakpoints, scroll anchor placement |
| `src/sections/Projects.jsx` | Fixed row height, hover-only content on touch |
| `src/sections/Contact.jsx` | API import, form grid collapse |
| `src/admin/components/AdminLayout.jsx` | Sidebar toggle, mobile overlay, top-bar hamburger |
| `src/admin/pages/Dashboard.jsx` | Stat card grid, recent messages list |
| `src/admin/pages/Messages.jsx` | List/detail split, back navigation on mobile |
| `src/admin/pages/Projects.jsx` | Card grid, modal field layout |
| `src/admin/pages/Skills.jsx` | Modal two-column row, edit/delete button targets |
| `src/admin/pages/Login.jsx` | Eye-toggle target size, form padding |
| `src/styles/index.css` | `.glow-blob` positioning, animation definitions |

</details>
