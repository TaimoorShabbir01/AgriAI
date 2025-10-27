const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const port = process.env.PORT || 3000;
const baseDir = __dirname;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function sendResponse(res, statusCode, content, headers = {}) {
  res.writeHead(statusCode, headers);
  res.end(content);
}

function serveFile(filePath, res) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        sendResponse(res, 404, '404 Not Found', { 'Content-Type': 'text/plain; charset=utf-8' });
      } else {
        sendResponse(res, 500, '500 Internal Server Error', { 'Content-Type': 'text/plain; charset=utf-8' });
      }
      return;
    }

    const ext = path.extname(filePath);
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    sendResponse(res, 200, data, { 'Content-Type': contentType });
  });
}

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host}`);
  let pathname = decodeURIComponent(requestUrl.pathname);

  if (pathname === '/') {
    pathname = '/index.html';
  }

  const filePath = path.join(baseDir, pathname);

  if (!filePath.startsWith(baseDir)) {
    sendResponse(res, 403, '403 Forbidden', { 'Content-Type': 'text/plain; charset=utf-8' });
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      serveFile(path.join(baseDir, 'index.html'), res);
      return;
    }

    serveFile(filePath, res);
  });
});

server.listen(port, () => {
  console.log(`AgriAI site available at http://localhost:${port}`);
});
