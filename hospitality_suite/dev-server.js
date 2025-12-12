/**
 * Development Server for Hospitality Suite Demo
 * Serves the demo HTML files and static assets
 */

const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS and remove CSP headers
app.use(cors());
app.use((req, res, next) => {
  res.removeHeader('Content-Security-Policy');
  next();
});

// Serve static files from public directory
app.use('/assets/hospitality_suite', express.static(path.join(__dirname, 'hospitality_suite/public')));

// Serve demo files as static
app.use('/demo', express.static(path.join(__dirname, 'demo')));

// Routes - serve HTML files directly
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo/launch_demo.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/consumer', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo/consumer-v3.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/consumer-v2', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo/consumer-v2.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/consumer-v3', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo/consumer-v3.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/operator', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo/operator-v2.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/operator-v2', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo/operator-v2.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/marketplace', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo/marketplace.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

// Also serve operator.html directly
app.get('/operator.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo/operator.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/consumer.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo/consumer.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/modern-desk', (req, res) => {
  res.sendFile(path.join(__dirname, 'hospitality_suite/www/modern-desk.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/modern-desk.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'hospitality_suite/www/modern-desk.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/kitchen-display', (req, res) => {
  res.sendFile(path.join(__dirname, 'hospitality_suite/www/kitchen-display.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

app.get('/kitchen-display.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'hospitality_suite/www/kitchen-display.html'), {
    headers: {
      'Content-Type': 'text/html'
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Hospitality Suite Dev Server Running' });
});

// Start server
app.listen(PORT, () => {
  console.log('\n🚀 Hospitality Suite Dev Server Running!\n');
  console.log('📍 URLs:');
  console.log(`   🏠 Main Launcher:   http://localhost:${PORT}/`);
  console.log(`   🎬 Consumer (Video): http://localhost:${PORT}/consumer`);
  console.log(`   👨‍💼 Operator Dashboard: http://localhost:${PORT}/operator`);
  console.log(`   🛒 Marketplace:      http://localhost:${PORT}/marketplace`);
  console.log(`\n✨ Open http://localhost:${PORT}/ in your browser\n`);
  console.log('Press Ctrl+C to stop the server\n');
});

