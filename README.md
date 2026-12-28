# Jan Kurek • Portfolio

Astro generates a static homepage. After building, open `dist/index.html` directly or deploy the entire `dist/` directory. All scripts, fonts and styles use relative paths.

## Development

Use Node 26 (see `.nvmrc`) and run `npm ci` after cloning to install dependencies and enable the Husky hook.

- `npm run dev` starts the development server.
- `npm run build` regenerates `dist/` from source.
- `npm run preview` serves the production build.
- `npm run lint` checks JavaScript and Astro components.
- `npm run format` formats sources. Use `npm run format:check` to check without writing.

The pre-commit hook runs ESLint and Prettier on supported staged files, stages fixes and blocks commits on remaining errors.

## Editing the portfolio

- Edit the introduction, contact details and CV filename in `src/data/profile.json`. Store the PDF in `public/`.
- Edit the About section in `src/data/about.md`.
- Edit jobs in `src/data/experience.json`. A date containing “Present” highlights the current role.
- Edit card details and display order in `src/data/projects.json`. For a custom thumbnail, put a 16:9 image in `public/images/` and set `image` and `alt` on the card. Use an empty `alt` for decorative artwork. Omit both for the default pattern. Spare illustrations live in `artwork/`.
- Write each description in a Markdown file named after its JSON key. For example, `saxo` uses `src/data/projects/saxo.md`. You can include HTML in the Markdown.
- Add both `url` and `label` to a project to display a link. Omit them for draft entries.
- Shared markup lives in `src/layouts/` and `src/components/`.
- Edit styles and browser scripts in `public/style.css` and `public/main.js`. Astro copies these files unchanged to support offline use.

## Deployment

Pushes to `main` trigger the GitHub Pages workflow. It runs lint, formatting checks and the production build before deploying `dist/`.

## Publish a copy

1. Review the email address, current role, CV and examples. Check the PDF for personal details before publishing.
2. Sign in at [Netlify Drop](https://app.netlify.com/drop) and drag only the unzipped **dist** folder into the drop zone. This makes its contents public. Keep the rest of the folder for editing.
3. For an update, open the same project's Deploys page and drop the updated dist folder there. You can also use any static file host. All paths are relative.

## Write about internal work

Pick one problem you are allowed to describe. Explain who encountered it and what they needed to do. Identify your own contribution, one technical constraint and the trade-off behind your decision. Finish with an outcome you can support. If there are no shareable metrics, describe an observable change or how you would evaluate the design.

Keep private names, screenshots, code, identifiers and data out of the site. A tiny table of invented values can demonstrate the interaction. Label fictional examples clearly.
