const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml'
};

const citiesData = JSON.parse(fs.readFileSync('./cities-data.json', 'utf-8'));

const generateCityPage = (citySlug) => {
    const cityData = citiesData[citySlug];
    if (!cityData) return null;
    
    const template = fs.readFileSync('./city-template.html', 'utf-8');
    return template
        .replace(/\{\{CITY_NAME\}\}/g, cityData.name)
        .replace(/\{\{CITY_DATA\}\}/g, JSON.stringify(cityData));
};

const server = http.createServer((req, res) => {
    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    let pathname = parsedUrl.pathname;
    
    // Handle city pages
    if (pathname.startsWith('/city/')) {
        const citySlug = pathname.replace('/city/', '').replace(/\/$/, '');
        const cityPage = generateCityPage(citySlug);
        
        if (cityPage) {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(cityPage, 'utf-8');
            return;
        } else {
            fs.readFile('./city-not-found.html', (err, content) => {
                if (err) {
                    res.writeHead(404, { 'Content-Type': 'text/html' });
                    res.end('<h1>404 - City Not Found</h1>');
                } else {
                    res.writeHead(404, { 'Content-Type': 'text/html' });
                    res.end(content, 'utf-8');
                }
            });
            return;
        }
    }
    
    let filePath = '.' + pathname;
    if (filePath === './') filePath = './index.html';
    
    // Handle clean URLs - add .html if no extension
    if (!path.extname(filePath) && filePath !== './') {
        filePath += '.html';
    }

    const extname = path.extname(filePath);
    const contentType = mimeTypes[extname] || 'application/octet-stream';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404);
                res.end('404 Not Found');
            } else {
                res.writeHead(500);
                res.end('Server Error: ' + err.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
    console.log(`Try: http://localhost:${PORT}/city/new-york`);
    console.log(`Try: http://localhost:${PORT}/city/los-angeles`);
});
