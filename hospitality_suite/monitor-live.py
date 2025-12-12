#!/usr/bin/env python3
"""
🤖 LIVE AUTONOMOUS HEALTH MONITOR
Shows real-time monitoring with visible logs
"""

import os
import sys
import subprocess
import time
import requests
from pathlib import Path
from datetime import datetime
import json

class LiveHealthMonitor:
    """Health monitor with live console output"""
    
    def __init__(self):
        self.project_root = Path(__file__).parent.resolve()
        self.monitoring = True
        self.check_count = 0
        self.learned_solutions_file = self.project_root / "learned_solutions.json"
        self.learned_solutions = self.load_learned_solutions()
        
        # Service endpoints
        self.endpoints = {
            "frontend": "http://localhost:3000",
            "backend": "http://localhost:8000"
        }
        
        # Health tracking
        self.health_history = []
        self.fixes_applied = []
    
    def log(self, message: str, level: str = "INFO"):
        """Log with timestamp and color"""
        timestamp = datetime.now().strftime("%H:%M:%S")
        
        colors = {
            "INFO": "\033[96m",      # Cyan
            "SUCCESS": "\033[92m",   # Green
            "WARN": "\033[93m",      # Yellow
            "ERROR": "\033[91m",     # Red
            "HEADER": "\033[95m",    # Magenta
            "RESET": "\033[0m"       # Reset
        }
        
        color = colors.get(level, colors["RESET"])
        reset = colors["RESET"]
        
        print(f"{color}[{timestamp}] [{level}] {message}{reset}")
        sys.stdout.flush()  # Force immediate output
    
    def load_learned_solutions(self):
        """Load learned solutions from JSON"""
        if self.learned_solutions_file.exists():
            try:
                with open(self.learned_solutions_file, 'r') as f:
                    solutions = json.load(f)
                self.log(f"Loaded {sum(len(v) for v in solutions.values())} learned solutions", "INFO")
                return solutions
            except:
                return {}
        return {}
    
    def save_learned_solutions(self):
        """Save learned solutions to JSON"""
        with open(self.learned_solutions_file, 'w') as f:
            json.dump(self.learned_solutions, f, indent=2)
    
    def check_service_health(self, service_name: str, url: str):
        """Check if a service is healthy"""
        try:
            response = requests.get(url, timeout=5)
            
            if response.status_code == 200:
                content = response.text.lower()
                content_length = len(response.text)
                
                # Deep inspection for build errors
                if 'cannot get' in content or content_length < 100:
                    self.log(f"{service_name}: BUILD ERROR (404 or empty page)", "ERROR")
                    return False, "build_error"
                elif 'module not found' in content or "can't resolve" in content:
                    self.log(f"{service_name}: MISSING MODULE ERROR", "ERROR")
                    return False, "missing_module"
                else:
                    self.log(f"{service_name}: ✅ HEALTHY (200 OK, {content_length} bytes)", "SUCCESS")
                    return True, None
            else:
                self.log(f"{service_name}: HTTP {response.status_code}", "WARN")
                return False, f"http_{response.status_code}"
                
        except requests.exceptions.ConnectionError:
            self.log(f"{service_name}: ❌ CONNECTION REFUSED", "ERROR")
            return False, "connection_refused"
        except requests.exceptions.Timeout:
            self.log(f"{service_name}: ⏱️ TIMEOUT", "WARN")
            return False, "timeout"
        except Exception as e:
            self.log(f"{service_name}: ERROR - {str(e)[:50]}", "ERROR")
            return False, "unknown_error"
    
    def auto_fix_frontend(self, error_type: str):
        """Auto-fix frontend issues"""
        self.log("🔧 Attempting auto-fix for frontend...", "INFO")
        frontend_dir = self.project_root / "erp-frontend"
        
        try:
            if error_type == "missing_module":
                self.log("📦 Running npm install to fix missing modules...", "INFO")
                result = subprocess.run(
                    "npm install",
                    shell=True,
                    cwd=frontend_dir,
                    capture_output=True,
                    text=True,
                    timeout=120
                )
                
                if result.returncode == 0:
                    self.log("✅ npm install completed successfully!", "SUCCESS")
                    self.learn_from_fix("missing_module", "npm install", True)
                    return True
                else:
                    self.log(f"❌ npm install failed: {result.stderr[:100]}", "ERROR")
                    return False
            
            elif error_type in ["connection_refused", "build_error"]:
                # Kill hung processes
                self.log("🔪 Killing hung Node processes...", "INFO")
                subprocess.run("taskkill /F /IM node.exe /T", shell=True, capture_output=True)
                time.sleep(2)
                
                # Clear Next.js cache
                self.log("🗑️ Clearing Next.js cache...", "INFO")
                next_cache = frontend_dir / ".next"
                if next_cache.exists():
                    import shutil
                    shutil.rmtree(next_cache)
                    self.log("✅ Cache cleared", "SUCCESS")
                
                # Restart dev server in background
                self.log("🚀 Restarting dev server...", "INFO")
                subprocess.Popen(
                    "npm run dev",
                    shell=True,
                    cwd=frontend_dir,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL
                )
                
                self.log("⏳ Waiting 20 seconds for server to start...", "INFO")
                time.sleep(20)
                
                # Verify fix
                healthy, _ = self.check_service_health("Frontend", self.endpoints["frontend"])
                if healthy:
                    self.log("✅ Frontend successfully restarted!", "SUCCESS")
                    self.learn_from_fix(error_type, "kill + clear cache + restart", True)
                    return True
                else:
                    self.log("❌ Frontend still unhealthy after restart", "ERROR")
                    return False
            
            return False
            
        except Exception as e:
            self.log(f"❌ Auto-fix failed: {str(e)}", "ERROR")
            return False
    
    def learn_from_fix(self, error_type: str, solution: str, success: bool):
        """Learn from successful fixes"""
        if error_type not in self.learned_solutions:
            self.learned_solutions[error_type] = []
        
        self.learned_solutions[error_type].append({
            "solution": solution,
            "success": success,
            "timestamp": datetime.now().isoformat(),
            "count": 1
        })
        
        self.save_learned_solutions()
        self.log(f"🧠 LEARNED: '{error_type}' → '{solution}'", "SUCCESS")
    
    def print_header(self):
        """Print monitoring header"""
        os.system('cls' if os.name == 'nt' else 'clear')
        print("\n" + "="*70)
        print("🤖 LIVE AUTONOMOUS HEALTH MONITOR")
        print("="*70)
        print(f"Started: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print(f"Learned Solutions: {sum(len(v) for v in self.learned_solutions.values())}")
        print(f"Check Interval: 30 seconds")
        print("="*70 + "\n")
        sys.stdout.flush()
    
    def run_check(self):
        """Run a single health check"""
        self.check_count += 1
        self.log(f"🔍 HEALTH CHECK #{self.check_count}", "HEADER")
        
        # Check frontend
        frontend_healthy, frontend_error = self.check_service_health(
            "Frontend", 
            self.endpoints["frontend"]
        )
        
        # Check backend
        backend_healthy, backend_error = self.check_service_health(
            "Backend", 
            self.endpoints["backend"]
        )
        
        # Auto-fix if needed
        if not frontend_healthy and frontend_error:
            self.log(f"🚨 Frontend issue detected: {frontend_error}", "WARN")
            
            # Check if we have a learned solution
            if frontend_error in self.learned_solutions:
                self.log(f"🤖 Applying learned solution for '{frontend_error}'...", "INFO")
            
            # Attempt fix
            success = self.auto_fix_frontend(frontend_error)
            if success:
                self.fixes_applied.append({
                    "service": "frontend",
                    "error": frontend_error,
                    "timestamp": datetime.now().isoformat()
                })
        
        print()  # Empty line for readability
        sys.stdout.flush()
    
    def run(self):
        """Run the live monitor"""
        self.print_header()
        
        try:
            while self.monitoring:
                self.run_check()
                
                self.log(f"⏳ Next check in 30 seconds... (Ctrl+C to stop)", "INFO")
                print("-" * 70 + "\n")
                sys.stdout.flush()
                
                time.sleep(30)
                
        except KeyboardInterrupt:
            self.log("\n👋 Monitoring stopped by user", "INFO")
            self.log(f"Total checks performed: {self.check_count}", "INFO")
            self.log(f"Total fixes applied: {len(self.fixes_applied)}", "INFO")
            self.log(f"Solutions learned: {sum(len(v) for v in self.learned_solutions.values())}", "INFO")


def main():
    monitor = LiveHealthMonitor()
    monitor.run()


if __name__ == "__main__":
    main()

