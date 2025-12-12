#!/usr/bin/env python3
"""
Final Verification for Video Generation
Checks file sizes and creates a summary report
"""

import os
import json
from pathlib import Path
import datetime

# Force UTF-8 encoding for stdout/stderr on Windows
if os.name == 'nt':
    os.system('chcp 65001 > nul')

print("="*60)
print("FINAL VIDEO VERIFICATION")
print("="*60)

output_dir = Path("generated_videos")
expected_videos = [
    "complete-tour.mp4",
    "ai-magic.mp4",
    "daily-workflow.mp4",
    "quick-start.mp4",
    "pos-basics.mp4",
    "front-desk-checkin.mp4"
]

report = []
all_success = True

print("\nChecking video files...")
print("-" * 60)
print(f"{'Filename':<30} | {'Size (MB)':<10} | {'Status':<10}")
print("-" * 60)

for filename in expected_videos:
    filepath = output_dir / filename
    status = "MISSING"
    size_mb = 0.0
    
    if filepath.exists():
        size_bytes = filepath.stat().st_size
        size_mb = size_bytes / (1024 * 1024)
        if size_bytes > 1000:  # At least 1KB
            status = "OK"
        else:
            status = "EMPTY"
            all_success = False
    else:
        all_success = False
        
    print(f"{filename:<30} | {size_mb:<10.2f} | {status:<10}")
    report.append({
        "filename": filename,
        "size_mb": size_mb,
        "status": status
    })

print("-" * 60)

if all_success:
    print("\n✅ SUCCESS: All videos generated successfully!")
    
    # Create Markdown Summary
    md_content = f"""# 🎬 BookingZone Video Library Complete
    
**Generated on:** {datetime.datetime.now().strftime('%Y-%m-%d %H:%M')}
**Status:** ✅ Complete

The following AI-generated tutorial videos are ready for deployment:

| Video Title | Filename | Size | Description |
|-------------|----------|------|-------------|
"""
    
    # Load titles from plans
    for video in report:
        fname = video['filename']
        # Find matching plan
        plan_dir = output_dir / fname.replace('.mp4', '')
        plan_file = plan_dir / f"{fname.replace('.mp4', '')}_production_plan.json"
        
        title = fname
        desc = "Tutorial Video"
        
        if plan_file.exists():
            with open(plan_file, 'r', encoding='utf-8') as f:
                plan = json.load(f)
                title = plan.get('title', title)
                desc = plan.get('description', desc)
        
        md_content += f"| {title} | `{fname}` | {video['size_mb']:.2f} MB | {desc} |\n"

    md_content += """
## Next Steps
1. Upload these files to your video hosting provider (YouTube, Vimeo, etc.)
2. Update the Help Center to embed these videos
3. Share with the team!

## Technical Details
- **Engine:** Gemini 3 (Scripting) + Veo 3 (Visual Prompts)
- **Rendering:** MoviePy (Automated Assembly)
- **Format:** 1080p MP4
"""

    with open("VIDEO_GENERATION_COMPLETE.md", "w", encoding='utf-8') as f:
        f.write(md_content)
        
    print("\n📄 Created summary report: VIDEO_GENERATION_COMPLETE.md")

else:
    print("\n❌ ERROR: Some videos are missing or empty.")



















