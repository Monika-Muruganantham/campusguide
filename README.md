# CampusGuide Prototype

A polished React + TypeScript + Vite prototype for a college information and student support portal.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Included
- Responsive home page
- Search suggestions
- Departments
- Campus facilities
- Important contacts
- Student procedures
- FAQ accordion
- Mobile navigation

## Important
All college names, phone numbers, emails, locations and timings are SAMPLE DATA.
Replace them with verified information from your college before publishing.

## Fixes applied in this version
The uploaded project was missing files required to actually run, and had a
TypeScript type error. This version fixes:
- Added `package.json` (React, ReactDOM, lucide-react, Vite, TypeScript deps + scripts)
- Added `vite.config.ts` (React plugin)
- Added `src/main.tsx` (the app's entry point, referenced by `index.html` but missing)
- Added `src/index.css` (styling for the layout — the markup had no CSS at all)
- Fixed a TypeScript error: the custom `IconType` didn't match the type
  lucide-react icons actually use, causing 6 build errors. Now uses
  `LucideIcon` from `lucide-react` directly.
- Verified `npm install && npm run build` completes with zero errors and
  `npm run dev` / `npm run preview` serve the app correctly.

## Future resume-level version
- Django REST Framework
- PostgreSQL
- Admin dashboard
- College document management
- AI/RAG campus assistant
- Multilingual support
