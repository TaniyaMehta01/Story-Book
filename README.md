<<<<<<< HEAD
# Storybook Component Library

A beginner-friendly React + Storybook design system built for Component Driven Development.

## Included Components
- **Button**: Supports `primary`, `secondary`, `outline`, `danger`, sizes (`small`, `medium`, `large`), `fullWidth`, and `disabled`.
- **InputField**: Supports `default`, `error`, and `success` states, helper text, error messages, input types, and `disabled`.
- **ProductCard**: Supports pricing, discount price, ratings, badges, featured styling, and `inStock` / `Out of Stock` toggle.

## Theme Toggling
Use the **Theme** dropdown in the top Storybook toolbar to switch between **Light Mode** and **Dark Mode** across all components.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run Storybook locally:
   ```bash
   npm run storybook
   ```
   Open `http://localhost:6006` in your browser.

3. Run the main React preview app (optional):
   ```bash
   npm run dev
   ```

## Static Build & Deployment

1. Build the static Storybook files:
   ```bash
   npm run build-storybook
   ```
   This creates the `storybook-static` folder.

2. Deploy to **Vercel**:
   - Push this folder to a GitHub repository.
   - Import the repo in Vercel (`vercel.json` is already configured to run `npm run build-storybook` and serve `storybook-static`).
   - Or run `npx vercel` directly from the project folder.

3. Deploy to **Chromatic** (alternative):
   ```bash
   npx chromatic --project-token=<YOUR_PROJECT_TOKEN>
   ```

