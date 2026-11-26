# Ogechukwu Mordi · Portfolio

One-page portfolio for Ogechukwu (Oge) Mordi, Cloud Support Engineer: Microsoft Azure, Windows Server and Microsoft 365.

Built with Next.js, Tailwind CSS, [shadcn/ui](https://github.com/shadcn-ui/ui) and [Magic UI](https://github.com/magicuidesign/magicui), following the [Impeccable](https://github.com/pbakaus/impeccable) design rules.

## What's on the page

- **Hero** with portrait, certifications (AZ-305, AZ-104, AZ-900) and CV downloads (PDF and Word).
- **Three 3D folders** (Azure, Windows, Microsoft 365). Opening one streams its contents in as rows, using the pixel-grid loader and the tool-chip rows.
- **How I troubleshoot** and **Education**.
- **Contact**: email and LinkedIn.

## Where things live

| Path | What |
| --- | --- |
| `src/lib/folders.ts` | Folder contents: certifications, skill rows, tags |
| `src/components/folder-3d.tsx` | The CSS 3D folder |
| `src/components/folder-run.tsx` | Folder contents as streaming rows (adapted ToolChips) |
| `src/components/loading-state.tsx` | Pixel-grid loader with timer (adapted LoadingState) |
| `src/components/flowers.tsx` | SVG blossoms and sprigs |
| `src/components/ui/` | shadcn (button, badge) and Magic UI (blur-fade, border-beam, shimmer-button/link) |
| `public/` | Portrait, OG image, CV files |

Magic UI's BlurFade and BorderBeam are ported to CSS animations with the same props, so the page ships no animation library.

## Run locally

```bash
pnpm install
pnpm dev
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. On vercel.com, choose **Add New → Project**, import the repo, and keep the defaults (framework: Next.js).
3. Optional: set `NEXT_PUBLIC_SITE_URL` to the live URL so social previews use absolute links.

Live at https://ogechukwu-mordi-portfolio.vercel.app (Vercel redeploys on every push to `main`).

## Updating the CV

The CV files in `public/` are generated in `../cloud-support` (`./render.sh`). Copy the new PDF and DOCX here after changes.
