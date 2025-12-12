# RCLOUD RCR2700 RFID Bridge Server

WebSocket bridge server that enables web applications to communicate with RCLOUD RCR2700 RFID card readers via serial port.

## 🎯 Features

- **Multiple Reader Support**: Manage multiple RFID readers simultaneously
- **Real-time Events**: WebSocket-based card detection events
- **Hardware Control**: Control reader LEDs and buzzers
- **Auto-reconnection**: Automatic recovery from connection drops
- **Heartbeat Monitoring**: Track reader health and connectivity
- **Cross-platform**: Works on Windows, Linux, and macOS

## 📋 Prerequisites

- Node.js 16+ 
- RCLOUD RCR2700 RFID reader hardware
- Serial port access (USB or RS232)

## 🚀 Installation

```bash
cd rfid-bridge-server
npm install
```

## ⚙️ Configuration

Edit `server.js` to configure your readers:

```javascript
const CONFIG = {
  wsPort: 8080,
  readers: [
    {
      id: 'reader-1',
      name: 'Front Desk Reader',
      devicePath: '/dev/ttyS6', // Linux: /dev/ttyS6, Windows: COM3
      baudRate: 9600,
      enabled: true
    },
    {
      id: 'reader-2',
      name: 'POS Station Reader',
      devicePath: '/dev/ttyS7', // Add more readers as needed
      baudRate: 9600,
      enabled: true
    }
  ]
};
```

### Finding Your Serial Port

**Linux:**
```bash
ls /dev/tty*
# Look for /dev/ttyS*, /dev/ttyUSB*, or /dev/ttyACM*
```

**Windows:**
```powershell
# Open Device Manager > Ports (COM & LPT)
# Look for COM3, COM4, etc.
```

**macOS:**
```bash
ls /dev/tty.*
# Look for /dev/tty.usbserial-*
```

## 🏃 Running the Server

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `ws://localhost:8080` by default.

## 📡 WebSocket Protocol

### Client → Server Messages

**Get Card UID:**
```json
{
  "type": "get_card_uid",
  "data": {
    "readerId": "reader-1"
  }
}
```

**Set Buzzer:**
```json
{
  "type": "set_buzzer",
  "data": {
    "readerId": "reader-1",
    "duration": 30
  }
}
```

**Set LED:**
```json
{
  "type": "set_led",
  "data": {
    "readerId": "reader-1",
    "color": 2,
    "mode": "flash"
  }
}
```

LED Colors:
- `1` = Red
- `2` = Green
- `3` = Blue
- `4` = Yellow
- `5` = Purple
- `6` = Cyan
- `7` = White

LED Modes:
- `gradient` = Auto color gradient
- `always` = Solid color
- `flash` = Flash once

### Server → Client Messages

**Card Detected:**
```json
{
  "type": "card_detected",
  "data": {
    "card_uid": "04A3B2C1D2E3F4",
    "reader_id": "reader-1",
    "timestamp": "2025-01-17T12:34:56.789Z",
    "read_success": true
  }
}
```

**Card Read:**
```json
{
  "type": "card_read",
  "data": {
    "card_uid": "04A3B2C1D2E3F4",
    "reader_id": "reader-1",
    "timestamp": "2025-01-17T12:34:56.789Z",
    "read_success": true
  }
}
```

**Reader Status:**
```json
{
  "type": "reader_status",
  "data": {
    "readerId": "reader-1",
    "status": "online",
    "firmware_version": "RCR-2700 v1.2.3"
  }
}
```

**Error:**
```json
{
  "type": "error",
  "data": {
    "readerId": "reader-1",
    "error": "No card detected"
  }
}
```

## 🔧 Troubleshooting

### Port Access Issues (Linux)

```bash
# Add user to dialout group
sudo usermod -a -G dialout $USER

# Or set permissions directly
sudo chmod 666 /dev/ttyS6

# Reboot for changes to take effect
sudo reboot
```

### Port Already in Use

```bash
# Check what's using the port
lsof -i :8080

# Kill process
kill -9 <PID>
```

### Reader Not Responding

1. Check physical connections
2. Verify correct serial port in config
3. Ensure correct baud rate (usually 9600)
4. Try different USB port
5. Check reader power supply

### Permission Denied (Windows)

Run Node.js as Administrator or check Device Manager for driver issues.

## 🏗️ Running as a Service

### Linux (systemd)

Create `/etc/systemd/system/rfid-bridge.service`:

```ini
[Unit]
Description=RCLOUD RFID Bridge Server
After=network.target

[Service]
Type=simple
User=yourusername
WorkingDirectory=/path/to/rfid-bridge-server
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Enable and start:
```bash
sudo systemctl enable rfid-bridge
sudo systemctl start rfid-bridge
sudo systemctl status rfid-bridge
```

### Windows (NSSM)

1. Download NSSM: https://nssm.cc/download
2. Install service:
```cmd
nssm install RFIDBridge "C:\Program Files\nodejs\node.exe" "C:\path\to\server.js"
nssm start RFIDBridge
```

## 📊 Monitoring

Check server logs:
```bash
# If running as service (Linux)
sudo journalctl -u rfid-bridge -f

# If running directly
# Logs print to console
```

## 🔒 Security Considerations

- **Firewall**: Only expose WebSocket port to trusted networks
- **Authentication**: Add authentication layer for production use
- **SSL/TLS**: Use `wss://` with certificates for production
- **Rate Limiting**: Implement request throttling to prevent abuse

## 🤝 Integration with Web App

Update your React app's `.env`:

```env
VITE_RFID_BRIDGE_URL=ws://localhost:8080
```

The `rfidReaderService.ts` in your React app will automatically connect to this server.

## 📝 License

MIT

## 🐛 Support

For issues related to:
- **Hardware**: Contact RCLOUD support
- **Bridge Server**: Open an issue in this repository
- **Web Integration**: Check React app documentation

## 🔄 Updates

To update the bridge server:

```bash
git pull
npm install
npm start
```

---

**Made with ❤️ for seamless RFID integration**

