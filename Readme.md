# Six Cities

Six Cities is a rental browsing app and a frontend portfolio project. Choose a city, sort listings, open a property, and explore nearby places and reviews. The isolated demo supports signing in as a sample guest, saving favorites, and writing sample reviews.

![Six Cities catalog showing the city navigation, illustrated rentals, and Leaflet map](docs/screenshots/desktop-catalog.png)

[Mobile catalog](docs/screenshots/mobile-catalog.png) · [Tablet catalog](docs/screenshots/tablet-catalog.png) · [Property](docs/screenshots/mobile-property.png) · [Demo sign-in](docs/screenshots/demo-sign-in.png) · [Favorites](docs/screenshots/tablet-favorites.png) · [Review form](docs/screenshots/mobile-review.png)

## Stack

React 18, TypeScript, Redux Toolkit, React Router, Axios, Leaflet, and Create React App. Tests use Jest and React Testing Library.

## Run the demo locally

Use Node.js 22 and install the exact dependency versions from the lockfile.

```sh
npm ci
REACT_APP_DATA_MODE=demo npm start
```

In PowerShell, run `$env:REACT_APP_DATA_MODE = 'demo'` before `npm start`. Visit [localhost:3000](http://localhost:3000) and look for **Demo mode · sample data**. Switch cities, use **Sort by**, and choose **Continue as demo guest** to save a place or post a review.

The demo Axios adapter uses typed fixtures and stores changes in memory. A full page reload resets the session and changes. Demo requests stay local, including guest sign-in and reviews. The map shows sample markers on a grid with external tiles disabled. Original illustrations depict fictional interiors and avatars. The default API mode is intended for the original course environment.

## Build and test

```sh
npm exec --offline -- tsc --noEmit
npm run lint
npm test -- --watchAll=false --runInBand
npm run build:demo
npm run verify:demo
```

The build and verification commands work in both shells. Serve `build/public-demo/` as the site root with SPA fallback to `index.html`. Use this subdirectory for a public release. The parent `build/` directory contains unfiltered course starter files. To build for the course API, start with `REACT_APP_DATA_MODE` unset and run `npm run build`.

## Implementation notes

- Redux Toolkit tracks catalog, property, review, and favorites requests. Request IDs prevent stale responses from overwriting the current view or session.
- The interface distinguishes loading, empty results, errors, and missing properties. Failed reads expose retry controls, and authenticated bookmark actions wait for the current favorites list.
- A dedicated Axios adapter runs the demo workflows without the course server. Leaflet instances are cleaned up when their containers unmount.
- The responsive demo layout keeps cards, forms, and the map within narrow viewports. Native city buttons, a labelled sorting control, and visible focus support keyboard navigation.
- The public demo package is assembled from an explicit file list. It contains the original demo illustrations, the approved Rubik font files, the compiled app, and font and map-library notices.

## Verification and limits

TypeScript, ESLint, and 61 Jest tests pass. Production Chrome checks covered five viewport sizes from 375 to 1440 CSS pixels. They checked demo sign-in, galleries, favorites, reviews, keyboard controls, and direct property links and reloads. Loading, network errors, and empty catalog results were tested with intercepted responses in API mode. The live course API and real mobile devices were outside this verification scope. The current Create React App build reports dependency CSS and Browserslist warnings.

Public deployment awaits approval. Direct property links and reloads require an SPA-compatible host. The package includes Rubik's SIL Open Font License, Leaflet's BSD-2-Clause license, bundled notices, and sources for the original demo artwork. Rights to publicly demonstrate the underlying course layout, styles, and template code still require confirmation. Dependency advisories on the existing lockfile also need review before release. [Asset sources and notices](public/licenses/)

## Origin and authorship

The repository owner independently implemented the original application as part of the HTML Academy React course, using the course-provided starter layout and assets. Subsequent stabilization, responsive behavior, original demo illustrations, and public demo packaging were developed with the assistance of Codex. The original course instructions and development history are available in the repository. [HTML Academy course](https://htmlacademy.ru/intensive/react/18) · [Original project instructions](https://github.com/zarram89/htmlacademy-react-sixcities/blob/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4/Readme.md) · [SC-01 changes](https://github.com/zarram89/htmlacademy-react-sixcities/pull/14)
