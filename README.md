# VJ's Immigration Consultant Website

Static marketing website for VJ's Immigration Consultant, covering immigration document preparation, legal support coordination, tax services, administrative work, notary support, and DOJ & FBI Live Scan fingerprinting.

## Project Structure

```text
.
├── index.html
├── package.json
├── assets
│   ├── css
│   │   └── style.css
│   ├── images
│   └── js
│       └── script.js
└── README.md
```

## Run Locally

```bash
npm run start
```

Then open:

```text
http://localhost:8000
```

For the current local preview port used during development:

```bash
npm run start:local
```

```text
http://127.0.0.1:8002
```

## Notes

- This is a dependency-free static site.
- The main stylesheet is `assets/css/style.css`.
- The main script is `assets/js/script.js`.
- Hero and section images live in `assets/images`.

## Firebase Hosting

This project includes `firebase.json` for Firebase Hosting.

Log in and connect a Firebase project:

```bash
firebase login
firebase use --add
```

Preview locally with Firebase Hosting:

```bash
npm run firebase:serve
```

Deploy:

```bash
npm run deploy
```
