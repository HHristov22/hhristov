# Portfolio

Single-page React portfolio built with Vite. Content, section UI, layout and the contact integration are maintained separately.

## Development

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Configure server-only `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` and, when needed, `EMAILJS_PRIVATE_KEY` in `.env.local` and the Vercel deployment environment. The form calls `/api/contact`, which sends through EmailJS on the server, matching AI-Infocus. Never prefix the private key with `VITE_`. Restart Vite after changing environment variables.

```sh
npm run lint
npm test
npm run build
```

The production output is written to `dist/`. Vercel serves `api/contact.js` as a serverless function. Vite provides the equivalent endpoint during development. A static-only host must provide a compatible backend; `vite preview` does not run the contact API. No database is required. Tests mock email delivery; they do not send real messages.

## Structure

- `src/app`: page composition, MUI theme and global styles.
- `src/layout`: shared header and footer; navigation state stays inside the header.
- `src/sections`: hero, education, projects and contact UI, with local CSS Modules.
- `src/content`: profile, navigation, project and certificate data. Add entries with stable IDs; sections render them automatically.
- `src/shared`: reusable heading and scroll animation hook.
- `public`: downloadable CV and images referenced by content data.

Contact flow: `ContactForm` → `useContactForm` → `contactService` → EmailJS. The hook owns values and idle/submitting/success/error states. The browser service calls `/api/contact`; only the server knows the delivery credentials. It can be replaced without changing the form.

Animation effects release their resources on unmount. Content remains visible without reveal animations, and reduced-motion preferences disable animations. Shared colors, spacing and radii live in `src/app/styles/tokens.css`; component styles are scoped through CSS Modules.

Page metadata is maintained in `index.html`. The site uses anchor navigation, so no client router or global state store is needed.

## Project detail pages

Project cards open `/#/projects/<id>` in the same tab. Hash routes support direct links and browser history without requiring hosting rewrites. The main navigation returns to home sections. Unknown project IDs show a recovery link.

Edit project summaries, years, workflow steps, technologies and repository/demo URLs in `src/content/projects.js`. Workflow descriptions are based on the repositories’ documented features, not performance or production reliability claims.

Project cards use small and full-size WebP assets. Originals are retained as source assets. Certificates also use WebP. CI runs lint, tests and a production build on pushes and pull requests.

Contact delivery requires EmailJS environment variables on the deployment. Automated tests mock delivery; a real send must be checked separately. Social links remain available as an alternative contact route.
