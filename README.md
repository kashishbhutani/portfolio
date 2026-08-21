# Kashish Bhutani — Software Engineering Portfolio

A recruiter-facing portfolio for Kashish Bhutani, a backend-first Senior Full-Stack Engineer specializing in Ruby on Rails, React, Next.js, TypeScript, AWS, and distributed systems.

## Live site

[kashishbhutani.github.io/portfolio](https://kashishbhutani.github.io/portfolio/)

## Development

```bash
npm ci
npm run dev
```

The production build is a static Next.js export configured for the `/portfolio` GitHub Pages base path.

```bash
GITHUB_ACTIONS=true NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
```

Pushing to `main` automatically deploys the `out` directory through GitHub Actions.
