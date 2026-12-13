# Portfolio

Single-page React portfolio built with Vite. Content, section UI, layout and the contact integration are maintained separately.

## Development

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Configure `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` in `.env.local` and in the deployment environment. These are browser-visible EmailJS identifiers, not server secrets. Without configuration the contact form reports an error and preserves the message. Restart Vite after changing environment variables.

```sh
npm run lint
npm test
npm run build
```

The production output is written to `dist/`. No application server or database is required. Tests mock email delivery; they do not send real messages.

## Structure

- `src/app`: page composition, MUI theme and global styles.
- `src/layout`: shared header and footer; navigation state stays inside the header.
- `src/sections`: hero, education, projects and contact UI, with local CSS Modules.
- `src/content`: profile, navigation, project and certificate data. Add entries with stable IDs; sections render them automatically.
- `src/shared`: reusable heading and scroll animation hook.
- `public`: downloadable CV and images referenced by content data.

Contact flow: `ContactForm` → `useContactForm` → `contactService` → EmailJS. The hook owns values and idle/submitting/success/error states. Only the service knows the delivery provider. It can be replaced without changing the form.

Animation effects release their resources on unmount. Content remains visible without reveal animations, and reduced-motion preferences disable animations. Shared colors, spacing and radii live in `src/app/styles/tokens.css`; component styles are scoped through CSS Modules.

Page metadata is maintained in `index.html`. The site uses anchor navigation, so no client router or global state store is needed.
