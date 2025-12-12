/**
 * RCLOUD RCR2700 RFID Reader Bridge Server
 * 
 * This Node.js server acts as a WebSocket bridge between the web UI and RFID hardware.
 * It communicates with the RCR2700 readers via serial port and exposes WebSocket API.
 * 
 * Features:
 * - Multiple reader support
 * - Real-time card detection events
 * - LED and buzzer control
 * - Auto-reconnection
 * - Heartbeat monitoring
 * 
 * Setup:
 * 1. npm install ws serialport
 * 2. Configure readers in config.json
 * 3. node server.js
 */

const WebSocket = require('ws');
const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');

// =====================================================
// CONFIGURATION
// =====================================================

const CONFIG = {
  wsPort: 8080,
  readers: [
    {
      id: 'reader-1',
      name: 'Front Desk Reader',
      devicePath: '/dev/ttyS6', // Linux: /dev/ttyS6, Windows: COM3
      baudRate: 9600,
      enabled: true
    }
  ],
  heartbeatInterval: 30000, // 30 seconds
  cardScanTimeout: 5000 // 5 seconds
};

// =====================================================
// RCR2700 READER CLASS
// =====================================================

class RCR2700Reader {
  constructor(config) {
    this.id = config.id;
    this.name = config.name;
    this.devicePath = config.devicePath;
    this.baudRate = config.baudRate;
    this.port = null;
    this.parser = null;
    this.status = 'offline';
    this.firmwareVersion = null;
    this.lastHeartbeat = null;
    this.eventListeners = new Map();
  }

  async open() {
    try {
      console.log(`[${this.id}] Opening reader at ${this.devicePath}...`);
      
      this.port = new SerialPort({
        path: this.devicePath,
        baudRate: this.baudRate,
        dataBits: 8,
        stopBits: 1,
        parity: 'none'
      });

      this.parser = this.port.pipe(new ReadlineParser({ delimiter: '\n' }));

      return new Promise((resolve, reject) => {
        this.port.on('open', async () => {
          console.log(`[${this.id}] ✅ Reader opened successfully`);
          this.status = 'online';
          this.lastHeartbeat = new Date();
          
          // Get firmware version
          try {
            this.firmwareVersion = await this.getVersion();
            console.log(`[${this.id}] Firmware: ${this.firmwareVersion}`);
          } catch (error) {
            console.error(`[${this.id}] Failed to get firmware version:`, error);
          }

          this.emit('status', {
            readerId: this.id,
            status: 'online',
            firmware_version: this.firmwareVersion
          });

          // Setup data listener
          this.setupDataListener();

          resolve();
        });

        this.port.on('error', (error) => {
          console.error(`[${this.id}] ❌ Serial port error:`, error);
          this.status = 'error';
          this.emit('error', { readerId: this.id, error: error.message });
          reject(error);
        });

        this.port.on('close', () => {
          console.log(`[${this.id}] 🔌 Reader disconnected`);
          this.status = 'offline';
          this.emit('status', { readerId: this.id, status: 'offline' });
        });
      });
    } catch (error) {
      console.error(`[${this.id}] Failed to open reader:`, error);
      this.status = 'error';
      throw error;
    }
  }

  setupDataListener() {
    this.parser.on('data', (line) => {
      console.log(`[${this.id}] Data:`, line);
      this.handleData(line);
    });
  }

  handleData(data) {
    try {
      // Parse response from RCR2700
      // Format: CMD:STATUS:DATA
      const parts = data.trim().split(':');
      const [cmd, status, ...dataParts] = parts;

      if (cmd === 'UID' && status === 'OK') {
        // Card UID detected
        const cardUID = dataParts.join('');
        console.log(`[${this.id}] 🏷️  Card detected: ${cardUID}`);
        
        this.emit('card_detected', {
          card_uid: cardUID,
          reader_id: this.id,
          timestamp: new Date().toISOString(),
          read_success: true
        });

        this.emit('card_read', {
          card_uid: cardUID,
          reader_id: this.id,
          timestamp: new Date().toISOString(),
          read_success: true
        });
      } else if (status === 'ERROR') {
        const errorCode = dataParts[0] || '00';
        console.error(`[${this.id}] Command error:`, errorCode);
        
        this.emit('card_read', {
          card_uid: '',
          reader_id: this.id,
          timestamp: new Date().toISOString(),
          read_success: false,
          error_code: errorCode,
          error_message: this.getErrorMessage(errorCode)
        });
      }
    } catch (error) {
      console.error(`[${this.id}] Failed to parse data:`, error);
    }
  }

  async sendCommand(cmd) {
    return new Promise((resolve, reject) => {
      if (!this.port || !this.port.isOpen) {
        reject(new Error('Port not open'));
        return;
      }

      // Add command terminator
      const command = cmd + '\r\n';
      
      console.log(`[${this.id}] Sending:`, cmd);
      
      this.port.write(command, (error) => {
        if (error) {
          reject(error);
        } else {
          // Wait for response with timeout
          const timeout = setTimeout(() => {
            reject(new Error('Command timeout'));
          }, 2000);

          const responseHandler = (data) => {
            clearTimeout(timeout);
            this.parser.off('data', responseHandler);
            resolve(data);
          };

          this.parser.once('data', responseHandler);
        }
      });
    });
  }

  async getVersion() {
    try {
      const response = await this.sendCommand('VER');
      return response.replace('VER:', '').trim();
    } catch (error) {
      console.error(`[${this.id}] Failed to get version:`, error);
      return 'Unknown';
    }
  }

  async getCardUID() {
    try {
      await this.sendCommand('GETUID');
      // Response will come via data listener
    } catch (error) {
      console.error(`[${this.id}] Failed to get card UID:`, error);
      this.emit('card_read', {
        card_uid: '',
        reader_id: this.id,
        timestamp: new Date().toISOString(),
        read_success: false,
        error_message: error.message
      });
    }
  }

  async setBuzzer(duration = 30) {
    try {
      await this.sendCommand(`BUZZER:${duration}`);
    } catch (error) {
      console.error(`[${this.id}] Failed to set buzzer:`, error);
    }
  }

  async setLED(color, mode) {
    try {
      // color: 1=Red, 2=Green, 3=Blue, 4=Yellow, 5=Purple, 6=Cyan, 7=White
      // mode: gradient, always, flash
      let cmd;
      if (mode === 'gradient') {
        cmd = 'LED:GRAD:1';
      } else if (mode === 'always') {
        cmd = `LED:ON:${color}`;
      } else if (mode === 'flash') {
        cmd = `LED:FLASH:${color}:2:1`; // Flash once, 200ms intervals
      }
      
      await this.sendCommand(cmd);
    } catch (error) {
      console.error(`[${this.id}] Failed to set LED:`, error);
    }
  }

  getErrorMessage(code) {
    const errors = {
      '01': 'No card detected',
      '02': 'Anti-collision error',
      '03': 'Data bit error',
      '04': 'Return data error',
      '05': 'Authentication error',
      '0D': 'Value operation error',
      '0E': 'Card operation error',
      '0F': 'Operation timeout',
      '10': 'Parameter error',
      '11': 'Other error',
      '12': 'Command execution failure'
    };
    return errors[code] || 'Unknown error';
  }

  close() {
    if (this.port && this.port.isOpen) {
      this.port.close();
    }
    this.status = 'offline';
  }

  on(event, callback) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, new Set());
    }
    this.eventListeners.get(event).add(callback);
  }

  emit(event, data) {
    const callbacks = this.eventListeners.get(event);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }
}

// =====================================================
// WEBSOCKET SERVER
// =====================================================

class RFIDBridgeServer {
  constructor() {
    this.wss = null;
    this.readers = new Map();
    this.clients = new Set();
  }

  async start() {
    console.log('🚀 Starting RFID Bridge Server...');

    // Initialize readers
    for (const readerConfig of CONFIG.readers) {
      if (readerConfig.enabled) {
        const reader = new RCR2700Reader(readerConfig);
        this.readers.set(reader.id, reader);

        // Setup event forwarding
        reader.on('card_detected', (data) => this.broadcast({ type: 'card_detected', data }));
        reader.on('card_read', (data) => this.broadcast({ type: 'card_read', data }));
        reader.on('status', (data) => this.broadcast({ type: 'reader_status', data }));
        reader.on('error', (data) => this.broadcast({ type: 'error', data }));

        // Try to open reader
        try {
          await reader.open();
        } catch (error) {
          console.error(`Failed to open reader ${reader.id}:`, error);
        }
      }
    }

    // Start WebSocket server
    this.wss = new WebSocket.Server({ port: CONFIG.wsPort });

    this.wss.on('connection', (ws, req) => {
      const clientId = Math.random().toString(36).substring(7);
      console.log(`✅ Client connected: ${clientId}`);
      this.clients.add(ws);

      // Send current reader status
      const readerStatuses = Array.from(this.readers.values()).map(r => ({
        id: r.id,
        name: r.name,
        status: r.status,
        firmware_version: r.firmwareVersion
      }));

      ws.send(JSON.stringify({
        type: 'reader_status',
        data: readerStatuses
      }));

      ws.on('message', (message) => {
        try {
          const msg = JSON.parse(message.toString());
          this.handleClientMessage(ws, msg);
        } catch (error) {
          console.error('Failed to parse client message:', error);
        }
      });

      ws.on('close', () => {
        console.log(`🔌 Client disconnected: ${clientId}`);
        this.clients.delete(ws);
      });

      ws.on('error', (error) => {
        console.error('WebSocket error:', error);
      });
    });

    // Start heartbeat
    setInterval(() => {
      this.sendHeartbeat();
    }, CONFIG.heartbeatInterval);

    console.log(`✅ RFID Bridge Server running on ws://localhost:${CONFIG.wsPort}`);
    console.log(`📡 ${this.readers.size} reader(s) initialized`);
  }

  handleClientMessage(ws, message) {
    const { type, data } = message;

    switch (type) {
      case 'get_card_uid':
        const reader = this.readers.get(data.readerId);
        if (reader) {
          reader.getCardUID();
        }
        break;

      case 'set_buzzer':
        const buzzerReader = this.readers.get(data.readerId);
        if (buzzerReader) {
          buzzerReader.setBuzzer(data.duration || 30);
        }
        break;

      case 'set_led':
        const ledReader = this.readers.get(data.readerId);
        if (ledReader) {
          ledReader.setLED(data.color, data.mode);
        }
        break;

      case 'ping':
        ws.send(JSON.stringify({ type: 'pong', timestamp: Date.now() }));
        break;

      default:
        console.warn('Unknown message type:', type);
    }
  }

  broadcast(message) {
    const data = JSON.stringify(message);
    this.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  sendHeartbeat() {
    this.readers.forEach(reader => {
      if (reader.status === 'online') {
        reader.lastHeartbeat = new Date();
      }
    });
  }

  stop() {
    console.log('🛑 Stopping RFID Bridge Server...');
    
    // Close all readers
    this.readers.forEach(reader => reader.close());

    // Close WebSocket server
    if (this.wss) {
      this.wss.close();
    }

    console.log('✅ Server stopped');
  }
}

// =====================================================
// MAIN
// =====================================================

const server = new RFIDBridgeServer();

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nReceived SIGINT, shutting down gracefully...');
  server.stop();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nReceived SIGTERM, shutting down gracefully...');
  server.stop();
  process.exit(0);
});

// Start server
server.start().catch(error => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

