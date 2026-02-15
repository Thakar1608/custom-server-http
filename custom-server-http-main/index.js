const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {

    // CSS File
    if (req.url === '/style.css') {
        const css = fs.readFileSync('./views/style.css');
        res.writeHead(200, { 'Content-Type': 'text/css' });
        res.end(css);
    }

    // Home
    else if (req.url === '/' && req.method === 'GET') {
        const home = fs.readFileSync('./views/index.html', 'utf-8');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(home);
    }

    // About
    else if (req.url === '/about') {
        const about = fs.readFileSync('./views/about.html', 'utf-8');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(about);
    }

    // Contact
    else if (req.url === '/contact') {
        const contact = fs.readFileSync('./views/contact.html', 'utf-8');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(contact);
    }

    // 404
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 - Page Not Found');
    }
});

server.listen(5000, () => {
    console.log('🚀 Sports Management Server running at http://localhost:5000');
});
