# KachaBazar — Frontend Only

A static, browser-only KachaBazar marketplace demo built with plain HTML, CSS, and JavaScript.

There is **no backend, database, API server, build step, or package installation** required.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For local development, you can also use the VS Code Live Server extension.

## Deploy to GitHub Pages

1. Create a GitHub repository (for example, `kachabazar-frontend`).
2. Upload all files and folders from this project to the repository.
3. Make sure the default branch is named `main`.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **GitHub Actions**.
6. Push to `main` (or run the workflow manually from **Actions**).

The included workflow publishes the static site automatically. Your website URL will appear in the workflow's deployment environment and in **Settings → Pages**.

## Files

```text
kachabazar-frontend/
├── .github/
│   └── workflows/
│       └── pages.yml
├── .gitignore
├── .nojekyll
├── index.html
├── kachabazar.css
├── kachabazar.js
├── README.md
└── LICENSE
```

## What works in this frontend demo

- Buyer/seller role selection and simulated sign-in
- Product browsing, search, category filtering, and sorting
- Shopping basket and quantity controls
- Demo checkout flow
- Seller dashboard and product listing form
- Product photo preview in the browser
- Demo chat interface
- Responsive page styling

## Demo-only limitations

This is frontend-only. Sign-in is simulated; no user account is created and no credentials are sent or stored by an authentication service. Products/listings, basket, orders, and chat are demo interactions in the browser. Checkout does not process payments. Do not enter real passwords or sensitive information.

A real production marketplace would require a separately built backend for authentication, authorization, data storage, validation, and payment processing.

## License

MIT
