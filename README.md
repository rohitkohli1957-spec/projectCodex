# React Hello World

A small, responsive and interactive Hello World application built with React and Vite.

## Features

- Responsive dark-themed welcome screen
- Interactive click counter using React state
- Reset counter action
- Accessible button focus states and live counter announcement

## Requirements

- Node.js 18 or newer
- npm

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
projectCodex/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── main.jsx
```

## Contribution workflow

- Make changes on a dedicated feature branch; do not commit directly to `main`.
- Open a pull request targeting `main` for every proposed change.
- Run the build and browser tests before requesting review.
- Merge only after the repository owner has reviewed and approved the pull request.
