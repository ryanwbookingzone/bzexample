#!/usr/bin/env python3
"""
🤖 AUTONOMOUS MONITOR WITH TODO GENERATION
Analyzes your system and generates a prioritized list of what to do next
"""

import os
import sys
import subprocess
import time
import requests
from pathlib import Path
from datetime import datetime
import json

class SmartMonitor:
    """Monitor that generates actionable TODOs"""
    
    def __init__(self):
        self.project_root = Path(__file__).parent.resolve()
        self.frontend_dir = self.project_root / "erp-frontend"
        self.frappe_dir = self.project_root / "frappe-bench"
        
        # System status
        self.status = {
            "frontend": {"running": False, "healthy": False, "issues": []},
            "backend": {"running": False, "healthy": False, "issues": []},
            "database": {"running": False, "healthy": False, "issues": []},
            "dependencies": {"missing": [], "outdated": []},
        }
        
        self.todos = []
    
    def log(self, message: str, level: str = "INFO"):
        """Colorful logging"""
        colors = {
            "INFO": "\033[96m",
            "SUCCESS": "\033[92m",
            "WARN": "\033[93m",
            "ERROR": "\033[91m",
            "HEADER": "\033[95m",
            "TODO": "\033[93m",  # Yellow for TODOs
        }
        color = colors.get(level, "\033[0m")
        reset = "\033[0m"
        timestamp = datetime.now().strftime("%H:%M:%S")
        print(f"{color}[{timestamp}] [{level}] {message}{reset}")
        sys.stdout.flush()
    
    def check_frontend(self):
        """Check frontend status and generate TODOs"""
        self.log("Checking Frontend...", "INFO")
        
        try:
            # Check if Node process is running
            result = subprocess.run(
                'tasklist | findstr "node.exe"',
                shell=True,
                capture_output=True,
                text=True
            )
            self.status["frontend"]["running"] = "node.exe" in result.stdout
            
            # Check HTTP response
            response = requests.get("http://localhost:3000", timeout=5)
            
            if response.status_code == 200:
                content = response.text.lower()
                
                if 'module not found' in content or "can't resolve" in content:
                    self.status["frontend"]["healthy"] = False
                    self.status["frontend"]["issues"].append("Missing npm modules")
                    self.todos.append({
                        "priority": "HIGH",
                        "task": "Fix missing npm modules",
                        "command": "cd erp-frontend && npm install",
                        "reason": "Frontend has 'Module not found' errors"
                    })
                    self.log("[ERROR] Frontend has module errors!", "ERROR")
                else:
                    self.status["frontend"]["healthy"] = True
                    self.log("[OK] Frontend is healthy!", "SUCCESS")
            else:
                self.status["frontend"]["healthy"] = False
                self.status["frontend"]["issues"].append(f"HTTP {response.status_code}")
                self.log(f"[WARN] Frontend HTTP {response.status_code}", "WARN")
                
        except requests.exceptions.ConnectionError:
            self.status["frontend"]["running"] = False
            self.status["frontend"]["healthy"] = False
            self.status["frontend"]["issues"].append("Not running")
            self.todos.append({
                "priority": "HIGH",
                "task": "Start frontend server",
                "command": "cd erp-frontend && npm run dev",
                "reason": "Frontend is not running"
            })
            self.log("[ERROR] Frontend not running!", "ERROR")
        except Exception as e:
            self.log(f"[ERROR] Frontend check failed: {str(e)[:50]}", "ERROR")
    
    def check_backend(self):
        """Check backend/Frappe status and generate TODOs"""
        self.log("Checking Backend (Frappe)...", "INFO")
        
        # Check if Frappe bench exists
        if not self.frappe_dir.exists():
            self.status["backend"]["issues"].append("Frappe not installed")
            self.todos.append({
                "priority": "MEDIUM",
                "task": "Install Frappe Bench",
                "command": "pip install frappe-bench && bench init frappe-bench",
                "reason": "Frappe bench directory not found"
            })
            self.log("[WARN] Frappe bench not installed", "WARN")
            return
        
        # Check if Frappe is running
        try:
            response = requests.get("http://localhost:8000", timeout=5)
            self.status["backend"]["running"] = True
            self.status["backend"]["healthy"] = True
            self.log("[OK] Backend is running!", "SUCCESS")
        except requests.exceptions.ConnectionError:
            self.status["backend"]["running"] = False
            self.status["backend"]["issues"].append("Not running")
            
            # Check if site exists
            sites_dir = self.frappe_dir / "sites"
            if sites_dir.exists():
                sites = [d for d in sites_dir.iterdir() if d.is_dir() and d.name not in ['assets', 'common_site_config.json']]
                
                if sites:
                    self.todos.append({
                        "priority": "MEDIUM",
                        "task": "Start Frappe backend",
                        "command": "cd frappe-bench && bench start",
                        "reason": "Frappe is installed but not running"
                    })
                else:
                    self.todos.append({
                        "priority": "MEDIUM",
                        "task": "Create Frappe site",
                        "command": "cd frappe-bench && bench new-site hospitality.local",
                        "reason": "No Frappe site found"
                    })
            else:
                self.todos.append({
                    "priority": "MEDIUM",
                    "task": "Initialize Frappe bench",
                    "command": "cd frappe-bench && bench setup requirements",
                    "reason": "Frappe bench not properly initialized"
                })
            
            self.log("[WARN] Backend not running", "WARN")
    
    def check_database(self):
        """Check MariaDB status and generate TODOs"""
        self.log("Checking Database (MariaDB)...", "INFO")
        
        # Check if MariaDB is running
        result = subprocess.run(
            'tasklist | findstr "mysqld.exe"',
            shell=True,
            capture_output=True,
            text=True
        )
        
        if "mysqld.exe" in result.stdout:
            self.status["database"]["running"] = True
            self.status["database"]["healthy"] = True
            self.log("[OK] MariaDB is running!", "SUCCESS")
        else:
            self.status["database"]["running"] = False
            self.status["database"]["issues"].append("Not running")
            self.todos.append({
                "priority": "MEDIUM",
                "task": "Install and start MariaDB",
                "command": "Download from: https://mariadb.org/download/",
                "reason": "MariaDB is required for Frappe backend"
            })
            self.log("[WARN] MariaDB not running", "WARN")
    
    def check_dependencies(self):
        """Check for missing dependencies"""
        self.log("Checking Dependencies...", "INFO")
        
        # Check if node_modules exists
        node_modules = self.frontend_dir / "node_modules"
        if not node_modules.exists():
            self.status["dependencies"]["missing"].append("node_modules")
            self.todos.append({
                "priority": "HIGH",
                "task": "Install frontend dependencies",
                "command": "cd erp-frontend && npm install",
                "reason": "node_modules folder not found"
            })
            self.log("[WARN] node_modules not found", "WARN")
        else:
            self.log("[OK] Frontend dependencies installed", "SUCCESS")
        
        # Check for Hotel app
        hotel_app = self.frappe_dir / "apps" / "hotel" if self.frappe_dir.exists() else None
        if self.frappe_dir.exists() and not (hotel_app and hotel_app.exists()):
            self.todos.append({
                "priority": "LOW",
                "task": "Install Hotel Frappe app",
                "command": "cd frappe-bench && bench get-app hotel",
                "reason": "Hotel app not found in Frappe apps"
            })
            self.log("[INFO] Hotel app not installed", "INFO")
    
    def analyze_system(self):
        """Run all checks and generate TODO list"""
        self.log("=" * 70, "HEADER")
        self.log("AUTONOMOUS SYSTEM ANALYSIS - GENERATING TODOS", "HEADER")
        self.log("=" * 70, "HEADER")
        print()
        
        # Run all checks
        self.check_frontend()
        print()
        self.check_backend()
        print()
        self.check_database()
        print()
        self.check_dependencies()
        print()
    
    def generate_todo_list(self):
        """Generate prioritized TODO list"""
        self.log("=" * 70, "HEADER")
        self.log("GENERATED TODO LIST", "HEADER")
        self.log("=" * 70, "HEADER")
        print()
        
        if not self.todos:
            self.log("[OK] NO ISSUES FOUND - SYSTEM IS HEALTHY!", "SUCCESS")
            self.log("All services are running and configured properly.", "SUCCESS")
            return
        
        # Sort by priority
        priority_order = {"HIGH": 0, "MEDIUM": 1, "LOW": 2}
        sorted_todos = sorted(self.todos, key=lambda x: priority_order.get(x["priority"], 99))
        
        for i, todo in enumerate(sorted_todos, 1):
            priority_color = {
                "HIGH": "ERROR",
                "MEDIUM": "WARN",
                "LOW": "INFO"
            }.get(todo["priority"], "INFO")
            
            self.log(f"[{i}] [{todo['priority']}] {todo['task']}", priority_color)
            self.log(f"    Reason: {todo['reason']}", "INFO")
            self.log(f"    Command: {todo['command']}", "TODO")
            print()
        
        self.log("=" * 70, "HEADER")
        self.log(f"TOTAL TASKS: {len(sorted_todos)}", "HEADER")
        self.log("=" * 70, "HEADER")
    
    def generate_quick_start(self):
        """Generate quick-start commands"""
        if not self.todos:
            return
        
        print("\n" + "=" * 70)
        self.log("QUICK START - COPY & PASTE THESE COMMANDS:", "HEADER")
        print("=" * 70 + "\n")
        
        high_priority = [t for t in self.todos if t["priority"] == "HIGH"]
        
        if high_priority:
            self.log("HIGH PRIORITY FIXES (Do these first!):", "ERROR")
            for todo in high_priority:
                print(f"  {todo['command']}")
            print()
        
        medium_priority = [t for t in self.todos if t["priority"] == "MEDIUM"]
        if medium_priority:
            self.log("MEDIUM PRIORITY (Do these next):", "WARN")
            for todo in medium_priority:
                print(f"  {todo['command']}")
            print()
    
    def save_todo_report(self):
        """Save TODO report to file"""
        report_file = self.project_root / "TODO_REPORT.md"
        
        with open(report_file, 'w') as f:
            f.write(f"# AUTONOMOUS SYSTEM ANALYSIS - TODO REPORT\n")
            f.write(f"**Generated:** {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n\n")
            
            f.write("## System Status\n\n")
            f.write(f"- **Frontend:** {'[OK] Healthy' if self.status['frontend']['healthy'] else '[ERROR] Issues detected'}\n")
            f.write(f"- **Backend:** {'[OK] Running' if self.status['backend']['running'] else '[WARN] Not running'}\n")
            f.write(f"- **Database:** {'[OK] Running' if self.status['database']['running'] else '[WARN] Not running'}\n\n")
            
            if self.todos:
                f.write("## TODO List (Prioritized)\n\n")
                
                priority_order = {"HIGH": 0, "MEDIUM": 1, "LOW": 2}
                sorted_todos = sorted(self.todos, key=lambda x: priority_order.get(x["priority"], 99))
                
                for i, todo in enumerate(sorted_todos, 1):
                    f.write(f"### {i}. [{todo['priority']}] {todo['task']}\n")
                    f.write(f"**Reason:** {todo['reason']}\n\n")
                    f.write(f"**Command:**\n```bash\n{todo['command']}\n```\n\n")
            else:
                f.write("## [OK] No Issues Found!\n\n")
                f.write("All systems are healthy and running properly.\n")
        
        self.log(f"Report saved to: {report_file}", "SUCCESS")
    
    def run(self):
        """Run the analysis and generate TODOs"""
        self.analyze_system()
        self.generate_todo_list()
        self.generate_quick_start()
        self.save_todo_report()
        
        print("\n" + "=" * 70)
        self.log("ANALYSIS COMPLETE!", "SUCCESS")
        self.log("Check TODO_REPORT.md for full details", "INFO")
        print("=" * 70 + "\n")


def main():
    monitor = SmartMonitor()
    monitor.run()


if __name__ == "__main__":
    main()

