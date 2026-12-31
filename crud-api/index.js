//create a simple express.js server that: serves an html file using the fs module. has routes like/, /about, and/contact . each route should serve a separate html file.
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Helper function to read and serve an HTML file using fs
function serveHtmlFile(res, fileName) {
  const filePath = path.join(__dirname, 'views', fileName);

  fs.readFile(filePath, 'utf8', (err, htmlContent) => {
    if (err) {
      console.error(`Error reading ${fileName}:`, err.message);
      if (err.code === 'ENOENT') {
        return res.status(404).send('<h1>404 - Page Not Found</h1>');
      }
      return res.status(500).send('<h1>500 - Internal Server Error</h1>');
    }

    res.status(200).type('html').send(htmlContent);
  });
}

// Routes
app.get('/', (req, res) => {
  serveHtmlFile(res, 'index.html');
});

app.get('/about', (req, res) => {
  serveHtmlFile(res, 'about.html');
});

app.get('/contact', (req, res) => {
  serveHtmlFile(res, 'contact.html');
});

// Fallback for any undefined routes
app.use((req, res) => {
  res.status(404).send('<h1>404 - Route Not Found</h1>');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});