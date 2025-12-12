#!/usr/bin/env python3
"""
SMART STARTER: Start frontend and monitor with auto-healing
"""

import subprocess
import time
import sys
from pathlib import Path

project_root = Path(__file__).parent.resolve()
frontend_dir = project_root / "erp-frontend"

print("=" * 70)
print("[AI] SMART STARTER - Starting Frontend with Auto-Healing")
print("=" * 70)
print()

# Kill any existing Node processes
print("[*] Cleaning up any hung Node processes...")
subprocess.run("taskkill /F /IM node.exe /T", shell=True, capture_output=True, stderr=subprocess.DEVNULL)
time.sleep(2)

# Clear Next.js cache
print("[*] Clearing Next.js cache...")
next_cache = frontend_dir / ".next"
if next_cache.exists():
    import shutil
    shutil.rmtree(next_cache)
    print("[OK] Cache cleared")

# Start dev server
print("[*] Starting Next.js dev server...")
print(f"[*] Directory: {frontend_dir}")
print()

process = subprocess.Popen(
    ["npm", "run", "dev"],
    cwd=frontend_dir,
    stdout=subprocess.PIPE,
    stderr=subprocess.STDOUT,
    text=True,
    bufsize=1
)

print("[OK] Dev server starting...")
print("[*] Waiting for server to be ready...")
print()
print("Output:")
print("-" * 70)

# Show output until we see "Ready"
ready = False
for line in process.stdout:
    print(line, end='')
    if 'ready' in line.lower() or 'started' in line.lower():
        ready = True
        break
    if 'error' in line.lower():
        print()
        print("[ERROR] Server encountered an error!")
        break

if ready:
    print()
    print("=" * 70)
    print("[SUCCESS] Frontend is READY!")
    print("=" * 70)
    print()
    print("[OK] Open: http://localhost:3000")
    print("[OK] Press Ctrl+C to stop")
    print()
    
    # Keep running and show output
    try:
        for line in process.stdout:
            print(line, end='')
    except KeyboardInterrupt:
        print()
        print("[*] Stopping server...")
        process.terminate()
        print("[OK] Stopped")

sys.exit(0 if ready else 1)

