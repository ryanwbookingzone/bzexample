#!/usr/bin/env python3
"""
🎬 MONITORING DEMO - Shows you what the autonomous monitor does
Run this to see the monitoring in action with live logs
"""

import requests
import time
from datetime import datetime
import json
from pathlib import Path

def log(message, level="INFO"):
    """Colorful logging"""
    colors = {
        "INFO": "\033[96m",     # Cyan
        "SUCCESS": "\033[92m",  # Green  
        "WARN": "\033[93m",     # Yellow
        "ERROR": "\033[91m",    # Red
        "HEADER": "\033[95m",   # Magenta
    }
    color = colors.get(level, "\033[0m")
    reset = "\033[0m"
    timestamp = datetime.now().strftime("%H:%M:%S")
    print(f"{color}[{timestamp}] [{level}] {message}{reset}")

def check_service(name, url):
    """Check a service and return detailed status"""
    log(f"Checking {name}...", "INFO")
    
    try:
        response = requests.get(url, timeout=5)
        
        if response.status_code == 200:
            content = response.text.lower()
            length = len(response.text)
            
            # Deep inspection
            if 'module not found' in content or "can't resolve" in content:
                log(f"{name}: [ERROR] MISSING MODULE ERROR DETECTED!", "ERROR")
                log(f"  > Found 'Module not found' in page content", "ERROR")
                return "error", "missing_module"
            elif 'cannot get' in content or length < 100:
                log(f"{name}: [ERROR] BUILD ERROR (404 or empty)", "ERROR")
                return "error", "build_error"
            else:
                log(f"{name}: [OK] HEALTHY!", "SUCCESS")
                log(f"  > Status: 200 OK", "SUCCESS")
                log(f"  > Content: {length:,} bytes", "SUCCESS")
                return "healthy", None
        else:
            log(f"{name}: [WARN] HTTP {response.status_code}", "WARN")
            return "warn", f"http_{response.status_code}"
            
    except requests.exceptions.ConnectionError:
        log(f"{name}: [ERROR] NOT RUNNING (connection refused)", "ERROR")
        return "error", "connection_refused"
    except Exception as e:
        log(f"{name}: [ERROR] {str(e)[:60]}", "ERROR")
        return "error", "unknown"

def show_learned_solutions():
    """Show what the AI has learned"""
    solutions_file = Path(__file__).parent / "learned_solutions.json"
    
    if solutions_file.exists():
        with open(solutions_file, 'r') as f:
            solutions = json.load(f)
        
        total = sum(len(v) for v in solutions.values())
        log(f"[AI] HAS LEARNED {total} SOLUTION(S):", "HEADER")
        
        for error_type, fixes in solutions.items():
            log(f"  - {error_type}: {len(fixes)} fix(es)", "INFO")
            for fix in fixes:
                log(f"    > {fix['solution']} (last used: {fix['timestamp'][:19]})", "SUCCESS")
    else:
        log("[AI] No solutions learned yet (first run)", "INFO")

def main():
    print("\n" + "="*70)
    print("[DEMO] AUTONOMOUS MONITORING - LIVE CHECK")
    print("="*70)
    print(f"Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("="*70 + "\n")
    
    # Show learned solutions
    show_learned_solutions()
    print()
    
    # Check services
    log("[*] RUNNING HEALTH CHECKS...", "HEADER")
    print()
    
    frontend_status, frontend_error = check_service(
        "Frontend (Next.js)", 
        "http://localhost:3000"
    )
    print()
    
    backend_status, backend_error = check_service(
        "Backend (Frappe)", 
        "http://localhost:8000"
    )
    print()
    
    # Summary
    print("="*70)
    log("[SUMMARY]", "HEADER")
    
    if frontend_status == "healthy":
        log("[OK] Frontend is running perfectly!", "SUCCESS")
        log("  -> Your browser error should be FIXED now!", "SUCCESS")
    elif frontend_error == "missing_module":
        log("[WARN] Frontend has module errors - needs 'npm install'", "WARN")
    else:
        log("[ERROR] Frontend needs attention", "ERROR")
    
    if backend_status == "healthy":
        log("[OK] Backend is running!", "SUCCESS")
    else:
        log("[INFO] Backend not running (expected if not setup yet)", "INFO")
    
    print("="*70)
    print("\n[TIP] Refresh your browser to see if the error is gone!")
    print("[TIP] Run 'python monitor-live.py' for continuous monitoring\n")

if __name__ == "__main__":
    main()

