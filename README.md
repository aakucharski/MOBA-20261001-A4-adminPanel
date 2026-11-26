# All Concierge admin templates

Next.js and React template library for the All Concierge Phase 1 admin panel.

## Routes

- `/admin/` - admin dashboard demo
- `/planner/` - interactive booking planner demo
- `/components/` - complete component library with usage templates

## Architecture

All visual templates are exported from `components/ui`. The single visual source is
`app/design-system.css`, which implements the colours, fonts, spacing, borders,
states and responsive behaviour defined in the supplied client design guide.

The shared shell includes:

- fixed left navigation sidebar
- optional right context/details sidebar
- sticky screen footer for screen-level actions
- full-height right-hand form drawer with fixed header and footer buttons

Demo pages compose the shared templates. They do not contain local CSS modules,
inline appearance values or page-specific colour overrides.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000/admin/`.

## Verification

```bash
npm run typecheck
npm run build
npm run qa:visual
```

The visual QA script uses the locally installed Google Chrome in headless mode
and writes full-page screenshots plus desktop/mobile overflow measurements to
`/private/tmp`.
