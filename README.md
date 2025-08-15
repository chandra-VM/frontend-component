# Frontend Components Starter

React + TypeScript + TailwindCSS + Storybook project featuring **InputField** and **DataTable** components.
Built to match the assignment requirements with scalable structure and full Storybook docs.

## ✨ What you get
- React + Vite + TypeScript
- TailwindCSS (dark mode supported)
- Storybook 8 (Vite builder) with Docs, A11y, Interactions
- `InputField` with variants, sizes, invalid/disabled/loading, helper & error text, optional clear and password toggle
- `DataTable` with sorting, row selection, loading and empty states
- Example stories and an app demo page

---

## 📦 Prerequisites
- **Node.js >= 18** and **npm >= 9**
- Git (optional but recommended)

---

## 🧰 Install & Run (no errors)
1. **Extract** the zip anywhere (e.g., Desktop).
2. Open the folder in VS Code or your terminal.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the dev app (Vite):
   ```bash
   npm run dev
   ```
   Open the URL shown in the terminal (usually http://localhost:5173).

5. Run Storybook:
   ```bash
   npm run storybook
   ```
   Open http://localhost:6006 to explore docs, states, variants, accessibility, and controls.

6. **Build** (optional):
   ```bash
   npm run build && npm run preview
   ```

---

## 🗂️ Project structure
```
frontend-components-starter/
├─ .storybook/                # Storybook configuration
├─ src/
│  ├─ components/
│  │  ├─ InputField/
│  │  │  ├─ InputField.tsx
│  │  │  └─ InputField.stories.tsx
│  │  └─ DataTable/
│  │     ├─ DataTable.tsx
│  │     └─ DataTable.stories.tsx
│  ├─ lib/
│  │  └─ cn.ts                # classNames helper
│  ├─ App.tsx                 # demo page
│  ├─ index.css               # Tailwind styles
│  └─ main.tsx                # app entry
├─ index.html
├─ package.json
├─ tailwind.config.ts
├─ postcss.config.js
├─ vite.config.ts
└─ README.md
```

---

## 🧪 Testing the components quickly
- Open Storybook and use the **Controls** panel to switch variants (`filled | outlined | ghost`), sizes, and states.
- Toggle **Theme** in the toolbar to check light/dark rendering.
- For `DataTable`, click column headers to sort; use the checkbox to select rows (watch the Actions panel).

---

## ♿ Accessibility notes
- **InputField**: `aria-invalid`, `aria-describedby`, focus ring, visible error text. Loading uses `role="status"` with `aria-busy`.
- **DataTable**: header sort announces via `aria-sort`, row checkboxes are labelled, and the table has clear focusable controls.

---

## 🌐 Deployment
- **Chromatic**: `npx chromatic --project-token=...` after installing `chromatic` dev dependency.
- **Vercel**: Import the repo; build command `npm run build`; output directory `dist` (for Storybook, `npm run build-storybook` with `storybook-static`).

---

## 🔧 Tips to avoid errors
- If Storybook fails to start, delete `.storybook/out` and try again.
- Use **Node 18+**; older Node versions can cause Vite or Storybook issues.
- If Tailwind styles don’t appear in Storybook, ensure `import '../src/index.css'` exists in `.storybook/preview.ts`.

Happy building!
# frontend-components-starter
