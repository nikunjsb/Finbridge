"""Create branded 1200x630 social cards. Optional: Python 3 + Pillow + DejaVu fonts."""
import hashlib
import json
from pathlib import Path
import re
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets' / 'social'
FONT_DIR = Path('/usr/share/fonts/truetype/dejavu')

def font(name, size):
    return ImageFont.truetype(str(FONT_DIR / name), size)

def wrap(draw, title, face, width):
    lines, line = [], ''
    for word in title.split():
        candidate = f'{line} {word}'.strip()
        if line and draw.textlength(candidate, font=face) > width:
            lines.append(line)
            line = word
        else:
            line = candidate
    return lines + [line]

def card(path, kicker, title, subtitle):
    if path.exists():
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    im = Image.new('RGB', (1200, 630), '#f3efe7')
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 1200, 15), fill='#202020')
    d.rounded_rectangle((64, 51, 135, 122), radius=17, fill='#202020')
    d.text((99, 87), 'A', font=font('DejaVuSans-Bold.ttf', 40), fill='#f3efe7', anchor='mm')
    d.text((156, 63), 'AtlasEveryday', font=font('DejaVuSans-Bold.ttf', 34), fill='#202020')
    d.text((158, 105), 'GERMANY · DEUTSCHLAND', font=font('DejaVuSans.ttf', 17), fill='#65665f')
    d.rounded_rectangle((64, 159, 1136, 489), radius=28, fill='#dce6db')
    d.text((101, 193), kicker, font=font('DejaVuSans-Bold.ttf', 23), fill='#42594b')
    for size in range(58, 31, -2):
        face = font('DejaVuSerif-Bold.ttf', size)
        lines = wrap(d, title, face, 990)
        line_height = int(size * 1.24)
        if len(lines) * line_height <= 222 and all(d.textlength(line, font=face) <= 990 for line in lines):
            break
    else:
        raise ValueError(f'Title does not fit: {title}')
    for i, line in enumerate(lines):
        d.text((100, 235 + i * line_height), line, font=face, fill='#202020')
    d.text((65, 532), subtitle, font=font('DejaVuSans.ttf', 24), fill='#3c403b')
    d.text((65, 573), 'atlas-everyday.com', font=font('DejaVuSans-Bold.ttf', 24), fill='#202020')
    d.rounded_rectangle((1020, 541, 1136, 588), radius=23, fill='#e7d8c6')
    d.text((1078, 564), 'DE', font=font('DejaVuSans-Bold.ttf', 23), fill='#202020', anchor='mm')
    im.save(path, format='PNG', optimize=True)

card(OUT / 'atlas-everyday.png', 'YOUR GUIDE TO LIFE IN GERMANY', 'Make everyday life in Germany easier.', 'Guides · Calculators · News · Germany & the world')
card(OUT / 'news.png', 'GERMANY EXPAT UPDATES', 'What is changing in Germany?', 'Policy updates, practical changes and official sources')
text = (ROOT / 'app.js').read_text(encoding='utf-8')
stories = json.loads(re.search(r'const expatNews=(\[[\s\S]*?\n\]);', text)[1])
for story in stories:
    slug, title = story['id'], story['title']
    if not re.fullmatch(r'[a-z0-9-]+', slug):
        raise ValueError(f'Invalid news slug: {slug}')
    digest = hashlib.sha256(title.encode()).hexdigest()[:12]
    path = OUT / 'news' / f'{slug}-{digest}.png'
    if not path.exists():
        card(path, 'GERMANY EXPAT UPDATES', title, 'News and practical guidance for life in Germany')
print(f'Social cards ready: {len(stories)} articles + 2 default cards.')
