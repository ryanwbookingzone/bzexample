const express = require('express');
const next = require('next');
const http = require('http');
const { Server } = require('socket.io');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const PORT = 3000;

app.prepare().then(() => {
  const server = express();
  const httpServer = http.createServer(server);
  const io = new Server(httpServer);

  // Agent State
  let browser = null;
  let page = null;

  // Helper: Run PowerShell Script
  const runScript = (scriptName, args = []) => {
    return new Promise((resolve, reject) => {
      const scriptPath = path.join(__dirname, '..', 'scripts', scriptName);
      const ps = spawn('powershell.exe', ['-ExecutionPolicy', 'Bypass', '-File', scriptPath, ...args]);
      
      let output = '';
      
      ps.stdout.on('data', (data) => {
        output += data.toString();
      });

      ps.stderr.on('data', (data) => {
        console.error(`PS Error: ${data}`);
      });

      ps.on('close', (code) => {
        if (code === 0) resolve(output.trim());
        else reject(new Error(`Script failed with code ${code}`));
      });
    });
  };

  io.on('connection', (socket) => {
    console.log('Client connected');

    socket.on('command', async (msg) => {
      console.log('Received command:', msg);
      socket.emit('status', { type: 'info', message: `Processing: "${msg}"` });

      try {
        const lowerMsg = msg.toLowerCase();

        // --- BRAIN: Simple Command Parser ---
        
        // 1. Launch Apps
        if (lowerMsg.startsWith('open ') || lowerMsg.startsWith('launch ')) {
          const appName = lowerMsg.replace(/^(open|launch)\s+/, '');
          await runScript('launch_app.ps1', ['-appName', appName]);
          socket.emit('status', { type: 'success', message: `Launched ${appName}` });
        }
        
        // 2. Type Text
        else if (lowerMsg.startsWith('type ')) {
          const text = msg.substring(5); // Keep case
          await runScript('keyboard_type.ps1', ['-text', text]);
          socket.emit('status', { type: 'success', message: `Typed text` });
        }

        // 3. Screenshot
        else if (lowerMsg.includes('screenshot') || lowerMsg.includes('look')) {
          await runScript('take_screenshot.ps1');
          // Add cache buster to force refresh
          const timestamp = Date.now();
          socket.emit('screenshot', { url: `/screenshot.png?t=${timestamp}` });
          socket.emit('status', { type: 'success', message: `Screenshot captured` });
        }

        // 4. Browser Automation (Playwright)
        else if (lowerMsg.startsWith('browse ') || lowerMsg.startsWith('goto ')) {
          const url = lowerMsg.split(' ')[1];
          if (!browser) {
            browser = await chromium.launch({ headless: false }); // Show browser!
            page = await browser.newPage();
          }
          await page.goto(url.startsWith('http') ? url : `https://${url}`);
          socket.emit('status', { type: 'success', message: `Navigated to ${url}` });
        }

        else if (lowerMsg.includes('close browser')) {
          if (browser) {
            await browser.close();
            browser = null;
            page = null;
            socket.emit('status', { type: 'success', message: `Browser closed` });
          }
        }

        else {
          socket.emit('status', { type: 'warning', message: "I don't understand that command yet. Try 'open calc', 'type hello', 'screenshot', or 'browse google.com'" });
        }

      } catch (err) {
        console.error(err);
        socket.emit('status', { type: 'error', message: err.message });
      }
    });
  });

  // Serve screenshot from public
  server.use(express.static(path.join(__dirname, '..', 'public')));

  server.all('*', (req, res) => {
    return handle(req, res);
  });

  httpServer.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://localhost:${PORT}`);
  });
});

