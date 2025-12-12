#!/usr/bin/env python3
"""
[AI] CONTINUOUS HEALTH MONITOR WITH MARIADB LEARNING
Enhanced version that stores machine learning in MariaDB database

This version uses MariaDB for:
- Persistent learning across all instances
- Centralized knowledge base
- Advanced analytics
- Multi-server learning
"""

import os
import sys
import subprocess
import time
import requests
from pathlib import Path
from datetime import datetime
from typing import Dict, List, Tuple, Optional
import json

# For MariaDB connection
try:
    import mysql.connector
    MARIADB_AVAILABLE = True
except ImportError:
    MARIADB_AVAILABLE = False
    print("[WARN] mysql-connector-python not installed")
    print("       Install with: pip install mysql-connector-python")
    print("       Falling back to JSON file storage")

class HealthMonitorWithDB:
    """Health monitor with MariaDB-backed machine learning"""
    
    def __init__(self, use_mariadb: bool = True):
        self.project_root = Path(__file__).parent.resolve()
        self.monitoring = True
        self.errors_detected = []
        self.fixes_applied = []
        self.health_history = []
        self.check_interval = 30
        
        # MariaDB connection
        self.db = None
        self.use_mariadb = use_mariadb and MARIADB_AVAILABLE
        
        # Service endpoints
        self.endpoints = {
            "frontend": "http://localhost:3000",
            "backend": "http://localhost:8000"
        }
        
        # Initialize database or fallback to JSON
        if self.use_mariadb:
            self.init_database()
        else:
            self.learned_solutions = {}
            self.load_learned_solutions_from_json()
    
    def init_database(self):
        """Initialize MariaDB connection and create tables"""
        try:
            # Try to connect to MariaDB
            self.db = mysql.connector.connect(
                host="localhost",
                user="root",  # Change as needed
                password="",  # Set your password
                database="autonomous_learning"  # Will create if needed
            )
            
            self.log("Connected to MariaDB for ML storage", "SUCCESS")
            self.create_learning_tables()
            
        except mysql.connector.Error as e:
            if e.errno == 1049:  # Database doesn't exist
                self.log("Creating autonomous_learning database...", "INFO")
                # Connect without database
                conn = mysql.connector.connect(
                    host="localhost",
                    user="root",
                    password=""
                )
                cursor = conn.cursor()
                cursor.execute("CREATE DATABASE autonomous_learning")
                cursor.close()
                conn.close()
                
                # Reconnect with database
                self.init_database()
            else:
                self.log(f"MariaDB connection failed: {e}", "ERROR")
                self.log("Falling back to JSON file storage", "WARN")
                self.use_mariadb = False
                self.learned_solutions = {}
                self.load_learned_solutions_from_json()
    
    def create_learning_tables(self):
        """Create ML storage tables in MariaDB"""
        cursor = self.db.cursor()
        
        # Learned solutions table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS learned_solutions (
                id INT AUTO_INCREMENT PRIMARY KEY,
                error_type VARCHAR(255) NOT NULL,
                solution TEXT NOT NULL,
                success BOOLEAN NOT NULL,
                timestamp DATETIME NOT NULL,
                applied_count INT DEFAULT 1,
                success_rate FLOAT DEFAULT 1.0,
                avg_fix_time_seconds INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                INDEX idx_error_type (error_type),
                INDEX idx_success (success),
                INDEX idx_timestamp (timestamp)
            )
        """)
        
        # Health check history table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS health_checks (
                id INT AUTO_INCREMENT PRIMARY KEY,
                service_name VARCHAR(50) NOT NULL,
                status VARCHAR(20) NOT NULL,
                message TEXT,
                response_time_ms INT,
                timestamp DATETIME NOT NULL,
                INDEX idx_service (service_name),
                INDEX idx_timestamp (timestamp)
            )
        """)
        
        # Auto-fix history table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS auto_fixes (
                id INT AUTO_INCREMENT PRIMARY KEY,
                service_name VARCHAR(50) NOT NULL,
                issue TEXT NOT NULL,
                fix_applied TEXT NOT NULL,
                success BOOLEAN NOT NULL,
                fix_duration_seconds INT,
                timestamp DATETIME NOT NULL,
                INDEX idx_service (service_name),
                INDEX idx_success (success),
                INDEX idx_timestamp (timestamp)
            )
        """)
        
        self.db.commit()
        cursor.close()
        self.log("MariaDB learning tables created/verified", "SUCCESS")
    
    def load_learned_solutions_from_json(self):
        """Fallback: Load from JSON file"""
        solutions_file = self.project_root / "learned_solutions.json"
        if solutions_file.exists():
            try:
                with open(solutions_file, 'r') as f:
                    self.learned_solutions = json.load(f)
                self.log(f"Loaded {len(self.learned_solutions)} solutions from JSON", "INFO")
            except:
                self.learned_solutions = {}
    
    def save_learned_solutions_to_json(self):
        """Fallback: Save to JSON file"""
        solutions_file = self.project_root / "learned_solutions.json"
        with open(solutions_file, 'w') as f:
            json.dump(self.learned_solutions, f, indent=2)
    
    def learn_from_error_db(self, error_type: str, solution: str, success: bool, fix_time: int = 0):
        """Store learned solution in MariaDB"""
        if not self.use_mariadb:
            # Fallback to JSON
            return self.learn_from_error_json(error_type, solution, success)
        
        try:
            cursor = self.db.cursor()
            
            # Check if this solution already exists
            cursor.execute("""
                SELECT id, applied_count, success_rate 
                FROM learned_solutions 
                WHERE error_type = %s AND solution = %s
                LIMIT 1
            """, (error_type, solution))
            
            result = cursor.fetchone()
            
            if result:
                # Update existing solution
                solution_id, count, success_rate = result
                new_count = count + 1
                new_success_rate = ((success_rate * count) + (1 if success else 0)) / new_count
                
                cursor.execute("""
                    UPDATE learned_solutions 
                    SET applied_count = %s,
                        success_rate = %s,
                        avg_fix_time_seconds = %s,
                        timestamp = %s
                    WHERE id = %s
                """, (new_count, new_success_rate, fix_time, datetime.now(), solution_id))
                
                self.log(f"Updated solution for '{error_type}' (used {new_count} times)", "SUCCESS")
            else:
                # Insert new solution
                cursor.execute("""
                    INSERT INTO learned_solutions 
                    (error_type, solution, success, timestamp, avg_fix_time_seconds)
                    VALUES (%s, %s, %s, %s, %s)
                """, (error_type, solution, success, datetime.now(), fix_time))
                
                self.log(f"Learned new solution for '{error_type}'", "SUCCESS")
            
            self.db.commit()
            cursor.close()
            
        except Exception as e:
            self.log(f"Failed to save to MariaDB: {e}", "ERROR")
            # Fallback to JSON
            self.learn_from_error_json(error_type, solution, success)
    
    def learn_from_error_json(self, error_type: str, solution: str, success: bool):
        """Fallback: Store in JSON file"""
        if error_type not in self.learned_solutions:
            self.learned_solutions[error_type] = []
        
        self.learned_solutions[error_type].append({
            "solution": solution,
            "success": success,
            "timestamp": datetime.now().isoformat(),
            "count": 1
        })
        
        self.save_learned_solutions_to_json()
        self.log(f"Learned solution for '{error_type}' (JSON)", "SUCCESS")
    
    def get_best_solution_db(self, error_type: str) -> Optional[Dict]:
        """Get best learned solution from MariaDB"""
        if not self.use_mariadb:
            return self.get_best_solution_json(error_type)
        
        try:
            cursor = self.db.cursor(dictionary=True)
            
            # Get best solution (highest success rate, most used)
            cursor.execute("""
                SELECT solution, success_rate, applied_count, avg_fix_time_seconds
                FROM learned_solutions
                WHERE error_type = %s AND success = TRUE
                ORDER BY success_rate DESC, applied_count DESC
                LIMIT 1
            """, (error_type,))
            
            result = cursor.fetchone()
            cursor.close()
            
            return result
            
        except Exception as e:
            self.log(f"Failed to get solution from MariaDB: {e}", "ERROR")
            return self.get_best_solution_json(error_type)
    
    def get_best_solution_json(self, error_type: str) -> Optional[Dict]:
        """Fallback: Get from JSON"""
        if error_type in self.learned_solutions:
            solutions = [s for s in self.learned_solutions[error_type] if s['success']]
            if solutions:
                return solutions[-1]  # Most recent successful
        return None
    
    def log(self, message: str, level: str = "INFO"):
        """Log with timestamp"""
        timestamp = datetime.now().strftime("%H:%M:%S")
        print(f"[{timestamp}] [{level}] {message}")
    
    def generate_ml_analytics(self):
        """Generate ML analytics from MariaDB"""
        if not self.use_mariadb:
            return "MariaDB not connected - using JSON file"
        
        try:
            cursor = self.db.cursor(dictionary=True)
            
            # Get stats
            cursor.execute("SELECT COUNT(*) as total FROM learned_solutions")
            total = cursor.fetchone()['total']
            
            cursor.execute("""
                SELECT error_type, COUNT(*) as count, AVG(success_rate) as avg_success
                FROM learned_solutions
                GROUP BY error_type
                ORDER BY count DESC
            """)
            by_type = cursor.fetchall()
            
            cursor.close()
            
            report = f"""
## Machine Learning Analytics (MariaDB)

**Total Solutions Learned:** {total}

**Solutions by Error Type:**
"""
            for row in by_type:
                report += f"\n- {row['error_type']}: {row['count']} solutions ({row['avg_success']*100:.1f}% success rate)"
            
            return report
            
        except Exception as e:
            return f"Failed to generate analytics: {e}"


def main():
    """Main entry point"""
    monitor = HealthMonitorWithDB(use_mariadb=True)
    monitor.log("=" * 70, "HEADER")
    monitor.log("[AI] HEALTH MONITOR WITH MARIADB LEARNING", "HEADER")
    
    if monitor.use_mariadb:
        monitor.log("Storage: MariaDB (distributed learning enabled)", "SUCCESS")
    else:
        monitor.log("Storage: JSON file (local learning only)", "WARN")
    
    monitor.log("=" * 70, "HEADER")
    monitor.log("", "INFO")
    
    # Example usage
    monitor.log("Monitoring system health...", "INFO")
    
    # Simulate learning
    monitor.learn_from_error_db("test_error", "test_solution", True, 5)
    
    # Get best solution
    solution = monitor.get_best_solution_db("test_error")
    if solution:
        monitor.log(f"Best solution found: {solution['solution']}", "SUCCESS")
    
    monitor.log("", "INFO")
    monitor.log("Analytics:", "INFO")
    print(monitor.generate_ml_analytics())


if __name__ == "__main__":
    main()

