#!/usr/bin/env python3
"""
Renderer for Gemini 3 Video Plans
Reads production plans from generated_videos/ and renders MP4s using MoviePy
"""

import os
import sys
import json
import time
from pathlib import Path

# Force UTF-8 encoding for stdout/stderr on Windows
if sys.platform == 'win32':
    import codecs
    sys.stdout = codecs.getwriter('utf-8')(sys.stdout.buffer)
    sys.stderr = codecs.getwriter('utf-8')(sys.stderr.buffer)

print("="*60)
print("GEMINI 3 VIDEO RENDERER")
print("="*60)
print("\nRendering videos from production plans...")

# Create output directories
output_dir = Path("generated_videos")
assets_dir = Path("video_assets")
output_dir.mkdir(exist_ok=True)
assets_dir.mkdir(exist_ok=True)

# Install dependencies silently
try:
    import moviepy
    from moviepy.editor import *
    import numpy as np
except ImportError:
    print("Installing MoviePy...")
    os.system("pip install moviepy numpy -q")
    from moviepy.editor import *
    import numpy as np

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("Installing Pillow...")
    os.system("pip install Pillow -q")
    from PIL import Image, ImageDraw, ImageFont

print("Dependencies ready!\n")

def create_scene_image(scene_data, output_file, scene_number, total_scenes, video_title):
    """Create a beautiful scene image with gradient and text"""
    # Create gradient background
    img = Image.new('RGB', (1920, 1080), color=(147, 51, 234))
    draw = ImageDraw.Draw(img)
    
    # Purple to blue gradient (BookingZone Brand Colors)
    for y in range(1080):
        progress = y / 1080
        r = int(147 - (147 - 59) * progress)
        g = int(51 + (130 - 51) * progress)
        b = int(234 + (246 - 234) * progress)
        draw.rectangle([(0, y), (1920, y+1)], fill=(r, g, b))
    
    # Try to load font, fallback to default
    try:
        title_font = ImageFont.truetype("arial.ttf", 90)
        text_font = ImageFont.truetype("arial.ttf", 50)
        narration_font = ImageFont.truetype("arial.ttf", 40)
        meta_font = ImageFont.truetype("arial.ttf", 30)
    except:
        title_font = ImageFont.load_default()
        text_font = ImageFont.load_default()
        narration_font = ImageFont.load_default()
        meta_font = ImageFont.load_default()
    
    # Draw Header (Video Title)
    draw.text((50, 50), video_title, fill='white', font=title_font)
    draw.line([(50, 160), (1870, 160)], fill='white', width=4)
    
    # Draw Scene Title
    scene_name = scene_data.get('scene_name', f"Scene {scene_number}")
    draw.text((100, 250), scene_name, fill=(255, 255, 255, 240), font=title_font)
    
    # Draw Visual Description (What would be seen)
    visual = scene_data.get('veo_prompt', '').split('\n')[1][:150] + '...'
    if visual:
        draw.text((100, 400), "VISUAL:", fill=(255, 255, 255, 180), font=meta_font)
        draw.text((100, 450), visual, fill='white', font=text_font)
    
    # Draw On-Screen Text if any
    os_text = scene_data.get('on_screen_text', '')
    if os_text:
        draw.rectangle([(860, 400), (1820, 600)], fill=(0, 0, 0, 100))
        draw.text((900, 450), os_text, fill='#4ADE80', font=title_font)
    
    # Draw Narration (Subtitle style at bottom)
    narration = scene_data.get('narration', '')
    if narration:
        # Draw semi-transparent background for subtitles
        draw.rectangle([(100, 850), (1820, 1000)], fill=(0, 0, 0, 160))
        
        # Wrap text simply
        words = narration.split()
        line1 = " ".join(words[:15])
        line2 = " ".join(words[15:30])
        line3 = " ".join(words[30:])
        
        draw.text((150, 880), line1, fill='#FDE047', font=narration_font)
        if line2:
            draw.text((150, 930), line2, fill='#FDE047', font=narration_font)
        if line3:
            draw.text((150, 980), line3, fill='#FDE047', font=narration_font)
            
    # Draw progress
    draw.text((1700, 50), f"{scene_number}/{total_scenes}", fill='white', font=title_font)
    
    img.save(output_file)
    return str(output_file)

def render_video_from_plan(plan_path):
    """Render a single video from its plan JSON"""
    with open(plan_path, 'r', encoding='utf-8') as f:
        plan = json.load(f)
        
    title = plan['title']
    video_id = plan['video_id']
    scenes = plan['scenes']
    
    print(f"\n🎬 Rendering: {title} ({len(scenes)} scenes)")
    
    clips = []
    
    # Process each scene
    for i, scene in enumerate(scenes, 1):
        # Image file for this scene
        image_filename = f"{video_id}_scene_{i}.png"
        image_path = assets_dir / image_filename
        
        # Generate image
        create_scene_image(scene, image_path, i, len(scenes), title)
        
        # Determine duration (approximate from word count or default)
        word_count = len(scene.get('narration', '').split())
        duration = max(4, word_count * 0.4) # approx 2.5 words per second
        
        # Create clip
        clip = ImageClip(str(image_path)).set_duration(duration)
        
        # Transitions
        if i > 1:
            clip = clip.crossfadein(0.5)
        
        clips.append(clip)
        print(f"  ✓ Scene {i} generated ({duration:.1f}s)")
        
    # Concatenate
    print("  Assembling video...")
    final_video = concatenate_videoclips(clips, method="compose")
    
    # Export
    output_file = output_dir / f"{video_id}.mp4"
    final_video.write_videofile(
        str(output_file),
        fps=24,
        codec='libx264',
        preset='ultrafast', # Fast rendering
        audio=False,
        logger=None
    )
    
    print(f"  ✅ Saved to: {output_file}")
    return output_file

def main():
    # Find all production plans
    plans = list(output_dir.glob("*/ *_production_plan.json")) + list(output_dir.glob("*/*_production_plan.json"))
    
    if not plans:
        print("❌ No production plans found in generated_videos/")
        print("Please run gemini3-video-generator.py first.")
        return

    print(f"Found {len(plans)} video plans.")
    
    success_count = 0
    for plan_path in plans:
        with open(plan_path, 'r', encoding='utf-8') as f:
            plan_data = json.load(f)
            video_id = plan_data['video_id']
            output_file = output_dir / f"{video_id}.mp4"
            
            if output_file.exists():
                print(f"⏩ Skipping {video_id} (already exists)")
                continue

        try:
            render_video_from_plan(plan_path)
            success_count += 1
        except Exception as e:
            print(f"❌ Error rendering {plan_path.name}: {e}")
            import traceback
            traceback.print_exc()
            
    print(f"\n🎉 Rendered {success_count} new videos successfully!")

if __name__ == "__main__":
    main()
