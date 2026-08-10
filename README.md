<div align="center">
  <h1><img src="https://gocart-gs.vercel.app/favicon.ico" width="20" height="20" alt="GoCart Favicon">
   GoCart</h1>
  <p>
    An open-source multi-vendor e-commerce platform built with Next.js and Tailwind CSS.
  </p>
  <p>
    <a href="https://github.com/GreatStackDev/goCart/blob/main/LICENSE.md"><img src="https://img.shields.io/github/license/GreatStackDev/goCart?style=for-the-badge" alt="License"></a>
    <a href="https://github.com/GreatStackDev/goCart/pulls"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge" alt="PRs Welcome"></a>
    <a href="https://github.com/GreatStackDev/goCart/issues"><img src="https://img.shields.io/badge/issues-open-blue.svg?style=for-the-badge" alt="Issues"></a>
  </p>
</div>

---

## 📖 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#-tech-stack)
- [🚀 Getting Started](#-getting-started)
- [🧪 Testing](#-testing)
- [✅ Accessibility](#-accessibility)
- [🤝 Contributing](#-contributing)
- [📜 License](#-license)

---

## Features

- **Multi-vendor marketplace** with product browsing, store pages, and order flows.
- **Responsive UI** with filters, categories, and a shopping cart.
- **Mini-cart experience** with persisted state and checkout.
- **Accessible interactions** for buttons, forms, and image content.

## 🛠️ Tech Stack <a name="-tech-stack"></a>

- **Framework:** Next.js 15
- **Styling:** Tailwind CSS 4
- **State management:** Redux Toolkit
- **Icons:** Lucide React
- **Testing:** Vitest + React Testing Library

## 🚀 Getting Started <a name="-getting-started"></a>

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing <a name="-testing"></a>

Run unit tests with:

```bash
npm test
```

## 🚀 Deploying to Vercel

1. Push the repository to GitHub.
2. Sign in to Vercel and import the GitHub repo.
3. Use `npm install` as the install command and `npm run build` as the build command.
4. Set the root directory to the project root and deploy.

This project is already configured for Vercel with `next.config.mjs` and `vercel.json`.

## ✅ Accessibility <a name="-accessibility"></a>

This app includes:

- keyboard-friendly `button` controls
- semantic form labels and input associations
- `aria-label` attributes for modal and navigation interactions
- meaningful image alternative text

## 🤝 Contributing <a name="-contributing"></a>

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## 📜 License <a name="-license"></a>

MIT License — see [LICENSE.md](./LICENSE.md).
