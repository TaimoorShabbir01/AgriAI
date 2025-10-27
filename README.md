# AgriAI Marketing Site

This project contains a static marketing website for AgriAI. The site can be hosted locally with the included Node.js server and viewed in any modern browser.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later

## Local development

Run the server and visit the site in your browser.

```bash
npm start
```

By default the site is served at [http://localhost:3000](http://localhost:3000). To use a different port, set the `PORT` environment variable before starting the server:

```bash
PORT=4000 npm start
```

## Project structure

- `index.html` – Landing page markup.
- `styles.css` – Styles for the marketing layout and responsive design.
- `server.js` – Lightweight Node server to host the static site locally.
- `package.json` – NPM metadata and start script.

## License

MIT
