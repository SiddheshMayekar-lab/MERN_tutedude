const http = require('http');
const fs = require('fs').promises;
const path = require('path');

const routes = {
  '/': 'home.html',
  '/home': 'home.html',
  '/about': 'about.html',
  '/contact': 'contact.html',
  '/services': 'services.html'
};

async function handler(req, res) {
  const url = new URL(req.url, 'http://localhost').pathname;
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    return res.end('Method not allowed');
  }
  const css = url === '/style.css';
  const page = Object.hasOwn(routes, url) ? routes[url] : null;
  const status = css || page ? 200 : 404;
  const file = css ? path.join(__dirname, 'public', 'style.css') : path.join(__dirname, 'pages', page || '404.html');
  try {
    const content = await fs.readFile(file);
    res.writeHead(status, { 'Content-Type': css ? 'text/css; charset=utf-8' : 'text/html; charset=utf-8' });
    res.end(req.method === 'HEAD' ? undefined : content);
    console.log(`${req.method} ${url} ${status}`);
  } catch (error) {
    console.error(error.message);
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Internal server error');
  }
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  http.createServer(handler).listen(port, () => console.log(`Server running on port ${port}`));
}
module.exports = handler;
