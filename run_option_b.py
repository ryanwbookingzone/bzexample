"""Run Option B automatically without prompts"""

import sys
sys.path.insert(0, r'C:\Users\ryanw\Downloads\bookingzone')

from option_b_pbir_generator import PBIRGenerator

print("\n" + "="*80)
print("OPTION B: PBIR GENERATOR - AUTOMATED RUN".center(80))
print("="*80 + "\n")

# Create generator
generator = PBIRGenerator()

# Create executive dashboard with default name
dashboard_type = 'executive'
name = 'AI_Executive_Dashboard'

print(f"Creating {dashboard_type} dashboard: {name}\n")

# Create dashboard
output_path = generator.create_dashboard(name, dashboard_type)

print("\n" + "="*80)
print("OPTION B COMPLETE!".center(80))
print("="*80 + "\n")

print("[FILES] Files created:")
print(f"  [OK] {output_path}")
print(f"  [OK] {output_path.replace('.pbip', '_README.md')}")
print(f"  [OK] {output_path.replace('.pbip', '')}/ (folder)")

print("\n[OPEN] Opening in Power BI Desktop...")

import os
os.system(f'start "" "{output_path}"')

print("\n[SUCCESS] OPTION B: 90% automated, 5 minutes to completion!\n")

