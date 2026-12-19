# AGENTS.md

Single-page Vite + React 19 + TypeScript app that generates a payment receipt preview and exports it as a PNG. No backend, no tests, no CI.

## Commands

- Package manager is **pnpm** (`pnpm-lock.yaml`; README's `npm install` is stale).
- `pnpm dev` — start Vite dev server.
- `pnpm build` — `tsc -b && vite build` (project-reference typecheck; type errors fail the build).
- `pnpm exec tsc -b` — typecheck only (there is no separate `typecheck` script).
- `pnpm lint` — ESLint over `**/*.{ts,tsx}` only.
- No test runner or test script exists; verify changes via `pnpm build` and `pnpm lint`.

## Architecture / conventions

- Entry flow: `src/main.tsx` → `src/App.tsx` → `src/layout/MainLayout.tsx` → `src/components/receipt/Receipt.tsx`.
- `Receipt.tsx` owns the single `react-hook-form` `FormProvider` (`zodResolver(ReceiptSchema)` from `src/lib/schemas.ts`) and wraps `ReceiptForm`, `ReceiptPreview`, the hidden `LightReceipt`, and `ReceiptActionsModal`. All form components read/write via `useFormContext`.
- Receipt markup lives in `src/components/receipt/ReceiptContent.tsx` with an `isTextLightTheme` prop. `ReceiptPreview.tsx` renders the theme-aware on-screen version; `LightReceipt.tsx` forwards the capture ref to the always-light, fixed-width version rendered offscreen for PNG export. Add fields in `ReceiptContent` so preview and export stay in sync.
- PNG export: `src/hooks/useGenerateReceipt.ts` captures `LightReceipt` with `domToPng` from `modern-screenshot` (scale 2, awaits `document.fonts.ready`); modal errors are surfaced through `errorMessage` rather than `alert`.
- Form schema lives only in `src/lib/schemas.ts` (`ReceiptSchema`, `RECEIPT_DEFAULT_VALUES`, modality map). `hoursOfClasses` is an `HH:mm` duration string converted by `convertTimeToHours` in `src/lib/utils.ts`.
- Derived values:
  - `DynamicInputs.tsx` effect auto-fills each item's `subtotal` = hours × price (global, or per-item when `independantPricePerHour` is checked). It writes a `toFixed(2)` **string** into a field coerced to number; preserve 2-decimal precision.
  - `useModifyTotal.ts` overwrites `totalToPay` with the sum of subtotals unless `modifyTotalToPay` is checked.
  - Toggles `independantSubjectOrService`, `independantModality`, `independantPricePerHour` switch between receipt-level values and per-item values when rendering.
- Styling: Tailwind CSS v4 via `@tailwindcss/vite`, **no `tailwind.config.js`**. Theme tokens (`primary`, `secondary`, `primary-neutral`, `content`) and the class-based dark variant (`@custom-variant dark (&:where(.dark, .dark *))`) are declared in `src/index.css`. `useDarkMode` toggles `.dark` on `<html>` and stores `theme` in `localStorage`.
- All UI copy and Zod validation messages are in Spanish; keep new user-facing text in Spanish.
- TS config is strict with `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` (use `import type`), and `erasableSyntaxOnly`.
