## Insaf – Architecture Portfolio (React + Tailwind)

Insaf is a single-page React application that showcases an architecture studio portfolio with projects, services, and a contact page. It uses React Router for client-side routing and Tailwind CSS for styling.

### Tech Stack
- **React** with **TypeScript** (`.tsx`)
- **React Router DOM** for routing
- **Tailwind CSS** for styling
- **Lucide React** for icons

### Project Structure
```
insaf/
  App.tsx                # App shell (renders AppRouter)
  AppRouter.tsx          # Route definitions
  index.tsx              # Entry (mounts <App />) and imports Tailwind CSS layers
  index.css              # Tailwind base/components/utilities imports
  tailind.config.js      # Tailwind config (note: filename likely misspelled)

  components/
    ContactForm.tsx      # Presentational form (no submission logic yet)
    Footer.tsx           # Site footer with nav + social icons
    Header.tsx           # Site header with desktop + mobile nav
    Layout.tsx           # Shared page layout (Header/Main/Footer)
    ProjectCard.tsx      # Project tile linking to details page

  pages/
    Contact.tsx          # Contact page (form + contact info)
    Home.tsx             # Intended Home page (currently contains Contact-like content)
    Projects.tsx         # Project grid with category filters
    ProjectDetails.tsx   # Detailed project view with gallery modal
    Services.tsx         # Services list, process steps, and CTA
```

### Routes
- `/` → Home
- `/projects` → Projects (grid + filters)
- `/projects/:id` → ProjectDetails (rich content + lightbox)
- `/services` → Services (offerings + process)
- `/contact` → Contact (form + info)

### Features
- Shared `Layout` with responsive `Header` and `Footer`
- Projects grid with client-side category filter
- Project details with hero section, facts sidebar, and image gallery modal
- Services overview with alternating layout and process steps
- Contact form UI (no submit handling yet)

### Styling
- `index.css` imports Tailwind layers:
  - `@import 'tailwindcss/base';`
  - `@import 'tailwindcss/components';`
  - `@import 'tailwindcss/utilities';`
- Tailwind config file is present as `tailind.config.js` (likely should be `tailwind.config.js`).

### Data Model (Mock)
- `pages/Projects.tsx` contains a lightweight `projects` array for the grid view.
- `pages/ProjectDetails.tsx` contains a richer `projectsData` array used to render details and gallery.
- Both lists share IDs `"01"`–`"06"` so links resolve correctly.

### Development
Prerequisites:
- Node.js 18+ (LTS recommended)
- Package manager: npm, pnpm, or yarn

Install dependencies:
```bash
npm install
# or
pnpm install
# or
yarn
```

Run the app (tooling dependent):
```bash
# Vite (typical):
npm run dev

# CRA (older setups):
npm start
```

Build (tooling dependent):
```bash
# Vite
npm run build

# CRA
npm run build
```

Open in browser:
- Default dev server is usually `http://localhost:5173` (Vite) or `http://localhost:3000` (CRA).

### Known Issues To Address (not fixed here)
- `pages/Home.tsx` exports a component named `Contact` and contains Contact-page content; the Home route (`/`) will not behave as intended.
- Tailwind config file is named `tailind.config.js` (typo). Default Tailwind tooling expects `tailwind.config.js`.
- Projects filter includes label `"Culture and "` with trailing space and no matching category in project data.
- Social links in `Footer` use `href="#"` placeholders.
- `ContactForm` has no submission logic or validation beyond `required` attributes.

### Possible Next Steps
- Define real Home page content and export `Home` correctly from `pages/Home.tsx`.
- Rename Tailwind config to `tailwind.config.js` and ensure proper content paths.
- Consolidate project data into a single shared source (e.g., `data/projects.ts`).
- Add form state, validation, and submission (API, Email provider, or service).
- Add SEO meta (title/description per route) and social preview images.
- Consider moving static assets to a CMS later if needed.

### License
Proprietary or TBD. Add a LICENSE if needed.


