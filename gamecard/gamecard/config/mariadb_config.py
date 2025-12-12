# -*- coding: utf-8 -*-
"""
MariaDB Connection Configuration for GameCard System
Replaces Supabase with MariaDB
"""

import os
from typing import Dict, Any
import pymysql
from contextlib import contextmanager

class MariaDBConfig:
    """
    MariaDB configuration for Five Star Parks GameCard System
    """
    
    # Default configuration
    DEFAULT_CONFIG = {
        'host': os.getenv('MARIADB_HOST', 'localhost'),
        'port': int(os.getenv('MARIADB_PORT', 3306)),
        'user': os.getenv('MARIADB_USER', 'gamecard_user'),
        'password': os.getenv('MARIADB_PASSWORD', ''),
        'database': os.getenv('MARIADB_DATABASE', 'gamecard_fivestar'),
        'charset': 'utf8mb4',
        'cursorclass': pymysql.cursors.DictCursor,
        'autocommit': False,
        'connect_timeout': 10
    }
    
    @classmethod
    def get_connection_params(cls) -> Dict[str, Any]:
        """
        Get connection parameters from environment or defaults
        """
        return cls.DEFAULT_CONFIG.copy()
    
    @classmethod
    @contextmanager
    def get_connection(cls):
        """
        Context manager for database connections
        
        Usage:
            with MariaDBConfig.get_connection() as conn:
                cursor = conn.cursor()
                cursor.execute("SELECT * FROM gamecards")
                results = cursor.fetchall()
        """
        conn = None
        try:
            params = cls.get_connection_params()
            conn = pymysql.connect(**params)
            yield conn
            conn.commit()
        except Exception as e:
            if conn:
                conn.rollback()
            raise e
        finally:
            if conn:
                conn.close()
    
    @classmethod
    def test_connection(cls) -> bool:
        """
        Test database connection
        
        Returns:
            bool: True if connection successful, False otherwise
        """
        try:
            with cls.get_connection() as conn:
                cursor = conn.cursor()
                cursor.execute("SELECT 1")
                result = cursor.fetchone()
                return result is not None
        except Exception as e:
            print(f"❌ Connection test failed: {e}")
            return False
    
    @classmethod
    def initialize_database(cls):
        """
        Initialize database with schema
        Run this once after installing MariaDB
        """
        try:
            with cls.get_connection() as conn:
                cursor = conn.cursor()
                
                # Read and execute schema file
                schema_file = os.path.join(
                    os.path.dirname(__file__),
                    '../database/mariadb_gamecard_schema.sql'
                )
                
                if not os.path.exists(schema_file):
                    print(f"❌ Schema file not found: {schema_file}")
                    return False
                
                with open(schema_file, 'r') as f:
                    schema_sql = f.read()
                
                # Execute schema (split by semicolons)
                statements = [s.strip() for s in schema_sql.split(';') if s.strip()]
                
                for statement in statements:
                    if statement:
                        cursor.execute(statement)
                
                conn.commit()
                print("✅ Database initialized successfully!")
                return True
                
        except Exception as e:
            print(f"❌ Database initialization failed: {e}")
            return False


# =====================================================
# HELPER FUNCTIONS
# =====================================================

def get_db_connection():
    """
    Get a database connection
    
    Usage:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM gamecards")
        results = cursor.fetchall()
        cursor.close()
        conn.close()
    """
    params = MariaDBConfig.get_connection_params()
    return pymysql.connect(**params)


@contextmanager
def db_transaction():
    """
    Context manager for database transactions
    
    Usage:
        with db_transaction() as cursor:
            cursor.execute("INSERT INTO ...")
            cursor.execute("UPDATE ...")
    """
    conn = None
    cursor = None
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        yield cursor
        conn.commit()
    except Exception as e:
        if conn:
            conn.rollback()
        raise e
    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()


def execute_query(sql: str, params: tuple = None, fetchone: bool = False):
    """
    Execute a SELECT query and return results
    
    Args:
        sql: SQL query string
        params: Query parameters (tuple)
        fetchone: Return single row instead of all rows
    
    Returns:
        dict or list[dict]: Query results
    """
    with db_transaction() as cursor:
        cursor.execute(sql, params)
        if fetchone:
            return cursor.fetchone()
        return cursor.fetchall()


def execute_update(sql: str, params: tuple = None) -> int:
    """
    Execute INSERT/UPDATE/DELETE query
    
    Args:
        sql: SQL query string
        params: Query parameters (tuple)
    
    Returns:
        int: Number of affected rows
    """
    with db_transaction() as cursor:
        cursor.execute(sql, params)
        return cursor.rowcount


def call_procedure(proc_name: str, args: tuple = ()) -> Any:
    """
    Call a stored procedure
    
    Args:
        proc_name: Procedure name (e.g., 'sp_issue_card')
        args: Procedure arguments (tuple)
    
    Returns:
        Result set from procedure
    """
    with db_transaction() as cursor:
        cursor.callproc(proc_name, args)
        return cursor.fetchall()


# =====================================================
# SETUP SCRIPT
# =====================================================

if __name__ == "__main__":
    print("🎮 Five Star Parks GameCard - MariaDB Setup")
    print("=" * 50)
    
    # Test connection
    print("\n1. Testing database connection...")
    if MariaDBConfig.test_connection():
        print("   ✅ Connection successful!")
    else:
        print("   ❌ Connection failed!")
        print("\nPlease check:")
        print("  - MariaDB is running")
        print("  - Database 'gamecard_fivestar' exists")
        print("  - User has correct permissions")
        print("  - Environment variables are set:")
        print("    MARIADB_HOST, MARIADB_PORT, MARIADB_USER, MARIADB_PASSWORD")
        exit(1)
    
    # Initialize database
    print("\n2. Initializing database schema...")
    if MariaDBConfig.initialize_database():
        print("   ✅ Schema created successfully!")
    else:
        print("   ❌ Schema creation failed!")
        exit(1)
    
    # Verify tables
    print("\n3. Verifying tables...")
    try:
        tables = execute_query("SHOW TABLES")
        print(f"   ✅ Found {len(tables)} tables:")
        for table in tables:
            table_name = list(table.values())[0]
            print(f"      - {table_name}")
    except Exception as e:
        print(f"   ❌ Verification failed: {e}")
        exit(1)
    
    print("\n" + "=" * 50)
    print("✅ MariaDB setup complete!")
    print("\nNext steps:")
    print("  1. Load Five Star Parks data:")
    print("     python -c 'from gamecard.gamecard.fixtures.five_star_parks_data import install_five_star_parks_data; install_five_star_parks_data()'")
    print("  2. Start the application")
    print("  3. Begin demo!")







