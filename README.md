# Purdue Asian Student Union Board (ASUB)

A responsive website for Purdue University's Asian Student Union Board, showcasing cultural programming, the organization, and its executive board.

## Features

- Hash-based navigation with direct links and browser history across four sections
- Responsive layouts using CSS Grid, Flexbox, and design tokens
- Searchable board directory with role filters and empty-state handling
- Signature event catalog with category filters and accessible native dialog details
- Keyboard-operable photo gallery with optional autoplay, slide indicators, and reduced-motion handling
- Multilingual rotating greetings with pause control
- Google Calendar integration, loaded when the Events page is viewed
- Data-driven content rendering and image fallbacks

## Run locally

Keep the **existing images folder** from your original ASUB project next to `index.html`. It is not included in this archive.

Open the project folder in VS Code and launch `index.html` with Live Server, or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. The site uses JavaScript modules, so serve it over HTTP rather than double-clicking the HTML file.

No build step or runtime npm dependencies are required.

## Content updates

Edit `src/data.js` to manage board members, signature events, gallery photos, and greetings without changing the UI logic. Site colors and typography are defined in `style.css`.

Before publishing:
- Verify the existing board member roster, portraits, contact emails, and the official organization links.
- Have ASUB review the new draft event summaries. They describe signature events, not confirmed upcoming dates.
- Add the correct Taste of Asia picture at `images/featured/tasteofasia.jpg` (or update its path). The old HTML mistakenly reused the Miss Asia photo. Missing images show a fallback instead.
- Confirm the supplied Google Calendar is public, correct, and displays on desktop and mobile.
- Confirm permission to publish event photography and board portraits. Personal Instagram links and two duplicated board email addresses were removed; general ASUB email is used where personal email was uncertain.
- Test keyboard navigation, filter/reset behavior, calendar, carousel controls, and the mobile menu in a browser using the checklist below.

## Tests

Requires Node.js 18 or later.

```bash
npm test
```

The 16 tests cover routing, carousel wrapping, event filters, board name/role filters, empty results, and avatar initials.

A GitHub Actions workflow runs these tests on pushes and pull requests once committed to a GitHub repository with Actions enabled.

## Project structure

```text
.
├── index.html            Accessible page structure
├── style.css             Responsive styles and design tokens
├── script.js             UI rendering, routing, and interactions
├── src/
│   ├── data.js           Event, roster, greeting and photo data
│   └── logic.js          Pure functions with unit tests
├── tests/
│   └── logic.test.js
├── .github/workflows/
│   └── test.yml
├── package.json
└── images/               Add your existing assets here
```

## Browser QA checklist

- Load directly at `/#events`; refresh and use browser Back/Forward.
- Select Explore events in the home hero and use each navigation and footer link.
- Filter event categories; open a card's details; press Escape; verify focus returns.
- From a detail dialog, select the upcoming calendar link.
- Search for a board member by name/role, combine filters, and reset an empty result.
- Use keyboard arrows and the previous/next/dot buttons in the gallery.
- Enable reduced motion in OS/browser settings; verify greeting rotation is paused automatically.
- At mobile widths, open and close the menu; confirm no horizontal scrollbar.
- Verify all real photos, join form, email links, and the remote calendar.

## Suggested Git workflow for integrating this upgrade

Use your existing project rather than replacing its Git metadata. Commit your current work first, then create a feature branch:

```bash
git switch -c feature/asub-redesign
```

Copy the upgraded project contents (including the hidden `.github` folder) into your existing website directory. Keep the original `images/` directory and `.git/` directory. Review changes and run tests:

```bash
npm test
git status
git diff
git add index.html style.css script.js src tests package.json README.md .gitignore .github
git commit -m "Redesign ASUB website with accessible interactive features"
```

Preview locally and review the actual photos before merging or deploying.
