# 🤖 AI-POWERED VIDEO GENERATION GUIDE

## Using Gemini & Grok to Create Video Tutorials

This guide shows you how to leverage AI tools (Gemini, Grok, and others) to automatically generate professional video tutorials for BookingZone.

---

## 🎯 Overview

We've already created:
- ✅ Complete video scripts with timestamps
- ✅ Scene-by-scene storyboards
- ✅ Narration dialogue
- ✅ Visual descriptions

Now let's use AI to:
- Generate visuals
- Create narration audio
- Produce animations
- Edit videos automatically

---

## 🛠️ AI Tools Stack

### 1. **Script to Video AI**
- **Runway ML** (runwayml.com)
- **Pictory AI** (pictory.ai)
- **Synthesia** (synthesia.io)
- **D-ID** (d-id.com)

### 2. **AI Voice Narration**
- **ElevenLabs** (elevenlabs.io) - Best quality
- **Play.ht** (play.ht) - Fast and affordable
- **Murf AI** (murf.ai) - Professional voices
- **Google Cloud Text-to-Speech** - Integrated with Gemini

### 3. **AI Video Editing**
- **Descript** (descript.com) - Edit video like text
- **OpusClip** (opus.pro) - Auto-create shorts
- **Kapwing** (kapwing.com) - AI-powered editor

### 4. **Screen Recording Enhancement**
- **Loom AI** (loom.com) - Auto-captions, chapters
- **Camtasia** with AI - Smart editing
- **ScreenFlow** - Mac screen recording with AI

### 5. **AI Graphics & Animation**
- **Canva Magic Design** - Auto-generate graphics
- **Adobe Firefly** - AI graphics generation
- **Midjourney** - Custom visuals (via Discord)
- **DALL-E 3** - Image generation (via ChatGPT/API)

---

## 📋 Method 1: Fully Automated (AI Script-to-Video)

### Using Pictory AI or Synthesia

**Step 1: Prepare Script**
1. Open `docs/VIDEO_TUTORIAL_SCRIPTS.md`
2. Copy script for Video 1 ("Welcome to BookingZone")
3. Format as plain text with scene markers

**Step 2: Upload to AI Platform**
1. Go to Pictory.ai or Synthesia.io
2. Click "Script to Video"
3. Paste script
4. AI automatically:
   - Breaks into scenes
   - Generates visuals
   - Adds transitions
   - Creates voiceover

**Step 3: Customize**
1. Select AI avatar (or use text-only)
2. Choose voice (male/female, accent, tone)
3. Pick visual style (modern, corporate, playful)
4. Add logo/branding
5. Select music track

**Step 4: Generate**
1. Click "Generate Video"
2. Wait 10-30 minutes
3. Download in 1080p or 4K

**Cost**: $30-50/video (Synthesia), $20-30/video (Pictory)

---

## 📋 Method 2: Hybrid (Screen Recording + AI)

### Using Screen Recording + AI Enhancement

**Step 1: Record Screen**
```bash
# Use OBS Studio (free) or Loom
1. Open BookingZone platform
2. Follow script step-by-step
3. Record screen at 1920x1080, 60fps
4. Record 2-3 takes per section
```

**Step 2: AI Narration**
```python
# Use ElevenLabs API
import requests

def generate_narration(script_text, voice_id="21m00Tcm4TlvDq8ikWAM"):
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}"
    headers = {
        "xi-api-key": "YOUR_API_KEY",
        "Content-Type": "application/json"
    }
    data = {
        "text": script_text,
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.75
        }
    }
    response = requests.post(url, json=data, headers=headers)
    with open("narration.mp3", "wb") as f:
        f.write(response.content)

# Generate for each scene
scenes = [
    "Welcome to BookingZone - the all-in-one hospitality management platform...",
    "Managing a modern hospitality venue is complex...",
    # ... etc from script
]

for i, scene_text in enumerate(scenes):
    generate_narration(scene_text, f"scene_{i}.mp3")
```

**Step 3: AI Editing (Descript)**
1. Import screen recording into Descript
2. Import AI narration tracks
3. Descript auto-syncs video to audio
4. Edit video by editing text transcript
5. Add AI-generated captions
6. Apply AI noise reduction
7. Export

**Cost**: $12-24/month (Descript Pro), $11/month (ElevenLabs Starter)

---

## 📋 Method 3: Using Gemini & Grok APIs

### Automated Video Production Pipeline

**Step 1: Generate Visuals with Gemini**

```python
import google.generativeai as genai

genai.configure(api_key="YOUR_GEMINI_API_KEY")

def generate_scene_prompts(script_section):
    """Use Gemini to create detailed image prompts"""
    model = genai.GenerativeModel('gemini-pro')
    
    prompt = f"""
    Based on this video script section, create detailed image generation prompts
    for each scene that would work with DALL-E or Midjourney:
    
    Script: {script_section}
    
    Format each prompt as:
    Scene X: [Detailed visual description]
    """
    
    response = model.generate_content(prompt)
    return response.text

# Example for Video 1
script_sections = [
    "Intro: Animated BookingZone logo with purple/blue gradient background",
    "Problem Setup: Split screen showing chaotic manual booking vs smooth digital booking",
    # ... etc
]

for section in script_sections:
    prompts = generate_scene_prompts(section)
    print(prompts)
```

**Step 2: Generate Images with DALL-E 3**

```python
from openai import OpenAI

client = OpenAI(api_key="YOUR_OPENAI_API_KEY")

def generate_scene_image(prompt):
    """Generate image for video scene"""
    response = client.images.generate(
        model="dall-e-3",
        prompt=f"{prompt}, professional software interface, modern UI design, purple and blue gradient color scheme, high quality, 16:9 aspect ratio",
        size="1792x1024",
        quality="hd",
        n=1,
    )
    return response.data[0].url

# Generate all scene images
scene_prompts = [
    "Animated BookingZone logo on gradient background",
    "Frustrated hotel staff juggling multiple tasks with paperwork everywhere",
    # ... etc
]

for i, prompt in enumerate(scene_prompts):
    image_url = generate_scene_image(prompt)
    # Download and save
    print(f"Scene {i}: {image_url}")
```

**Step 3: Combine with Python Video Library**

```python
from moviepy.editor import *
import os

def create_video_from_assets(narration_files, image_files, output_file):
    """Combine narration audio with generated images"""
    
    clips = []
    for narration, image in zip(narration_files, image_files):
        # Load audio to get duration
        audio = AudioFileClip(narration)
        duration = audio.duration
        
        # Create image clip with audio duration
        image_clip = ImageClip(image).set_duration(duration)
        image_clip = image_clip.set_audio(audio)
        
        # Add zoom effect
        image_clip = image_clip.resize(lambda t: 1 + 0.02 * t)
        
        clips.append(image_clip)
    
    # Concatenate all clips
    final_video = concatenate_videoclips(clips, method="compose")
    
    # Add background music
    music = AudioFileClip("background_music.mp3").volumex(0.2)
    music = music.set_duration(final_video.duration)
    final_audio = CompositeAudioClip([final_video.audio, music])
    final_video = final_video.set_audio(final_audio)
    
    # Export
    final_video.write_videofile(
        output_file,
        fps=30,
        codec='libx264',
        audio_codec='aac',
        preset='medium'
    )

# Generate video
create_video_from_assets(
    narration_files=[f"scene_{i}.mp3" for i in range(10)],
    image_files=[f"scene_{i}.png" for i in range(10)],
    output_file="welcome_to_bookingzone.mp4"
)
```

---

## 📋 Method 4: Interactive Screen Recording with AI

### Using Gemini Vision to Annotate Screen Recordings

```python
import google.generativeai as genai
from PIL import Image

def analyze_screenshot_and_generate_callouts(screenshot_path):
    """Use Gemini Vision to identify UI elements and suggest annotations"""
    
    model = genai.GenerativeModel('gemini-pro-vision')
    img = Image.open(screenshot_path)
    
    prompt = """
    Analyze this screenshot from BookingZone software.
    Identify all important UI elements (buttons, forms, menus).
    For each element, provide:
    1. Element name
    2. X,Y coordinates (approximate)
    3. Suggested callout text for tutorial
    
    Format as JSON.
    """
    
    response = model.generate_content([prompt, img])
    return response.text

# Process all screenshots
import json

screenshots = [
    "screenshots/dashboard.png",
    "screenshots/booking_form.png",
    "screenshots/pos_system.png",
]

callouts = {}
for screenshot in screenshots:
    analysis = analyze_screenshot_and_generate_callouts(screenshot)
    callouts[screenshot] = json.loads(analysis)
    
# Use callouts in video editing software
```

---

## 🎬 Complete Automated Workflow

### End-to-End AI Video Generation

```python
#!/usr/bin/env python3
"""
Complete automated video tutorial generator
Uses: Gemini (script enhancement), ElevenLabs (narration), 
      DALL-E (visuals), MoviePy (assembly)
"""

import google.generativeai as genai
import requests
from moviepy.editor import *
from openai import OpenAI
import json

class AIVideoGenerator:
    def __init__(self, gemini_key, elevenlabs_key, openai_key):
        self.gemini_key = gemini_key
        self.elevenlabs_key = elevenlabs_key
        self.openai_key = openai_key
        
        genai.configure(api_key=gemini_key)
        self.openai_client = OpenAI(api_key=openai_key)
    
    def enhance_script(self, raw_script):
        """Use Gemini to enhance script with visual descriptions"""
        model = genai.GenerativeModel('gemini-pro')
        
        prompt = f"""
        Enhance this video script by adding detailed visual descriptions
        for each scene. Make it production-ready.
        
        Original script:
        {raw_script}
        
        Return JSON format:
        {{
            "scenes": [
                {{"timestamp": "00:00", "narration": "...", "visual": "...", "duration": 5}},
                ...
            ]
        }}
        """
        
        response = model.generate_content(prompt)
        return json.loads(response.text)
    
    def generate_narration(self, text, output_file):
        """Generate AI narration audio"""
        url = "https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM"
        headers = {
            "xi-api-key": self.elevenlabs_key,
            "Content-Type": "application/json"
        }
        data = {
            "text": text,
            "voice_settings": {
                "stability": 0.5,
                "similarity_boost": 0.75
            }
        }
        
        response = requests.post(url, json=data, headers=headers)
        with open(output_file, "wb") as f:
            f.write(response.content)
    
    def generate_visual(self, description, output_file):
        """Generate visual using DALL-E 3"""
        response = self.openai_client.images.generate(
            model="dall-e-3",
            prompt=f"{description}, professional software interface, modern UI, purple and blue gradient, high quality, 16:9",
            size="1792x1024",
            quality="hd",
        )
        
        # Download image
        img_url = response.data[0].url
        img_data = requests.get(img_url).content
        with open(output_file, 'wb') as f:
            f.write(img_data)
    
    def assemble_video(self, scenes_data, output_file):
        """Assemble final video from generated assets"""
        clips = []
        
        for i, scene in enumerate(scenes_data['scenes']):
            # Load assets
            audio = AudioFileClip(f"assets/narration_{i}.mp3")
            image = ImageClip(f"assets/visual_{i}.png").set_duration(audio.duration)
            
            # Add effects
            image = image.resize(lambda t: 1 + 0.01 * t)  # Slow zoom
            image = image.crossfadein(0.5).crossfadeout(0.5)
            image = image.set_audio(audio)
            
            clips.append(image)
        
        # Concatenate
        final = concatenate_videoclips(clips, method="compose")
        
        # Add background music
        music = AudioFileClip("assets/background_music.mp3")
        music = music.volumex(0.15).set_duration(final.duration)
        final_audio = CompositeAudioClip([final.audio, music])
        final = final.set_audio(final_audio)
        
        # Export
        final.write_videofile(output_file, fps=30, codec='libx264')
    
    def generate_complete_video(self, script_file, output_file):
        """End-to-end video generation"""
        # Read script
        with open(script_file, 'r') as f:
            raw_script = f.read()
        
        # Enhance script
        print("🤖 Enhancing script with Gemini...")
        enhanced_script = self.enhance_script(raw_script)
        
        # Generate assets
        print("🎙️ Generating narration...")
        for i, scene in enumerate(enhanced_script['scenes']):
            self.generate_narration(
                scene['narration'],
                f"assets/narration_{i}.mp3"
            )
        
        print("🎨 Generating visuals...")
        for i, scene in enumerate(enhanced_script['scenes']):
            self.generate_visual(
                scene['visual'],
                f"assets/visual_{i}.png"
            )
        
        # Assemble video
        print("🎬 Assembling video...")
        self.assemble_video(enhanced_script, output_file)
        
        print(f"✅ Video created: {output_file}")

# Usage
if __name__ == "__main__":
    generator = AIVideoGenerator(
        gemini_key="YOUR_GEMINI_API_KEY",
        elevenlabs_key="YOUR_ELEVENLABS_API_KEY",
        openai_key="YOUR_OPENAI_API_KEY"
    )
    
    generator.generate_complete_video(
        "docs/VIDEO_TUTORIAL_SCRIPTS.md",
        "output/welcome_to_bookingzone.mp4"
    )
```

---

## 💰 Cost Breakdown

### Per Video Costs (7-minute video)

**Method 1: Fully Automated (Synthesia/Pictory)**
- Platform fee: $30-50/video
- **Total**: $30-50

**Method 2: Hybrid (Screen + AI)**
- ElevenLabs narration: $0.30/video
- Descript editing: $24/month (unlimited)
- **Total**: ~$1/video (after subscription)

**Method 3: Custom API Pipeline**
- Gemini API: $0.01/request × 10 = $0.10
- DALL-E 3: $0.04/image × 10 = $0.40
- ElevenLabs: $0.30/narration
- **Total**: $0.80/video

**Method 4: Interactive Annotation**
- Gemini Vision: $0.02/image × 20 = $0.40
- Screen recording: Free (OBS/Loom)
- **Total**: $0.40/video

### For Full Video Library (50 videos)

- **Synthesia**: $1,500-2,500
- **Hybrid**: $50 + $288/year
- **Custom API**: $40
- **Interactive**: $20

**Recommendation**: Start with Method 3 (Custom API Pipeline) for lowest cost and maximum control.

---

## 🚀 Quick Start: Generate First Video Now

```bash
# 1. Install dependencies
pip install moviepy google-generativeai openai pillow requests

# 2. Set API keys
export GEMINI_API_KEY="YOUR_KEY"
export ELEVENLABS_API_KEY="YOUR_KEY"
export OPENAI_API_KEY="YOUR_KEY"

# 3. Run generator
python generate_video.py --script "docs/VIDEO_TUTORIAL_SCRIPTS.md" --output "welcome.mp4"

# 4. Wait 10-15 minutes

# 5. Video ready! 🎉
```

---

## 📊 Quality Checklist

After AI generation, verify:
- [ ] Audio is clear and natural
- [ ] Visuals match narration
- [ ] Transitions are smooth
- [ ] Branding is consistent
- [ ] Duration matches script
- [ ] Resolution is 1080p minimum
- [ ] Captions are accurate
- [ ] Music volume is appropriate
- [ ] Loading times are acceptable
- [ ] Mobile-responsive thumbnail

---

## 🎯 Next Steps

1. **Choose Method**: Start with Method 3 (Custom API) for full control
2. **Generate First 3 Videos**: Welcome, AI Booking, Dashboard Tour
3. **Review & Iterate**: Get feedback, improve prompts
4. **Scale Production**: Generate remaining 47 videos
5. **Publish**: Upload to Help Center
6. **Monitor**: Track views, completion rates, feedback

---

## 📚 Resources

**AI Video Tools**:
- Synthesia: https://synthesia.io
- Pictory: https://pictory.ai
- Runway ML: https://runwayml.com
- ElevenLabs: https://elevenlabs.io

**APIs**:
- Gemini: https://ai.google.dev/
- OpenAI DALL-E: https://platform.openai.com/docs/guides/images
- ElevenLabs: https://elevenlabs.io/docs

**Video Editing**:
- MoviePy: https://zulko.github.io/moviepy/
- Descript: https://descript.com
- FFmpeg: https://ffmpeg.org

**Screen Recording**:
- OBS Studio: https://obsproject.com
- Loom: https://loom.com
- Camtasia: https://techsmith.com/camtasia

---

**Ready to generate videos?** 

Pick a method and start creating! All scripts are ready in `docs/VIDEO_TUTORIAL_SCRIPTS.md`.

**Estimated Time**: 
- First video: 2-4 hours (setup + generation)
- Subsequent videos: 30 minutes each (automated)

**Let's create amazing tutorials! 🚀**

