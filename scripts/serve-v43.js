const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = 3556;

const server = http.createServer((req, res) => {
  let filePath = '.' + req.url;
  if (filePath === './') {
    filePath = './tools/report-v43-mcp-server.html';
  }

  const extname = path.extname(filePath);
  let contentType = 'text/html';
  
  switch (extname) {
    case '.js':
      contentType = 'text/javascript';
      break;
    case '.css':
      contentType = 'text/css';
      break;
    case '.json':
      contentType = 'application/json';
      break;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404);
        res.end('File not found');
      } else {
        res.writeHead(500);
        res.end('Server error: ' + error.code);
      }
    } else {
      res.writeHead(200, { 
        'Content-Type': contentType,
        'Access-Control-Allow-Origin': '*'
      });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}/`);
  console.log('📊 Opening browser...\n');
  
  const url = `http://localhost:${PORT}/tools/report-v43-mcp-server.html`;
  
  // Try to open in browser
  const startCommand = process.platform === 'win32' 
    ? `start chrome "${url}"` 
    : `open "${url}"`;
    
  exec(startCommand, (err) => {
    if (err) {
      console.log('⚠️  Could not auto-open browser. Please navigate to:');
      console.log(`   ${url}\n`);
    } else {
      console.log('✅ Browser opened!\n');
    }
  });
  
  console.log('Press Ctrl+C to stop the server.\n');
});





