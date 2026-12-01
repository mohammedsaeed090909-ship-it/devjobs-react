# ▲ DevJobs

A remote jobs board built with React and TypeScript. Search thousands of remote roles, filter by seniority, save your favorites, and apply in one click.

**[Live demo → devjobs-react-ten.vercel.app](https://devjobs-react-ten.vercel.app)**

<!-- Add a screenshot: save it as docs/screenshot.png, then uncomment the line below -->
<!-- ![DevJobs screenshot](docs/screenshot.png) -->

## Features

- **Search** jobs by keyword, with debounced input
- **Filter** by seniority level
- **Load more** pagination
- **Job details** page with the full, sanitized description
- **Saved jobs** stored in `localStorage`, with a live counter in the navbar
- **Responsive** layout, from phone to desktop
- Minimal monochrome design inspired by the Vercel design system

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React, TypeScript, Vite |
| Routing | React Router |
| UI | React Bootstrap with custom CSS |
| Security | DOMPurify (job descriptions arrive as HTML) |
| Hosting | Vercel |

## Getting started

Requires Node.js 18 or later.

```bash
git clone https://github.com/<your-username>/devjobs-react.git
cd devjobs-react
npm install
npm run dev
```

Then open http://localhost:5173.

Other scripts:

```bash
npm run build     # type-check and build for production
npm run preview   # preview the production build locally
```

## Project structure

```
src/
├── Component/    # Navbar, Hero, JobCard, Footer
├── pages/        # Home, Jobs, JobDetails, Saved, About, NotFound
├── hooks/        # useJobs, useDebounce, useLocalStorage
├── context/      # FavoritesContext
├── styles/       # global.css + one stylesheet per component or page
├── types/        # Job and API response types
└── utils/        # formatSalary
```

## How the API is called

The Himalayas API does not send CORS headers, so the browser cannot call it directly. The app calls `/api/jobs/...` on its own origin, and that path is proxied to Himalayas:

- **Development:** the proxy is configured in `vite.config.ts`.
- **Production:** rewrites in `vercel.json` do the same job, and also send every other path to `index.html` so React Router works on refresh.

## Data source

Job listings are provided by [Himalayas](https://himalayas.app) through their free [Remote Jobs API](https://himalayas.app/docs/remote-jobs-api). Every Apply button opens the job's page on Himalayas.

## Roadmap

- [ ] Keep search and filters in the URL, so results are shareable
- [ ] More filters: employment type and country
- [ ] Serverless function with an API key for higher rate limits
- [ ] Dark mode

## Author

Built by **<your-name>**. [GitHub](https://github.com/<your-username>) · [LinkedIn](https://www.linkedin.com/in/<your-profile>)
