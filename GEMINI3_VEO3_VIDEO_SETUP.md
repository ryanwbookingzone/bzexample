# 🎬 Gemini 3 + Veo 3 Video Generation for BookingZone

## 🚀 What This Does

Automatically generates **professional help videos** for the BookingZone Help Center using:
- **Gemini 3** - Latest AI model for intelligent script writing
- **Veo 3** - Native video generation (8-second clips with audio)
- **Automated workflow** - From topic → script → video clips → final video

## ✨ Capabilities

### Gemini 3 Features
- Advanced reasoning and planning
- Multimodal understanding (text, images, video)
- Detailed script generation with timestamps
- Natural language narration
- Scene descriptions and visual directions

### Veo 3 Features
- **8-second video clips** with native audio
- **1080p quality** (up to 4K available)
- **Realistic motion** and camera movements
- **Text-to-video** from prompts
- **Style consistency** across scenes
- **Professional quality** output

## 📋 Prerequisites

### 1. Get Gemini API Access
- Visit: https://aistudio.google.com/app/apikey
- Click "Create API Key"
- Copy your API key

### 2. Upgrade to AI Pro or Ultra (Required for Veo 3)
- Free tier: Gemini 3 text generation ✅
- **Pro/Ultra tier**: Veo 3 video generation ✅ (Required)
- Pricing: ~$20-30/month
- Link: https://gemini.google/pricing

### 3. Install Dependencies
```bash
pip install google-generativeai moviepy pillow requests
```

### 4. Set Environment Variable
```bash
# Windows PowerShell
$env:GEMINI_API_KEY="your-api-key-here"

# Windows CMD
set GEMINI_API_KEY=your-api-key-here

# Linux/Mac
export GEMINI_API_KEY="your-api-key-here"
```

## 🎯 Usage

### Generate All Videos
```bash
python scripts/gemini3-video-generator.py
```

This will create 6 complete video tutorials:
1. **Complete Platform Tour** (15:30) - Full feature walkthrough
2. **AI Booking Magic** (8:45) - AI assistant demo
3. **Daily Operations Workflow** (12:20) - Best practices
4. **5-Minute Quick Start** (5:00) - Fast onboarding
5. **POS System Basics** (7:15) - Point of sale training
6. **Front Desk Check-In** (8:20) - Guest services

### Generate Single Video
```bash
python scripts/gemini3-video-generator.py ai-magic
```

Available video IDs:
- `complete-tour`
- `ai-magic`
- `daily-workflow`
- `quick-start`
- `pos-basics`
- `front-desk-checkin`

## 📁 Output Structure

```
generated_videos/
├── complete-tour/
│   ├── complete-tour_production_plan.json    # Complete production specs
│   ├── complete-tour_veo_prompts.json        # Veo 3 prompts for each scene
│   └── complete-tour_final_video.mp4         # Assembled final video
├── ai-magic/
│   ├── ai-magic_production_plan.json
│   ├── ai-magic_veo_prompts.json
│   └── ai-magic_final_video.mp4
└── generation_summary.json                    # Overall generation report

video_scripts/
├── complete-tour_script.txt                   # Human-readable scripts
├── ai-magic_script.txt
└── ...
```

## 🎬 How It Works

### Step 1: Gemini 3 Script Generation
```python
# Gemini 3 analyzes topic and generates detailed script
script = model.generate_content(f"""
Create a professional video script for: {topic['title']}
Duration: {topic['duration']}
Scenes: {topic['scenes']}
Include: timestamps, narration, visuals, on-screen text
""")
```

**Output**: Complete script with:
- Scene-by-scene breakdown
- Exact narration text
- Visual descriptions
- On-screen text callouts
- Timestamp markers

### Step 2: Veo 3 Video Generation
```python
# For each scene, generate 8-second video clip
for scene in scenes:
    veo_prompt = f"""
    Create professional software tutorial showing:
    {scene['visual']}
    {scene['actions']}
    Style: Clean UI, smooth cursor, 1080p
    """
    
    video_clip = generate_with_veo(veo_prompt)
```

**Output**: High-quality 8-second video clips for each scene

### Step 3: Assembly & Post-Production
- Stitch 8-second clips together
- Add voice-over narration
- Add background music (corporate)
- Add on-screen text callouts
- Add branding/logo watermark
- Export final video (1080p, 60fps)

## 🎨 Customization

### Edit Video Topics
In `gemini3-video-generator.py`, modify `VIDEO_TOPICS`:

```python
VIDEO_TOPICS = [
    {
        'id': 'my-custom-video',
        'title': 'My Custom Tutorial',
        'duration': '10:00',
        'description': 'Custom tutorial description',
        'scenes': [
            'Scene 1 description',
            'Scene 2 description',
            # ... more scenes
        ]
    }
]
```

### Customize Veo 3 Style
Modify the `veo_prompt` template:

```python
veo_prompt = f"""
Create a {YOUR_STYLE} video showing:
{scene['visual']}

Style: {YOUR_STYLE}          # Modern, Retro, Minimalist, etc.
Quality: {YOUR_QUALITY}       # 1080p, 4K
Tone: {YOUR_TONE}             # Professional, Casual, Fun
Camera: {YOUR_CAMERA}         # Static, Panning, Zooming
"""
```

### Customize Voice & Music
In production plan:

```python
'post_production': {
    'voice_over': 'Google Cloud Text-to-Speech (WaveNet)',
    'voice_gender': 'female',           # or 'male'
    'voice_accent': 'en-US-Standard',   # or 'en-GB', 'en-AU'
    'background_music': 'upbeat-corporate',  # or 'calm', 'energetic'
    'music_volume': 0.4,                # 40% volume
}
```

## 💰 Cost Estimates

### Gemini API Pricing (as of 2025)
- **Gemini 3 Text**: FREE (up to 60 requests/min)
- **Veo 3 Video**: ~$0.10 per 8-second clip
- **Storage**: ~100MB per video (YouTube upload)

### Per Video Cost
- Script generation: **FREE** (Gemini 3 text)
- Video clips (10 scenes × $0.10): **$1.00**
- Assembly & editing: **FREE** (automated)
- **Total per video: ~$1.00**

### All 6 Videos
- Complete Platform Tour (10 clips): $1.00
- AI Booking Magic (9 clips): $0.90
- Daily Operations (10 clips): $1.00
- Quick Start (5 clips): $0.50
- POS Basics (7 clips): $0.70
- Front Desk Check-In (8 clips): $0.80
- **Total: ~$5.90** for complete help center!

## 🔥 Advanced Features

### Real-Time Screen Recording Integration
Combine Veo 3 with actual screen recordings:

```python
# Mix Veo 3 intro/outro with real screen recordings
video_plan = {
    'intro': 'veo3_generated',      # AI-generated intro
    'demo': 'screen_recorded',      # Real BookingZone demo
    'outro': 'veo3_generated'       # AI-generated outro
}
```

### Multi-Language Support
Generate videos in multiple languages:

```python
LANGUAGES = ['en', 'es', 'fr', 'de', 'ja']

for lang in LANGUAGES:
    script = generate_script(topic, language=lang)
    video = generate_video(script, voice_accent=lang)
```

### Interactive Annotations
Add clickable hotspots to videos:

```python
annotations = [
    {'time': '01:30', 'text': 'Click here for more info', 'link': '/help/ai-booking'},
    {'time': '03:15', 'text': 'Try it now!', 'link': '/dashboard'}
]
```

## 📊 Quality Checklist

Before uploading videos to Help Center:

- [ ] Script reviewed and approved
- [ ] All scenes rendered correctly
- [ ] Audio narration clear and professional
- [ ] Background music not overpowering
- [ ] On-screen text readable and timed correctly
- [ ] Branding/logo visible but not intrusive
- [ ] Transitions smooth
- [ ] Final video 1080p @ 60fps
- [ ] File size < 500MB for web
- [ ] Uploaded to YouTube/Vimeo
- [ ] Embed link updated in Help Center

## 🚀 Deployment to Help Center

### Step 1: Generate Videos
```bash
python scripts/gemini3-video-generator.py
```

### Step 2: Upload to YouTube
```bash
# Upload each video
youtube-upload generated_videos/*/complete-tour_final_video.mp4 \
  --title "BookingZone Complete Platform Tour" \
  --description "Full walkthrough of BookingZone features"
```

### Step 3: Update Help Center
Edit `hospitality_suite/erp-frontend/src/app/help/page.tsx`:

```typescript
const featuredVideos = [
  {
    id: 'complete-tour',
    title: 'Complete Platform Tour',
    videoUrl: 'https://www.youtube.com/embed/YOUR_VIDEO_ID_HERE',  // ← Update this
    duration: '15:30',
    // ...
  }
];
```

### Step 4: Deploy
```bash
cd hospitality_suite/erp-frontend
npm run build
npm run start
```

## 🎓 Best Practices

### Script Writing
- Keep narration conversational and friendly
- Use active voice ("Click here" not "This should be clicked")
- Explain WHY, not just WHAT
- Include real-world examples
- Add pro tips and shortcuts

### Visual Design
- Use consistent color scheme (purple/blue)
- Show cursor movements clearly
- Highlight UI elements being discussed
- Use zoom-ins for important details
- Keep text on screen 3-5 seconds minimum

### Pacing
- 1 concept per scene (max 8 seconds)
- Pause 1-2 seconds between major steps
- Don't rush through complex features
- Repeat key information visually and verbally

### Accessibility
- Add closed captions (auto-generated from narration)
- Use high contrast text
- Provide transcript alongside video
- Ensure video works without audio (visual cues)

## 🐛 Troubleshooting

### "API Key not found"
```bash
echo $GEMINI_API_KEY    # Should show your key
# If empty, set it again
export GEMINI_API_KEY="your-key-here"
```

### "Veo 3 not available"
- Ensure you have **Gemini AI Pro or Ultra** subscription
- Free tier only supports text generation
- Upgrade at: https://gemini.google/pricing

### "Rate limit exceeded"
- Gemini 3 free tier: 60 requests/minute
- Add delays between videos: `time.sleep(30)`
- Or upgrade to paid tier for higher limits

### "Video quality low"
- Request 1080p explicitly in Veo prompt
- Use `quality: high` parameter
- Or request 4K (Pro/Ultra only)

### "Generation too slow"
- Generate videos in parallel (max 3 concurrent)
- Use smaller scenes (5-7 seconds instead of 8)
- Pre-generate scripts first, then videos

## 📚 Resources

- **Gemini API Docs**: https://ai.google.dev/gemini-api/docs
- **Veo 3 Overview**: https://gemini.google/re/overview/video-generation/
- **ReelMind AI** (Veo 3 platform): https://reelmind.ai
- **Google AI Studio**: https://aistudio.google.com/
- **Pricing**: https://gemini.google/pricing

## 🎉 Next Steps

1. **Get API key** and set environment variable
2. **Run generator** for one video first: `python scripts/gemini3-video-generator.py quick-start`
3. **Review output** in `generated_videos/quick-start/`
4. **Generate all videos** when satisfied
5. **Upload to YouTube** or host directly
6. **Update Help Center** with real video URLs
7. **Launch** and celebrate! 🎊

---

**Status**: ✅ READY TO USE
**Technology**: Gemini 3 + Veo 3 (Latest Google AI)
**Cost**: ~$5.90 for all 6 videos
**Quality**: Professional, 1080p @ 60fps
**Time**: ~2-3 hours for complete generation

The future of help documentation is here! 🚀








