"""Fix emoji encoding issues in enhanced_dashbot.py"""

# Read the file
with open('enhanced_dashbot.py', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace all emojis with plain text equivalents
replacements = {
    '🤖': '[BOT]',
    '🎨': '[DESIGN]',
    '✅': '[OK]',
    '🔥': '[FIRE]',
    '🎯': '[TARGET]',
    '🔄': '[REFRESH]',
    '🔍': '[SEARCH]',
    '❌': '[ERROR]',
    '📸': '[CAPTURE]',
    '⚠️': '[WARN]',
    '🎉': '[SUCCESS]',
    '💰': '[COST]',
}

for emoji, replacement in replacements.items():
    content = content.replace(emoji, replacement)

# Write back
with open('enhanced_dashbot.py', 'w', encoding='utf-8') as f:
    f.write(content)

print("[OK] Fixed all emojis in enhanced_dashbot.py")

