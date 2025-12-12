#!/usr/bin/env python3
"""
AUTOMATIC Video Generator for BookingZone - No user interaction required
Runs completely automatically and generates all videos
"""

import os
import sys
import json
import time
from pathlib import Path

# Set UTF-8 encoding
if os.name == 'nt':  # Windows
    os.system('chcp 65001 > nul')

# API Keys
GEMINI_API_KEY = "AIzaSyBKfZPkpCW9KPi0t4HEDS6XJhz05HEd250"

print("="*60)
print("BOOKINGZONE AUTOMATIC VIDEO GENERATOR")
print("="*60)
print("\nGenerating all 6 tutorial videos automatically...")
print(f"Using Gemini API: {GEMINI_API_KEY[:20]}...")
print("\n" + "="*60 + "\n")

# Create output directories
output_dir = Path("generated_videos")
assets_dir = Path("video_assets")
output_dir.mkdir(exist_ok=True)
assets_dir.mkdir(exist_ok=True)

print(f"Output directory: {output_dir.absolute()}\n")

# Install dependencies silently
try:
    import moviepy
    from moviepy.editor import *
except ImportError:
    print("Installing MoviePy...")
    os.system("pip install moviepy -q")
    from moviepy.editor import *

try:
    import google.generativeai as genai
except ImportError:
    print("Installing Google Generative AI...")
    os.system("pip install google-generativeai -q")
    import google.generativeai as genai

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    print("Installing Pillow...")
    os.system("pip install Pillow -q")
    from PIL import Image, ImageDraw, ImageFont

print("Dependencies ready!\n")

# Configure Gemini
genai.configure(api_key=GEMINI_API_KEY)

# Video definitions
videos = [
    {
        "title": "Welcome to BookingZone",
        "duration": 30,
        "scenes": [
            {
                "text": "Welcome to BookingZone",
                "subtext": "The All-in-One Hospitality Platform"
            },
            {
                "text": "AI-Powered Booking",
                "subtext": "Natural language booking in seconds"
            },
            {
                "text": "Complete POS System",
                "subtext": "Fast, reliable, and easy to use"
            },
            {
                "text": "Front Desk Operations",
                "subtext": "Check-in, check-out, room management"
            },
            {
                "text": "Real-Time Analytics",
                "subtext": "Make data-driven decisions"
            },
            {
                "text": "Let's Get Started!",
                "subtext": "Your journey begins now"
            }
        ]
    },
    {
        "title": "AI Booking Assistant",
        "duration": 35,
        "scenes": [
            {
                "text": "AI Booking Magic",
                "subtext": "Revolutionary booking assistant"
            },
            {
                "text": "Type What You Want",
                "subtext": "Book me 3 bowling lanes Friday night"
            },
            {
                "text": "AI Understands",
                "subtext": "Activity, date, time, guests"
            },
            {
                "text": "Shows Options",
                "subtext": "Perfect matches with pricing"
            },
            {
                "text": "One Click Booking",
                "subtext": "Confirm and done!"
            },
            {
                "text": "Try It Today",
                "subtext": "Experience the future"
            }
        ]
    },
    {
        "title": "Dashboard Overview",
        "duration": 25,
        "scenes": [
            {
                "text": "Your Dashboard",
                "subtext": "Command center for your venue"
            },
            {
                "text": "Today's Sales",
                "subtext": "Real-time revenue tracking"
            },
            {
                "text": "Current Occupancy",
                "subtext": "Know your capacity instantly"
            },
            {
                "text": "Top Activities",
                "subtext": "See what's popular"
            },
            {
                "text": "Live Transactions",
                "subtext": "Monitor sales as they happen"
            }
        ]
    },
    {
        "title": "Quick Start Guide",
        "duration": 30,
        "scenes": [
            {
                "text": "Getting Started",
                "subtext": "Your first steps with BookingZone"
            },
            {
                "text": "Step 1: Login",
                "subtext": "Enter your credentials"
            },
            {
                "text": "Step 2: Dashboard",
                "subtext": "See your key metrics"
            },
            {
                "text": "Step 3: Navigation",
                "subtext": "Explore the sidebar menu"
            },
            {
                "text": "Step 4: First Booking",
                "subtext": "Try the AI assistant"
            },
            {
                "text": "You're Ready!",
                "subtext": "Start managing your venue"
            }
        ]
    },
    {
        "title": "Front Desk Essentials",
        "duration": 30,
        "scenes": [
            {
                "text": "Front Desk Operations",
                "subtext": "Simple and efficient"
            },
            {
                "text": "Find Reservation",
                "subtext": "Search by name, number, or email"
            },
            {
                "text": "Verify Details",
                "subtext": "Confirm guest information"
            },
            {
                "text": "Assign Room",
                "subtext": "Select available room"
            },
            {
                "text": "Process Payment",
                "subtext": "Authorize card or take deposit"
            },
            {
                "text": "Check-In Complete",
                "subtext": "Welcome your guest!"
            }
        ]
    },
    {
        "title": "POS Quick Tour",
        "duration": 25,
        "scenes": [
            {
                "text": "POS System",
                "subtext": "Lightning-fast sales processing"
            },
            {
                "text": "Select Items",
                "subtext": "Click from product grid"
            },
            {
                "text": "View Cart",
                "subtext": "Review items and total"
            },
            {
                "text": "Process Payment",
                "subtext": "Card, cash, or mobile"
            },
            {
                "text": "Print Receipt",
                "subtext": "Or email to customer"
            }
        ]
    }
]

def create_scene_image(text, subtext, output_file, scene_number, total_scenes):
    """Create a beautiful scene image with gradient and text"""
    # Create gradient background
    img = Image.new('RGB', (1920, 1080), color=(147, 51, 234))
    draw = ImageDraw.Draw(img)
    
    # Purple to blue gradient
    for y in range(1080):
        progress = y / 1080
        r = int(147 - (147 - 59) * progress)
        g = int(51 + (130 - 51) * progress)
        b = int(234 + (246 - 234) * progress)
        draw.rectangle([(0, y), (1920, y+1)], fill=(r, g, b))
    
    # Try to load font, fallback to default
    try:
        title_font = ImageFont.truetype("arial.ttf", 120)
        subtitle_font = ImageFont.truetype("arial.ttf", 60)
        progress_font = ImageFont.truetype("arial.ttf", 40)
    except:
        title_font = ImageFont.load_default()
        subtitle_font = ImageFont.load_default()
        progress_font = ImageFont.load_default()
    
    # Draw main text (centered)
    bbox = draw.textbbox((0, 0), text, font=title_font)
    text_width = bbox[2] - bbox[0]
    x = (1920 - text_width) // 2
    y = 400
    
    # Add text shadow
    draw.text((x+5, y+5), text, fill=(0, 0, 0, 128), font=title_font)
    draw.text((x, y), text, fill='white', font=title_font)
    
    # Draw subtext
    bbox2 = draw.textbbox((0, 0), subtext, font=subtitle_font)
    text_width2 = bbox2[2] - bbox2[0]
    x2 = (1920 - text_width2) // 2
    y2 = y + 150
    
    draw.text((x2+3, y2+3), subtext, fill=(0, 0, 0, 128), font=subtitle_font)
    draw.text((x2, y2), subtext, fill=(255, 255, 255, 200), font=subtitle_font)
    
    # Draw progress indicator
    progress_text = f"Scene {scene_number}/{total_scenes}"
    draw.text((40, 1000), progress_text, fill=(255, 255, 255, 180), font=progress_font)
    
    # Draw BookingZone logo text
    draw.text((40, 40), "BookingZone", fill='white', font=subtitle_font)
    
    img.save(output_file)
    return str(output_file)

def create_silent_audio(duration, output_file):
    """Create silent audio file"""
    import numpy as np
    
    def make_frame(t):
        return np.array([0, 0])
    
    audio = AudioClip(make_frame, duration=duration, fps=44100)
    audio.write_audiofile(str(output_file), fps=44100, verbose=False, logger=None)
    return str(output_file)

def generate_video(video_data, video_num, total_videos):
    """Generate a single video"""
    title = video_data['title']
    print(f"\n[{video_num}/{total_videos}] Generating: {title}")
    print("-" * 50)
    
    start_time = time.time()
    
    # Create scenes
    clips = []
    total_scenes = len(video_data['scenes'])
    scene_duration = video_data['duration'] / total_scenes
    
    for i, scene in enumerate(video_data['scenes'], 1):
        # Create image
        image_file = assets_dir / f"{title.replace(' ', '_')}_{i}.png"
        print(f"  Creating scene {i}/{total_scenes}: {scene['text']}")
        
        create_scene_image(
            scene['text'],
            scene['subtext'],
            image_file,
            i,
            total_scenes
        )
        
        # Create image clip
        clip = ImageClip(str(image_file)).set_duration(scene_duration)
        
        # Add subtle zoom effect
        clip = clip.resize(lambda t: 1 + 0.05 * (t / scene_duration))
        
        # Add fade transitions
        if i > 1:
            clip = clip.crossfadein(0.5)
        if i < total_scenes:
            clip = clip.crossfadeout(0.5)
        
        clips.append(clip)
    
    # Concatenate clips
    print("  Assembling video...")
    final = concatenate_videoclips(clips, method="compose")
    
    # Export
    output_file = output_dir / f"{title.replace(' ', '_')}.mp4"
    print(f"  Exporting to {output_file.name}...")
    
    final.write_videofile(
        str(output_file),
        fps=30,
        codec='libx264',
        preset='fast',
        verbose=False,
        logger=None
    )
    
    elapsed = time.time() - start_time
    file_size = output_file.stat().st_size / (1024 * 1024)  # MB
    
    print(f"  ✓ Complete! ({elapsed:.1f}s, {file_size:.1f}MB)")
    print(f"  → {output_file.absolute()}")
    
    return str(output_file)

# Generate all videos
print("Starting video generation...\n")
generated = []

for i, video in enumerate(videos, 1):
    try:
        result = generate_video(video, i, len(videos))
        generated.append(result)
    except Exception as e:
        print(f"  ✗ Error: {e}")
    
    print()

# Summary
print("="*60)
print("VIDEO GENERATION COMPLETE!")
print("="*60)
print(f"\n✓ Successfully generated {len(generated)}/{len(videos)} videos")
print(f"\nOutput directory: {output_dir.absolute()}")
print("\nGenerated videos:")
for video in generated:
    print(f"  • {Path(video).name}")

print("\nNext steps:")
print("  1. Review the videos in the 'generated_videos' folder")
print("  2. Upload to video hosting (Vimeo/YouTube)")
print("  3. Embed in your Help Center at /help")
print("  4. Share with your team!")
print("\nNote: These are placeholder videos with text overlays.")
print("For professional narration, add ElevenLabs API key.")
print("For custom visuals, add OpenAI API key.")
print("\n" + "="*60)



