#!/usr/bin/env python3
"""
Quick Start Video Generator - FREE TIER COMPATIBLE
Generates scripts with Gemini 3 (free) and Veo prompts (copy/paste to ReelMind.ai)
"""

import os
import json
from pathlib import Path

try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False
    print("⚠️  google-generativeai not installed. Install with: pip install google-generativeai")

# Configuration
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY', '')
OUTPUT_DIR = Path('video_production')

# Simple video topic
QUICK_VIDEO = {
    'id': 'ai-booking-demo',
    'title': 'AI Booking Magic - 2 Minute Demo',
    'duration': '2:00',
    'scenes': [
        {
            'name': 'Introduction',
            'duration': 15,
            'action': 'Show BookingZone dashboard with AI button highlighted',
            'narration': 'Welcome to BookingZone AI Booking - the fastest way to create reservations'
        },
        {
            'name': 'AI Button Click',
            'duration': 10,
            'action': 'User clicks purple AI assistant button, chat window opens',
            'narration': 'Simply click the AI assistant button to get started'
        },
        {
            'name': 'Natural Language Command',
            'duration': 15,
            'action': 'User types "Book a party for 10 kids this Saturday at 2pm"',
            'narration': 'Tell the AI what you need in plain English, just like talking to a person'
        },
        {
            'name': 'AI Understanding',
            'duration': 15,
            'action': 'AI processes request, shows understanding with checkmarks',
            'narration': 'The AI instantly understands your date, time, and guest count'
        },
        {
            'name': 'Availability Check',
            'duration': 10,
            'action': 'System checks calendar, shows available slots',
            'narration': 'It automatically checks availability and prevents conflicts'
        },
        {
            'name': 'Booking Confirmation',
            'duration': 15,
            'action': 'Booking created, confirmation shown with booking details',
            'narration': 'Your booking is created instantly with all details confirmed'
        },
        {
            'name': 'Calendar View',
            'duration': 10,
            'action': 'Booking appears in calendar view, highlighted',
            'narration': 'See your new booking immediately in the calendar'
        },
        {
            'name': 'Call to Action',
            'duration': 10,
            'action': 'Show "Try AI Booking Now" button with BookingZone logo',
            'narration': 'Start booking smarter with AI today'
        }
    ]
}


def generate_script_with_gemini(video_data):
    """Generate detailed script using Gemini 3 (FREE tier)"""
    
    if not GEMINI_AVAILABLE:
        return generate_script_template(video_data)
    
    if not GEMINI_API_KEY:
        print("\n⚠️  GEMINI_API_KEY not set. Using template instead.")
        print("   Get free API key: https://aistudio.google.com/app/apikey")
        return generate_script_template(video_data)
    
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-2.0-flash-exp')
    
    scenes_text = "\n".join([
        f"{i+1}. {scene['name']} ({scene['duration']}s): {scene['action']}"
        for i, scene in enumerate(video_data['scenes'])
    ])
    
    prompt = f"""Create a professional, engaging video script for a software tutorial.

Title: {video_data['title']}
Duration: {video_data['duration']}

Scenes:
{scenes_text}

For each scene, provide:
1. Exact narration text (conversational, friendly, professional)
2. Detailed visual description (what's shown on screen)
3. Specific UI elements to highlight
4. Camera movements (zoom, pan, or static)
5. On-screen text callouts

Format as a structured script with timestamps.
Make it engaging and easy to follow for first-time users."""

    print(f"\n🤖 Generating script with Gemini 3...")
    response = model.generate_content(prompt)
    
    return response.text


def generate_script_template(video_data):
    """Fallback template if Gemini not available"""
    
    script = f"""# {video_data['title']}
Duration: {video_data['duration']}

"""
    
    current_time = 0
    for scene in video_data['scenes']:
        mins = current_time // 60
        secs = current_time % 60
        script += f"""
[{mins:02d}:{secs:02d}] {scene['name']}
Duration: {scene['duration']} seconds
Visual: {scene['action']}
Narration: "{scene['narration']}"

"""
        current_time += scene['duration']
    
    return script


def generate_veo_prompts(video_data):
    """Generate Veo 3 prompts for each scene"""
    
    veo_prompts = []
    
    for i, scene in enumerate(video_data['scenes'], 1):
        prompt = {
            'scene_number': i,
            'scene_name': scene['name'],
            'duration': f"{scene['duration']} seconds",
            'veo_prompt': f"""Professional software interface demonstration:

{scene['action']}

Style: Modern UI, clean design, smooth cursor movements
Color scheme: Purple and blue gradients (BookingZone brand)
Quality: 1080p, crystal clear text
Camera: {get_camera_movement(scene['name'])}
Lighting: Bright, professional
Mood: Engaging, helpful, modern

Text on screen: "{scene['narration']}"

Show: BookingZone software interface with clear UI elements, realistic mouse cursor, smooth animations""",
            'narration': scene['narration'],
            'notes': f'Use this prompt in ReelMind.ai or Google AI Studio for Veo 3 generation'
        }
        veo_prompts.append(prompt)
    
    return veo_prompts


def get_camera_movement(scene_name):
    """Determine camera movement based on scene"""
    
    if 'intro' in scene_name.lower():
        return 'Slow zoom in'
    elif 'click' in scene_name.lower():
        return 'Focus on cursor, slight zoom'
    elif 'confirmation' in scene_name.lower() or 'call to action' in scene_name.lower():
        return 'Static with slight zoom out'
    else:
        return 'Static with smooth panning'


def save_production_files(video_data, script, veo_prompts):
    """Save all production files"""
    
    OUTPUT_DIR.mkdir(exist_ok=True)
    video_dir = OUTPUT_DIR / video_data['id']
    video_dir.mkdir(exist_ok=True)
    
    # Save script
    script_file = video_dir / 'script.txt'
    with open(script_file, 'w', encoding='utf-8') as f:
        f.write(script)
    print(f"✅ Script saved: {script_file}")
    
    # Save Veo prompts
    veo_file = video_dir / 'veo_prompts.json'
    with open(veo_file, 'w', encoding='utf-8') as f:
        json.dump(veo_prompts, f, indent=2)
    print(f"✅ Veo prompts saved: {veo_file}")
    
    # Save README with instructions
    readme = video_dir / 'HOW_TO_GENERATE.md'
    with open(readme, 'w', encoding='utf-8') as f:
        f.write(generate_readme(video_data, len(veo_prompts)))
    print(f"✅ Instructions saved: {readme}")
    
    # Save numbered prompt files for easy copy-paste
    prompts_dir = video_dir / 'prompts'
    prompts_dir.mkdir(exist_ok=True)
    for prompt in veo_prompts:
        prompt_file = prompts_dir / f"scene_{prompt['scene_number']}_{prompt['scene_name'].replace(' ', '_')}.txt"
        with open(prompt_file, 'w', encoding='utf-8') as f:
            f.write(f"SCENE {prompt['scene_number']}: {prompt['scene_name']}\n")
            f.write(f"Duration: {prompt['duration']}\n\n")
            f.write("VEO 3 PROMPT:\n")
            f.write("="*80 + "\n")
            f.write(prompt['veo_prompt'])
            f.write("\n" + "="*80 + "\n\n")
            f.write(f"NARRATION:\n\"{prompt['narration']}\"\n")
        print(f"   ✅ Scene {prompt['scene_number']}: {prompt_file.name}")
    
    return video_dir


def generate_readme(video_data, num_scenes):
    """Generate usage instructions"""
    
    return f"""# {video_data['title']} - Video Production Guide

## 📋 Overview
- **Duration**: {video_data['duration']}
- **Total Scenes**: {num_scenes}
- **Status**: Ready for production

## 🎬 How to Generate Videos

### Option 1: ReelMind.ai (Recommended - Easy)
1. Go to https://reelmind.ai
2. Sign in (free account)
3. Select "Veo 3" model
4. Copy/paste prompts from `prompts/` folder one by one
5. Generate each scene (takes ~2-3 minutes each)
6. Download generated videos

### Option 2: Google AI Studio (Free)
1. Go to https://aistudio.google.com
2. Select "Generate Video" 
3. Paste prompt from `prompts/` folder
4. Generate scene
5. Download video

### Option 3: Gemini Pro Subscription (Best Quality)
1. Subscribe to Gemini Pro/Ultra at https://gemini.google/pricing
2. Use Veo 3 directly through Gemini interface
3. Generate all scenes in batch
4. Higher quality, faster processing

## 📁 Files in this Folder

- `script.txt` - Full video script with narration
- `veo_prompts.json` - All Veo prompts in JSON format
- `prompts/scene_X_*.txt` - Individual prompts for easy copy/paste
- `HOW_TO_GENERATE.md` - This file

## 🎯 Next Steps

1. **Generate Videos**: Use one of the methods above to create each scene
2. **Download Clips**: Save all {num_scenes} video clips
3. **Assemble**: Use video editor (iMovie, DaVinci Resolve, Adobe Premiere)
   - Import all clips in order
   - Add voice-over narration from script.txt
   - Add background music (corporate, 40% volume)
   - Add on-screen text from narration
   - Add transitions (0.5s fade)
   - Add BookingZone logo watermark
4. **Export**: 1080p, 60fps, MP4 format
5. **Upload**: YouTube, Vimeo, or direct hosting
6. **Deploy**: Update Help Center with video URL

## 💡 Pro Tips

- Generate all scenes first, then assemble
- Keep original clips as backup
- Use consistent style across all scenes
- Test video on mobile devices
- Add closed captions for accessibility

## 📊 Production Checklist

- [ ] All {num_scenes} scenes generated with Veo 3
- [ ] Video clips downloaded and organized
- [ ] Voice-over recorded or generated
- [ ] Background music selected
- [ ] On-screen text added
- [ ] Transitions added between scenes
- [ ] Branding/logo added
- [ ] Final video exported (1080p @ 60fps)
- [ ] Video uploaded to hosting platform
- [ ] Help Center updated with embed link
- [ ] Video tested on desktop and mobile

## 🆘 Need Help?

- **Veo 3 Docs**: https://gemini.google/re/overview/video-generation/
- **ReelMind Support**: https://reelmind.ai/support
- **Video Editing**: Search "how to edit video tutorial" on YouTube

Good luck! 🎬
"""


def main():
    """Main execution"""
    
    import sys
    import io
    
    # Fix Windows console encoding for emojis
    if sys.platform == 'win32':
        sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    
    print("\n" + "="*80)
    print("🎬 QUICK START VIDEO GENERATOR")
    print("   Powered by Gemini 3 (FREE) + Veo 3")
    print("="*80)
    
    # Generate script
    print(f"\n📝 Generating script for: {QUICK_VIDEO['title']}")
    script = generate_script_with_gemini(QUICK_VIDEO)
    
    # Generate Veo prompts
    print(f"\n🎥 Generating Veo 3 prompts...")
    veo_prompts = generate_veo_prompts(QUICK_VIDEO)
    print(f"✅ Created {len(veo_prompts)} scene prompts")
    
    # Save everything
    print(f"\n💾 Saving production files...")
    video_dir = save_production_files(QUICK_VIDEO, script, veo_prompts)
    
    print("\n" + "="*80)
    print("✅ VIDEO PRODUCTION PACKAGE READY!")
    print("="*80)
    print(f"\n📁 Location: {video_dir.absolute()}")
    print(f"📝 Script: {video_dir / 'script.txt'}")
    print(f"🎬 Veo Prompts: {video_dir / 'prompts'}/ ({len(veo_prompts)} files)")
    print(f"📖 Instructions: {video_dir / 'HOW_TO_GENERATE.md'}")
    
    print(f"\n🚀 NEXT STEPS:")
    print(f"   1. Open {video_dir.absolute()}")
    print(f"   2. Read HOW_TO_GENERATE.md for detailed instructions")
    print(f"   3. Copy prompts from prompts/ folder")
    print(f"   4. Paste into ReelMind.ai or Google AI Studio")
    print(f"   5. Generate each scene video")
    print(f"   6. Assemble final video")
    print(f"   7. Deploy to Help Center!")
    
    print(f"\n💰 COST:")
    print(f"   - Script generation: FREE (Gemini 3)")
    print(f"   - {len(veo_prompts)} video clips @ $0.10 each: ${len(veo_prompts) * 0.10:.2f}")
    print(f"   - Total: ${len(veo_prompts) * 0.10:.2f}")
    
    print("\n🎉 Happy video creating!\n")


if __name__ == '__main__':
    main()


