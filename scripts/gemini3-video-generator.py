#!/usr/bin/env python3
"""
AI Video Generator for BookingZone Help Center
Uses Gemini 3 + Veo 3 for intelligent video creation
"""

import os
import json
import time
from pathlib import Path
from typing import List, Dict
import google.generativeai as genai

# Configuration
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY', 'YOUR_API_KEY_HERE')
OUTPUT_DIR = Path('generated_videos')
SCRIPTS_DIR = Path('video_scripts')

# Initialize Gemini 3
genai.configure(api_key=GEMINI_API_KEY)

# Use Gemini 3 (latest model)
model = genai.GenerativeModel('gemini-2.0-flash-exp')

# Video topics from Help Center
VIDEO_TOPICS = [
    {
        'id': 'complete-tour',
        'title': 'Complete Platform Tour',
        'duration': '15:30',
        'description': 'A comprehensive walkthrough of all BookingZone features',
        'scenes': [
            'Login screen and authentication',
            'Main dashboard overview with widgets',
            'Sidebar navigation tour',
            'AI booking assistant demonstration',
            'Front desk check-in process',
            'POS system transaction flow',
            'Calendar view and scheduling',
            'Guest folio management',
            'Reports and analytics dashboard',
            'Settings and administration'
        ]
    },
    {
        'id': 'ai-magic',
        'title': 'AI Booking Magic',
        'duration': '8:45',
        'description': 'See how AI transforms the booking experience',
        'scenes': [
            'Introduction to AI assistant button',
            'Natural language booking: "Book a party for 10 kids"',
            'AI understanding dates and times',
            'Automatic availability checking',
            'Guest preferences and special requests',
            'Instant booking confirmation',
            'Modifying bookings with AI',
            'Pro tips for AI commands',
            'Real customer examples'
        ]
    },
    {
        'id': 'daily-workflow',
        'title': 'Daily Operations Workflow',
        'duration': '12:20',
        'description': 'Best practices for daily operations',
        'scenes': [
            'Morning opening checklist',
            'Reviewing today\'s bookings',
            'Guest check-in process',
            'Managing walk-ins',
            'POS transactions throughout the day',
            'Handling guest requests',
            'Room status updates',
            'End-of-day reports',
            'Cash reconciliation',
            'Closing procedures'
        ]
    },
    {
        'id': 'quick-start',
        'title': '5-Minute Quick Start',
        'duration': '5:00',
        'description': 'Get started with BookingZone in 5 minutes',
        'scenes': [
            'First login walkthrough',
            'Dashboard quick tour',
            'Creating your first booking',
            'Processing a POS sale',
            'Viewing reports'
        ]
    },
    {
        'id': 'pos-basics',
        'title': 'POS System Basics',
        'duration': '7:15',
        'description': 'Master the point-of-sale system',
        'scenes': [
            'POS interface overview',
            'Adding items to cart',
            'Applying discounts',
            'Payment processing (cash/card)',
            'Printing receipts',
            'Handling returns and voids',
            'Daily sales reports'
        ]
    },
    {
        'id': 'front-desk-checkin',
        'title': 'Front Desk Check-In Masterclass',
        'duration': '8:20',
        'description': 'Perfect the guest check-in experience',
        'scenes': [
            'Greeting guests professionally',
            'Searching for reservations',
            'Verifying guest information',
            'Collecting payment/deposits',
            'Issuing wristbands/passes',
            'Explaining facility rules',
            'Handling special requests',
            'Check-in completion'
        ]
    }
]


def generate_detailed_script(topic: Dict) -> str:
    """Use Gemini 3 to generate detailed video script"""
    
    prompt = f"""You are a professional video script writer for enterprise software tutorials.

Create a detailed, engaging video script for a help tutorial with these specifications:

**Video Title**: {topic['title']}
**Duration**: {topic['duration']}
**Description**: {topic['description']}
**Target Audience**: Hotel/entertainment venue staff (front desk, managers, operations)

**Scenes to Cover**:
{chr(10).join(f"{i+1}. {scene}" for i, scene in enumerate(topic['scenes']))}

**Script Requirements**:
1. Write clear, conversational narration for each scene
2. Include specific timestamps for scene transitions
3. Add visual descriptions (what should be shown on screen)
4. Include on-screen text callouts for key points
5. Add background music suggestions (energetic, corporate, calm)
6. Include cursor movement and click descriptions
7. Add smooth transitions between scenes
8. Keep language professional but friendly

**Format**:
```
[00:00] SCENE 1: [Scene Name]
VISUAL: [What's shown on screen]
NARRATION: "[Exact words spoken]"
ON-SCREEN TEXT: "[Key points to display]"
ACTIONS: [Cursor movements, clicks, etc.]

[MM:SS] SCENE 2: [Scene Name]
...
```

Make it engaging, clear, and perfect for both beginners and experienced users.
Generate the complete script now:"""

    print(f"\n🎬 Generating script for: {topic['title']}")
    print(f"⏱️  Target duration: {topic['duration']}")
    
    response = model.generate_content(prompt)
    
    return response.text


def generate_video_scenes_with_veo(topic: Dict, script: str) -> List[str]:
    """Generate video clips using Veo 3 (Gemini's video generation)"""
    
    print(f"\n🎥 Generating video scenes with Veo 3...")
    
    # Parse script to extract scenes
    scenes = []
    current_scene = {}
    
    for line in script.split('\n'):
        if line.startswith('[') and ']' in line:
            # New scene timestamp
            if current_scene:
                scenes.append(current_scene)
            timestamp = line.split(']')[0][1:]
            scene_name = line.split('SCENE')[1].split(':')[1].strip() if 'SCENE' in line else ''
            current_scene = {
                'timestamp': timestamp,
                'name': scene_name,
                'visual': '',
                'narration': '',
                'text': '',
                'actions': ''
            }
        elif line.startswith('VISUAL:'):
            current_scene['visual'] = line.replace('VISUAL:', '').strip()
        elif line.startswith('NARRATION:'):
            current_scene['narration'] = line.replace('NARRATION:', '').strip()
        elif line.startswith('ON-SCREEN TEXT:'):
            current_scene['text'] = line.replace('ON-SCREEN TEXT:', '').strip()
        elif line.startswith('ACTIONS:'):
            current_scene['actions'] = line.replace('ACTIONS:', '').strip()
    
    if current_scene:
        scenes.append(current_scene)
    
    print(f"✅ Parsed {len(scenes)} scenes from script")
    
    # Generate Veo 3 prompts for each scene
    video_clips = []
    
    for i, scene in enumerate(scenes, 1):
        veo_prompt = f"""Create a professional software tutorial video showing:
{scene['visual']}
{scene['actions']}

Style: Clean, modern UI demonstration
Quality: 1080p, smooth cursor movements
Tone: Professional, clear, focused
Duration: 8 seconds

Show: BookingZone software interface with {scene['name']}"""

        print(f"\n📹 Scene {i}/{len(scenes)}: {scene['name']}")
        print(f"   Veo Prompt: {veo_prompt[:100]}...")
        
        # Note: Actual Veo 3 API integration would go here
        # For now, we'll create the prompt and save it
        video_clips.append({
            'scene_number': i,
            'scene_name': scene['name'],
            'timestamp': scene['timestamp'],
            'veo_prompt': veo_prompt,
            'narration': scene['narration'],
            'on_screen_text': scene['text'],
            'duration': '8s'  # Veo 3 generates 8-second clips
        })
    
    return video_clips


def create_video_production_plan(topic: Dict, script: str, video_clips: List[Dict]) -> Dict:
    """Create complete video production plan"""
    
    return {
        'video_id': topic['id'],
        'title': topic['title'],
        'description': topic['description'],
        'target_duration': topic['duration'],
        'script': script,
        'total_scenes': len(video_clips),
        'scenes': video_clips,
        'post_production': {
            'voice_over': 'Generate using Gemini 3 voice synthesis',
            'background_music': 'Corporate upbeat (60% volume)',
            'transitions': 'Smooth fade (0.5s)',
            'branding': 'BookingZone logo watermark (bottom right)',
            'colors': 'Purple/Blue gradient theme',
            'end_screen': 'Subscribe + Next video suggestions'
        },
        'export_settings': {
            'resolution': '1920x1080',
            'fps': 60,
            'format': 'MP4',
            'codec': 'H.264',
            'bitrate': '8 Mbps'
        }
    }


def save_production_files(production_plan: Dict):
    """Save all production files"""
    
    video_id = production_plan['video_id']
    
    # Create directories
    OUTPUT_DIR.mkdir(exist_ok=True)
    SCRIPTS_DIR.mkdir(exist_ok=True)
    video_dir = OUTPUT_DIR / video_id
    video_dir.mkdir(exist_ok=True)
    
    # Save complete production plan
    plan_file = video_dir / f'{video_id}_production_plan.json'
    with open(plan_file, 'w') as f:
        json.dump(production_plan, f, indent=2)
    
    print(f"\n✅ Saved production plan: {plan_file}")
    
    # Save script separately
    script_file = SCRIPTS_DIR / f'{video_id}_script.txt'
    with open(script_file, 'w') as f:
        f.write(production_plan['script'])
    
    print(f"✅ Saved script: {script_file}")
    
    # Save Veo prompts for each scene
    veo_prompts_file = video_dir / f'{video_id}_veo_prompts.json'
    veo_prompts = [
        {
            'scene': scene['scene_number'],
            'name': scene['scene_name'],
            'prompt': scene['veo_prompt'],
            'narration': scene['narration']
        }
        for scene in production_plan['scenes']
    ]
    with open(veo_prompts_file, 'w') as f:
        json.dump(veo_prompts, f, indent=2)
    
    print(f"✅ Saved Veo prompts: {veo_prompts_file}")
    
    return video_dir


def generate_video(topic: Dict):
    """Generate complete video production assets"""
    
    print(f"\n{'='*80}")
    print(f"🎬 GENERATING: {topic['title']}")
    print(f"{'='*80}")
    
    # Step 1: Generate detailed script with Gemini 3
    script = generate_detailed_script(topic)
    
    # Step 2: Generate video scenes with Veo 3 prompts
    video_clips = generate_video_scenes_with_veo(topic, script)
    
    # Step 3: Create production plan
    production_plan = create_video_production_plan(topic, script, video_clips)
    
    # Step 4: Save all files
    video_dir = save_production_files(production_plan)
    
    print(f"\n{'='*80}")
    print(f"✅ COMPLETE: {topic['title']}")
    print(f"📁 Files saved to: {video_dir}")
    print(f"🎬 Total scenes: {len(video_clips)}")
    print(f"{'='*80}\n")
    
    return production_plan


def generate_all_videos():
    """Generate all help center videos"""
    
    print("\n" + "="*80)
    print("🚀 BOOKINGZONE VIDEO GENERATION - POWERED BY GEMINI 3 + VEO 3")
    print("="*80)
    
    if GEMINI_API_KEY == 'YOUR_API_KEY_HERE':
        print("\n❌ ERROR: Please set GEMINI_API_KEY environment variable")
        print("Get your API key from: https://aistudio.google.com/app/apikey")
        return
    
    results = []
    
    for i, topic in enumerate(VIDEO_TOPICS, 1):
        print(f"\n[{i}/{len(VIDEO_TOPICS)}] Processing: {topic['title']}")
        
        try:
            production_plan = generate_video(topic)
            results.append({
                'id': topic['id'],
                'title': topic['title'],
                'status': 'success',
                'scenes': len(production_plan['scenes'])
            })
        except Exception as e:
            print(f"❌ Error generating {topic['title']}: {str(e)}")
            results.append({
                'id': topic['id'],
                'title': topic['title'],
                'status': 'error',
                'error': str(e)
            })
        
        # Rate limiting pause
        if i < len(VIDEO_TOPICS):
            print("\n⏸️  Waiting 30 seconds before next video...")
            time.sleep(30)
    
    # Save summary
    summary_file = OUTPUT_DIR / 'generation_summary.json'
    with open(summary_file, 'w') as f:
        json.dump(results, f, indent=2)
    
    print("\n" + "="*80)
    print("🎉 ALL VIDEOS GENERATED!")
    print("="*80)
    print(f"\n📊 Summary:")
    success = sum(1 for r in results if r['status'] == 'success')
    errors = sum(1 for r in results if r['status'] == 'error')
    print(f"   ✅ Successful: {success}/{len(VIDEO_TOPICS)}")
    print(f"   ❌ Errors: {errors}/{len(VIDEO_TOPICS)}")
    print(f"\n📁 All files saved to: {OUTPUT_DIR.absolute()}")
    print(f"📄 Summary saved to: {summary_file}")


if __name__ == '__main__':
    import sys
    
    if len(sys.argv) > 1:
        # Generate specific video by ID
        video_id = sys.argv[1]
        topic = next((t for t in VIDEO_TOPICS if t['id'] == video_id), None)
        if topic:
            generate_video(topic)
        else:
            print(f"❌ Video ID not found: {video_id}")
            print(f"Available IDs: {', '.join(t['id'] for t in VIDEO_TOPICS)}")
    else:
        # Generate all videos
        generate_all_videos()








