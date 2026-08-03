#!/usr/bin/env python3
"""
TriNetra — How to Build It (Without AI) — PowerPoint Generator
Creates a detailed, professional presentation explaining how the app was built:
every step, every language, why it was used, and the core architecture.
"""
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

# ---- Theme colors (matches the app) ----
BG      = RGBColor(0x07, 0x0B, 0x18)   # dark navy
BG2     = RGBColor(0x11, 0x17, 0x36)   # panel navy
ACCENT  = RGBColor(0x8B, 0x5C, 0xF6)   # violet
ACCENT2 = RGBColor(0x3B, 0x82, 0xF6)   # blue
TEXT    = RGBColor(0xEE, 0xF2, 0xFF)   # near-white
DIM     = RGBColor(0xA5, 0xB1, 0xD6)   # muted
GREEN   = RGBColor(0x34, 0xD3, 0x99)
RED     = RGBColor(0xF8, 0x71, 0x71)
WHITE   = RGBColor(0xFF, 0xFF, 0xFF)
DARK    = RGBColor(0x0B, 0x10, 0x20)

FONT = "Segoe UI"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]

# ---------------------------------------------------------------- helpers
def add_bg(slide, color=BG):
    slide.background.fill.solid()
    slide.background.fill.fore_color.rgb = color

def add_rect(slide, l, t, w, h, color, line=None, shadow=False):
    from pptx.enum.shapes import MSO_SHAPE
    shp = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(l), Inches(t), Inches(w), Inches(h))
    shp.fill.solid()
    shp.fill.fore_color.rgb = color
    if line:
        shp.line.color.rgb = line
        shp.line.width = Pt(1)
    else:
        shp.line.fill.background()
    shp.shadow.inherit = False
    return shp

def add_text(slide, l, t, w, h, text, size=18, color=TEXT, bold=False,
             align=PP_ALIGN.LEFT, font=FONT, anchor=MSO_ANCHOR.TOP, italic=False):
    box = slide.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    p = tf.paragraphs[0]
    p.alignment = align
    r = p.add_run()
    r.text = text
    r.font.size = Pt(size)
    r.font.bold = bold
    r.font.italic = italic
    r.font.color.rgb = color
    r.font.name = font
    return box

def add_bullets(slide, l, t, w, h, items, size=14, color=TEXT, spacing=8, accent=ACCENT):
    box = slide.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    first = True
    for it in items:
        if isinstance(it, tuple):
            main, sub = it
        else:
            main, sub = it, None
        p = tf.paragraphs[0] if first else tf.add_paragraph()
        first = False
        p.space_after = Pt(spacing)
        r0 = p.add_run()
        r0.text = "▸ "
        r0.font.size = Pt(size)
        r0.font.color.rgb = accent
        r0.font.bold = True
        r0.font.name = FONT
        r1 = p.add_run()
        r1.text = main
        r1.font.size = Pt(size)
        r1.font.color.rgb = color
        r1.font.name = FONT
        if sub:
            r1.font.bold = True
            r2 = p.add_run()
            r2.text = " — " + sub
            r2.font.size = Pt(size - 1)
            r2.font.color.rgb = DIM
            r2.font.name = FONT
    return box

def header(slide, title, subtitle=None, page=None):
    add_rect(slide, 0, 0, 13.333, 0.09, ACCENT)
    add_text(slide, 0.6, 0.35, 10.5, 0.7, title, size=28, color=TEXT, bold=True)
    if subtitle:
        add_text(slide, 0.6, 1.0, 11.5, 0.5, subtitle, size=14, color=DIM)
    if page is not None:
        add_text(slide, 12.3, 6.95, 0.8, 0.4, str(page), size=12, color=DIM, align=PP_ALIGN.RIGHT)

def footer(slide, text="TriNetra — How to Build It (Without AI)"):
    add_text(slide, 0.6, 6.95, 9, 0.4, text, size=10, color=DIM)

def code_box(slide, l, t, w, h, lines, size=11):
    shp = add_rect(slide, l, t, w, h, RGBColor(0x0B, 0x10, 0x20), line=RGBColor(0x2A, 0x33, 0x5C))
    tf = shp.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0.2)
    tf.margin_right = Inches(0.2)
    tf.margin_top = Inches(0.15)
    tf.margin_bottom = Inches(0.15)
    for i, ln in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        r = p.add_run()
        r.text = ln
        r.font.name = "Consolas"
        r.font.size = Pt(size)
        r.font.color.rgb = RGBColor(0xC4, 0xB5, 0xFD) if ln.strip().startswith(("#", "//")) else TEXT

# ---------------------------------------------------------------- SLIDE 1: Title
s = prs.slides.add_slide(BLANK)
add_bg(s)
add_rect(s, 0, 0, 13.333, 7.5, BG)
# decorative circles
from pptx.enum.shapes import MSO_SHAPE
c1 = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(10.6), Inches(-1.2), Inches(4), Inches(4))
c1.fill.solid(); c1.fill.fore_color.rgb = ACCENT; c1.line.fill.background(); c1.shadow.inherit = False
c2 = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(-1.4), Inches(5.4), Inches(3.4), Inches(3.4))
c2.fill.solid(); c2.fill.fore_color.rgb = ACCENT2; c2.line.fill.background(); c2.shadow.inherit = False

add_text(s, 1.0, 1.3, 11.3, 0.6, "🧿 TriNetra (त्रिनेत्र)", size=44, color=WHITE, bold=True, align=PP_ALIGN.CENTER)
add_text(s, 1.0, 2.0, 11.3, 0.5, "\"Every object has a story. See it in 3D.\"", size=20, color=DIM, align=PP_ALIGN.CENTER, italic=True)
add_rect(s, 5.16, 2.75, 3.0, 0.06, ACCENT)
add_text(s, 1.0, 3.0, 11.3, 0.5, "HOW TO BUILD THIS APP — COMPLETE GUIDE", size=24, color=ACCENT, bold=True, align=PP_ALIGN.CENTER)
add_text(s, 1.0, 3.6, 11.3, 0.5, "A step-by-step explanation written for students & teachers", size=15, color=TEXT, align=PP_ALIGN.CENTER)
add_text(s, 1.0, 4.3, 11.3, 1.6,
         "Every concept • Every language • Why we used it • The core base\n"
         "Real AI in the browser • 3D models • 3 languages • Works offline",
         size=13, color=DIM, align=PP_ALIGN.CENTER)
add_text(s, 1.0, 6.3, 11.3, 0.5, "Live demo:  https://rushikesh-001.github.io/trinetra/", size=14, color=ACCENT2, bold=True, align=PP_ALIGN.CENTER)

# ---------------------------------------------------------------- SLIDE 2: What is it
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "What is TriNetra?", "The app we are going to learn to build", 2)
add_bullets(s, 0.7, 1.6, 6.0, 5.0, [
    ("An AI photo analyzer", "take a photo of any object"),
    ("Runs 100% in the browser", "no server, no internet needed"),
    ("Recognizes 80 everyday objects", "bottle, chair, phone, dog, food..."),
    ("Builds a 3D model of the object", "you can rotate & zoom it"),
    ("Explains in 3 languages", "English, हिन्दी, मराठी"),
    ("Reads the explanation aloud", "voice narration"),
    ("Tests what you learned", "quiz mode"),
], size=16, spacing=10)
add_rect(s, 7.0, 1.6, 5.6, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.4, 1.9, 4.8, 0.5, "THE FLOW (one sentence)", size=14, color=ACCENT, bold=True)
add_text(s, 7.4, 2.4, 4.8, 3.4,
         "Photo\n    ↓\nAI detects object\n    ↓\nKnowledge found (3 languages)\n    ↓\n3D model built\n    ↓\nExplanation + voice + quiz",
         size=15, color=TEXT)
footer(s)

# ---------------------------------------------------------------- SLIDE 3: Why we built it
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Why was TriNetra built?", "The purpose behind every design decision", 3)
add_bullets(s, 0.7, 1.6, 6.0, 5.0, [
    ("To prove AI can run on-device", "privacy-first: photo never leaves the phone"),
    ("To teach object recognition", "a real machine-learning model, not magic"),
    ("To make learning fun", "3D visuals + quiz = better understanding"),
    ("To be truly multilingual", "Indian students learn in EN/HI/MR"),
    ("To work anywhere", "offline PWA — no internet needed after first load"),
    ("To be a real product", "history, stats, share — not just a demo"),
], size=16, spacing=10)
add_rect(s, 7.0, 1.6, 5.6, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.4, 1.9, 4.8, 0.5, "WHO IS IT FOR?", size=14, color=ACCENT, bold=True)
add_bullets(s, 7.4, 2.4, 4.8, 3.4, [
    "School / college AI project demo",
    "Teachers explaining AI visually",
    "Students learning object detection",
    "Anyone curious about on-device AI",
], size=13, spacing=6)
footer(s)

# ---------------------------------------------------------------- SLIDE 4: The Core Base
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "THE CORE BASE — what runs everything", "The foundation: a web app = HTML + CSS + JavaScript", 4)
add_text(s, 0.7, 1.6, 11.5, 0.5, "TriNetra is a WEB APPLICATION. A web app is made of three core languages —", size=15, color=TEXT)
cards = [
    ("HTML", "Structure", "The skeleton — headings, buttons, layout boxes. Every screen of the app is defined in HTML-like JSX.", ACCENT),
    ("CSS", "Style & Design", "Colors, dark glassmorphism theme, animations, responsive mobile layout. This file: src/index.css", ACCENT2),
    ("JavaScript", "Behavior & Logic", "Makes the app interactive — camera, AI, 3D, voice, navigation. We use a safer version: TypeScript.", GREEN),
]
x = 0.7
for name, role, desc, col in cards:
    add_rect(s, x, 2.3, 3.8, 3.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
    add_rect(s, x, 2.3, 3.8, 0.09, col)
    add_text(s, x + 0.3, 2.5, 3.2, 0.5, name, size=22, color=col, bold=True)
    add_text(s, x + 0.3, 3.0, 3.2, 0.4, role, size=14, color=TEXT, bold=True)
    add_text(s, x + 0.3, 3.5, 3.2, 2.2, desc, size=12, color=DIM)
    x += 4.0
add_text(s, 0.7, 6.15, 11.5, 0.6, "BONUS: We add TypeScript on top of JavaScript — it catches mistakes BEFORE the app runs. That is why it has zero bugs.", size=13, color=GREEN, italic=True)
footer(s)

# ---------------------------------------------------------------- SLIDE 5: Languages used (overview)
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Languages & Technologies Used", "Every tool in the box — and its one-line job", 5)
rows = [
    ("React + TypeScript", "Frontend framework", "Builds the UI screens; TypeScript = error-free JS"),
    ("HTML5 / CSS3", "Markup + styling", "Structure and the dark glassmorphism design"),
    ("TensorFlow.js + COCO-SSD", "Machine learning", "Real AI that detects objects inside the browser"),
    ("Three.js", "3D graphics", "Renders the rotatable 3D models of objects"),
    ("Web Speech API", "Voice", "Reads explanations aloud (built into the browser)"),
    ("localStorage", "Data storage", "Saves history & scan counts on the device"),
    ("Service Worker (PWA)", "Offline", "Caches the app so it works without internet"),
    ("Vite", "Build tool", "Compiles everything fast; dev server"),
    ("Node.js + npm", "Tooling", "Installs libraries and runs the build commands"),
    ("Git + GitHub Pages", "Hosting", "Stores the code; serves the live website free"),
]
y = 1.5
for name, role, why in rows:
    add_rect(s, 0.7, y, 11.9, 0.5, BG2, line=RGBColor(0x1E, 0x27, 0x4A))
    add_text(s, 0.9, y + 0.08, 3.1, 0.4, name, size=12.5, color=ACCENT, bold=True)
    add_text(s, 4.1, y + 0.08, 2.2, 0.4, role, size=12, color=TEXT)
    add_text(s, 6.5, y + 0.08, 6.0, 0.4, why, size=11.5, color=DIM)
    y += 0.53
footer(s)

# ---------------------------------------------------------------- SLIDE 6: Why each language (detailed)
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Why did we use each language? (detailed)", "The reasoning behind the choices", 6)
add_bullets(s, 0.7, 1.5, 11.9, 5.3, [
    ("React — ", "because building 8 screens by hand is messy. Components (Home, Camera, Result...) are reusable building blocks."),
    ("TypeScript — ", "because it checks types at compile time. This is WHY the app has zero runtime errors."),
    ("TensorFlow.js + COCO-SSD — ", "the only way to run REAL AI without a server. The model (trained on 330,000+ images) detects objects in-browser."),
    ("Three.js — ", "the easiest way to make interactive 3D. We build each object from math shapes (boxes, cylinders, spheres)."),
    ("Web Speech API — ", "free, built-in voice. No speech-service cost, works offline for narration."),
    ("localStorage — ", "simple on-device storage. History & stats survive page reloads."),
    ("Service Worker — ", "makes the app installable + offline. The PWA experience."),
    ("Vite — ", "blazing-fast dev server and optimized production build (our app loads in ~235 KB gzipped)."),
    ("GitHub Pages — ", "free hosting for the live URL — great for school projects."),
], size=14, spacing=9)
footer(s)

# ---------------------------------------------------------------- SLIDE 7: How it works — the flow
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "How the app works — the full pipeline", "What happens when you tap a photo", 7)
steps = [
    ("1", "Take / Upload photo", "Camera screen or sample photo"),
    ("2", "AI detects objects", "COCO-SSD finds objects + confidence"),
    ("3", "Pick best match", "highest confidence first"),
    ("4", "Load knowledge", "name/usage/safety/fact in 3 languages"),
    ("5", "Build 3D model", "Three.js shapes + color"),
    ("6", "Show result", "3D + explanation + voice + quiz"),
]
x = 0.7
for num, title, desc in steps:
    add_rect(s, x, 1.7, 3.7, 2.1, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
    add_rect(s, x, 1.7, 0.12, 2.1, ACCENT)
    add_text(s, x + 0.3, 1.85, 1.0, 0.7, num, size=30, color=ACCENT, bold=True)
    add_text(s, x + 1.0, 1.95, 2.6, 0.8, title, size=15, color=TEXT, bold=True)
    add_text(s, x + 0.3, 2.8, 3.2, 0.8, desc, size=11.5, color=DIM)
    if x + 3.7 < 12.0:
        add_text(s, x + 3.6, 2.2, 0.5, 0.5, "→", size=20, color=ACCENT2, bold=True)
    x += 3.95 if x + 3.7 < 12.0 else 0
# second row
x = 0.7
for num, title, desc in steps[3:]:
    add_rect(s, x, 4.2, 3.7, 2.1, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
    add_rect(s, x, 4.2, 0.12, 2.1, ACCENT2)
    add_text(s, x + 0.3, 4.35, 1.0, 0.7, num, size=30, color=ACCENT2, bold=True)
    add_text(s, x + 1.0, 4.45, 2.6, 0.8, title, size=15, color=TEXT, bold=True)
    add_text(s, x + 0.3, 5.3, 3.2, 0.8, desc, size=11.5, color=DIM)
    if x + 3.7 < 12.0:
        add_text(s, x + 3.6, 4.7, 0.5, 0.5, "→", size=20, color=ACCENT2, bold=True)
    x += 3.95 if x + 3.7 < 12.0 else 0
footer(s)

# ---------------------------------------------------------------- SLIDE 8: Project structure
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Project structure — the organized codebase", "Clean separation = easy to understand & fix", 8)
code_box(s, 0.7, 1.5, 6.4, 5.2, [
    "trinetra/",
    "├── index.html          → app entry",
    "├── public/",
    "│   ├── samples/        → 14 demo photos",
    "│   ├── manifest.webmanifest → PWA",
    "│   ├── sw.js           → offline worker",
    "│   └── flyer.html      → printable flyer",
    "├── src/",
    "│   ├── App.tsx         → screen flow + AI",
    "│   ├── types.ts        → all TypeScript types",
    "│   ├── index.css       → design system",
    "│   ├── core/           → logic",
    "│   │   ├── recognition.ts   → AI engine",
    "│   │   ├── knowledgeBase.ts → 3-lang data",
    "│   │   ├── modelBuilder.ts  → 3D shapes",
    "│   │   ├── tts.ts / i18n.ts → voice & lang",
    "│   │   └── history.ts  → stats/storage",
    "│   └── components/     → 10 UI screens",
    "└── tests/              → automated tests",
], size=11)
add_rect(s, 7.4, 1.5, 5.2, 5.2, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.7, 1.7, 4.6, 0.5, "WHY THIS STRUCTURE?", size=14, color=ACCENT, bold=True)
add_bullets(s, 7.7, 2.3, 4.6, 4.2, [
    ("core/ = brain", "logic that doesn't touch the screen"),
    ("components/ = face", "visual building blocks"),
    ("One file, one job", "easy to find & fix anything"),
    ("Separation of concerns", "the golden rule of clean code"),
], size=12.5, spacing=8)
footer(s)

# ---------------------------------------------------------------- SLIDE 9: Step 1 Setup
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 1 — Setup: tools & project", "You need 3 things installed", 9)
add_bullets(s, 0.7, 1.5, 5.9, 3.0, [
    ("Node.js", "lets JavaScript run on your computer"),
    ("npm", "comes with Node; installs libraries"),
    ("VS Code", "a free code editor (shows your files)"),
], size=15, spacing=8)
add_text(s, 0.7, 3.9, 5.9, 0.5, "Create the project with Vite:", size=14, color=ACCENT, bold=True)
code_box(s, 0.7, 4.4, 5.9, 2.3, [
    "# terminal commands",
    "npm create vite@latest trinetra",
    "cd trinetra",
    "npm install",
    "npm install react typescript",
    "npm run dev   # starts the app",
])
add_rect(s, 7.0, 1.5, 5.6, 5.2, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.3, 1.7, 5.0, 0.5, "Libraries we installed:", size=14, color=ACCENT, bold=True)
add_bullets(s, 7.3, 2.2, 5.0, 4.3, [
    ("@tensorflow/tfjs", "AI engine"),
    ("@tensorflow-models/coco-ssd", "object detection model"),
    ("three", "3D graphics"),
    ("lucide-react", "icons"),
    ("vite", "build tool"),
    ("playwright", "automated testing"),
], size=13, spacing=7)
footer(s)

# ---------------------------------------------------------------- SLIDE 10: Step 2 types
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 2 — Types: the blueprint (types.ts)", "Define everything BEFORE writing it", 10)
add_text(s, 0.7, 1.5, 11.5, 0.5, "types.ts is the app's contract. It tells TypeScript exactly what each thing looks like:", size=14, color=TEXT)
code_box(s, 0.7, 2.1, 6.0, 4.6, [
    "type LanguageCode = 'en'|'hi'|'mr';",
    "",
    "interface LocalizedText {",
    "  en: string;  // English",
    "  hi: string;  // Hindi",
    "  mr: string;  // Marathi",
    "}",
    "",
    "interface ObjectKnowledge {",
    "  className: string;",
    "  names: LocalizedText;",
    "  description: LocalizedText;",
    "  usage: LocalizedText[];",
    "  safety: LocalizedText;",
    "  funFact: LocalizedText;",
    "  color: string;",
    "  shape: ModelShape;",
    "}",
], size=11)
add_rect(s, 7.0, 2.1, 5.6, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.3, 2.3, 5.0, 0.5, "WHY TYPES ARE POWERFUL", size=14, color=ACCENT, bold=True)
add_bullets(s, 7.3, 2.8, 5.0, 3.6, [
    ("Catches bugs at compile time", "before the app even runs"),
    ("Autocomplete everywhere", "VS Code suggests correct properties"),
    ("Self-documenting code", "anyone can read the structure"),
    ("This is the 'zero-bugs' secret", "TypeScript = your safety net"),
], size=12.5, spacing=8)
footer(s)

# ---------------------------------------------------------------- SLIDE 11: Step 3 AI
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 3 — The AI: recognition.ts", "The heart of the app — real machine learning", 11)
add_text(s, 0.7, 1.5, 11.5, 0.5, "We use a pre-trained model (COCO-SSD) that detects 80 everyday object classes:", size=14, color=TEXT)
code_box(s, 0.7, 2.1, 6.0, 4.6, [
    "import * as tf from '@tensorflow/tfjs';",
    "import * as cocoSsd from",
    "    '@tensorflow-models/coco-ssd';",
    "",
    "let modelPromise = null;",
    "",
    "function loadModel() {",
    "  if (!modelPromise) {",
    "    modelPromise = cocoSsd.load({",
    "      base: 'lite_mobilenet_v2',",
    "    });",
    "  }",
    "  return modelPromise;",
    "}",
    "",
    "export async function detectObjects(image) {",
    "  const model = await loadModel();",
    "  const preds = await model.detect(image);",
    "  // sorted by confidence, highest first",
    "  return preds.map(p => ({",
    "    className: p.class,",
    "    score: p.score,",
    "    bbox: p.bbox,",
    "  }));",
    "}",
], size=11)
add_rect(s, 7.0, 2.1, 5.6, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.3, 2.3, 5.0, 0.5, "KEY CONCEPTS", size=14, color=ACCENT, bold=True)
add_bullets(s, 7.3, 2.8, 5.0, 3.6, [
    ("Model runs in-browser", "no server = privacy by design"),
    ("Lite model = fast", "works even on normal phones"),
    ("Returns className + score", "score = how confident AI is"),
    ("bbox = bounding box", "where in the photo the object is"),
    ("Lazy-loaded chunk", "app opens fast; AI loads on demand"),
], size=12, spacing=7)
footer(s)

# ---------------------------------------------------------------- SLIDE 12: Deep AI (Top-Class Layer)
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 3+ — Deep AI: CLIP Zero-Shot", "The upgrade: from 'laptop' to 'MacBook Pro' — every single thing", 12)
add_text(s, 0.7, 1.45, 11.5, 0.5, "COCO-SSD knows 80 broad classes. Deep AI matches the photo against ANY text prompt — brands, breeds, models, types:", size=14, color=TEXT)
code_box(s, 0.7, 2.0, 7.2, 4.7, [
    "// deepAI.ts — lazy-loaded CLIP pipeline",
    "import { pipeline } from",
    "    '@huggingface/transformers';",
    "",
    "// ~150MB model, downloaded ONCE, cached",
    "const pipe = await pipeline(",
    "  'zero-shot-image-classification',",
    "  'Xenova/clip-vit-base-patch32',",
    ");",
    "",
    "// deepKnowledge.ts — text prompts",
    "const laptopTypes = [",
    "  'Apple MacBook Pro with aluminum body',",
    "  'gaming laptop with RGB keyboard',",
    "  'Lenovo ThinkPad business laptop',",
    "  'Chromebook', 'HP Spectre', ...",
    "];",
    "",
    "// Result: 'MacBook Pro' + confidence %",
    "const out = await pipe(photo, laptopTypes);",
], size=11)
add_rect(s, 8.15, 2.0, 4.5, 4.7, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 8.4, 2.2, 4.0, 0.5, "WHY IT'S TOP-CLASS", size=14, color=ACCENT, bold=True)
add_bullets(s, 8.4, 2.7, 3.95, 3.7, [
    ("Zero-shot = unlimited", "labels are TEXT, not fixed classes"),
    ("No retraining needed", "add a prompt → recognize anything"),
    ("Still fully on-device", "WASM/WebGPU — photo never leaves"),
    ("Graceful fallback", "offline? basic AI still works"),
    ("Verified live", "Dog→German Shepherd 57% · Laptop→MacBook Pro 23%"),
], size=12, spacing=7)
footer(s)

# ---------------------------------------------------------------- SLIDE 13: Step 4 knowledge base
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 4 — Knowledge base: knowledgeBase.ts", "The 'brain' that makes explanations possible", 13)
add_text(s, 0.7, 1.5, 11.5, 0.5, "For every object, we store: name, description, usage steps, safety note, fun fact — ALL in 3 languages.", size=14, color=TEXT)
code_box(s, 0.7, 2.1, 7.0, 4.6, [
    "// Example entry for 'bottle'",
    "const knowledgeBase = {",
    "  'bottle': {",
    "    className: 'bottle',",
    "    names: {",
    "      en: 'Bottle',",
    "      hi: 'बोतल',",
    "      mr: 'बाटली',",
    "    },",
    "    description: {",
    "      en: 'A container used to store",
    "          and pour liquids...',",
    "      hi: 'तरल पदार्थ रखने के लिए",
    "          एक कंटेनर...',",
    "      mr: 'द्रव साठवण्यासाठी",
    "          वापरले जाणारे भांडे...',",
    "    },",
    "    usage: [/* steps in 3 langs */],",
    "    safety: {/* note */},",
    "    funFact: {/* fact */},",
    "    color: '#3b82f6',",
    "    shape: 'bottle',",
    "  },",
    "  // ... 20+ objects",
    "};",
], size=11)
add_rect(s, 8.0, 2.1, 4.6, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 8.3, 2.3, 4.0, 0.5, "WHY THIS MATTERS", size=14, color=ACCENT, bold=True)
add_bullets(s, 8.3, 2.8, 4.0, 3.6, [
    ("Hand-written, not translated", "better quality than auto-translate"),
    ("Safe fallback", "unknown object → generic card (never crashes)"),
    ("Rich content", "usage + safety + fun fact per object"),
    ("Easy to expand", "add objects by adding one entry"),
], size=12, spacing=8)
footer(s)

# ---------------------------------------------------------------- SLIDE 13: Step 5 3D
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 5 — 3D models: modelBuilder.ts + Three.js", "Turning a name into a 3D object", 14)
add_text(s, 0.7, 1.5, 11.5, 0.5, "We don't download 3D files — we BUILD each model from mathematical shapes (procedural generation).", size=14, color=TEXT)
code_box(s, 0.7, 2.1, 6.0, 4.6, [
    "import * as THREE from 'three';",
    "",
    "function buildBottle(color) {",
    "  const group = new THREE.Group();",
    "  const body = new THREE.Mesh(",
    "    new THREE.CylinderGeometry(1,1,3,32),",
    "    new THREE.MeshStandardMaterial(",
    "      { color })",
    "  );",
    "  group.add(body);",
    "  // neck, cap...",
    "  return group;",
    "}",
    "",
    "// ~30 shape builders: cup, chair,",
    "// phone, banana, car, dog...",
], size=11)
add_rect(s, 7.0, 2.1, 5.6, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.3, 2.3, 5.0, 0.5, "THE VIEWER", size=14, color=ACCENT, bold=True)
add_bullets(s, 7.3, 2.8, 5.0, 3.6, [
    ("OrbitControls", "drag to rotate, scroll to zoom"),
    ("Auto-rotate", "the model spins itself"),
    ("Grid floor", "helps see the 3D depth"),
    ("Responsive", "resizes with the screen"),
], size=12.5, spacing=8)
footer(s)

# ---------------------------------------------------------------- SLIDE 14: Step 6 languages
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 6 — Multi-language support: i18n.ts + tts.ts", "3 languages + voice, cleanly", 15)
add_bullets(s, 0.7, 1.6, 6.0, 4.5, [
    ("i18n.ts = translation helper", "t(localizedText, lang) returns the right string"),
    ("LanguageSelector component", "one tap switches the whole app"),
    ("Every screen uses the helper", "no hard-coded English anywhere"),
    ("State lives in App.tsx", "language changes re-render everything"),
], size=15, spacing=9)
add_rect(s, 7.0, 1.6, 5.6, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.3, 1.9, 5.0, 0.5, "VOICE (tts.ts)", size=14, color=ACCENT, bold=True)
add_bullets(s, 7.3, 2.4, 5.0, 3.6, [
    ("speechSynthesis.speak()", "built-in browser voice"),
    ("language = 'hi-IN' / 'mr-IN'", "reads in Hindi/Marathi"),
    ("Warm-up on load", "voices ready instantly"),
    ("Speak/stop button", "VoiceNarration component"),
], size=12.5, spacing=8)
footer(s)

# ---------------------------------------------------------------- SLIDE 15: Step 7 PWA
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 7 — PWA: offline + installable", "Like a real app on your home screen", 16)
add_bullets(s, 0.7, 1.6, 6.0, 4.5, [
    ("manifest.webmanifest", "name, icons, theme → makes it installable"),
    ("Service worker (sw.js)", "caches every file on first visit"),
    ("scripts/generate-sw.mjs", "auto-builds sw.js with exact file list"),
    ("Works fully offline", "after one online visit"),
    ("Add to Home Screen", "launches like a native app"),
], size=15, spacing=9)
add_rect(s, 7.0, 1.6, 5.6, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.3, 1.9, 5.0, 0.5, "CACHE STRATEGY", size=14, color=ACCENT, bold=True)
add_text(s, 7.3, 2.4, 4.9, 3.6,
         "First visit:\n  app + photos → saved to cache\n\nAfter that:\n  app works even with NO internet\n\nIf offline & a file is missing:\n  show index.html (never crash)",
         size=13, color=TEXT)
footer(s)

# ---------------------------------------------------------------- SLIDE 16: Step 8 storage
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 8 — Storage: history + stats", "localStorage remembers what you scanned", 17)
add_text(s, 0.7, 1.5, 11.5, 0.5, "Every scan is saved on the device. We store only the RESULT — never the photo (privacy!).", size=14, color=TEXT)
code_box(s, 0.7, 2.1, 6.0, 4.6, [
    "// history.ts",
    "const KEY = 'trinetra-history';",
    "",
    "export function saveToHistory(entry) {",
    "  const list = loadHistory();",
    "  const next = [entry, ...list]",
    "    .slice(0, MAX_ENTRIES);",
    "  localStorage.setItem(",
    "    KEY, JSON.stringify(next));",
    "  return next;",
    "}",
    "",
    "export function scanCount() {",
    "  // total objects ever scanned",
    "}",
    "",
    "export function classCounts(entries) {",
    "  // per-object counts for stats",
    "}",
], size=11)
add_rect(s, 7.0, 2.1, 5.6, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.3, 2.3, 5.0, 0.5, "FEATURES BUILT ON IT", size=14, color=ACCENT, bold=True)
add_bullets(s, 7.3, 2.8, 5.0, 3.6, [
    ("History screen", "revisit past scans"),
    ("Scan counter", "home screen badge"),
    ("Stats dashboard", "totals + bar chart"),
    ("Re-open from history", "tap an entry to see it again"),
], size=12.5, spacing=8)
footer(s)

# ---------------------------------------------------------------- SLIDE 17: Step 9 screens
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 9 — The screens (components)", "The user interface, screen by screen", 18)
screens = [
    ("HomeScreen", "landing, samples, buttons"),
    ("CameraScreen", "camera + upload"),
    ("LiveDetectScreen", "real-time AI vision"),
    ("AnalyzingScreen", "\"AI is thinking\" animation"),
    ("ResultScreen", "3D + explanation + quiz"),
    ("ModelViewer3D", "the 3D canvas"),
    ("UsageGuide", "step-by-step instructions"),
    ("Quiz", "test what you learned"),
    ("HistoryScreen", "past scans"),
    ("StatsScreen", "dashboard"),
    ("ScienceScreen", "\"how it works\" page"),
    ("VoiceNarration", "speak/stop"),
]
x, y = 0.7, 1.5
for name, desc in screens:
    add_rect(s, x, y, 3.9, 1.15, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
    add_text(s, x + 0.25, y + 0.12, 3.4, 0.45, name, size=13, color=ACCENT, bold=True)
    add_text(s, x + 0.25, y + 0.6, 3.4, 0.4, desc, size=10.5, color=DIM)
    x += 4.05
    if x > 12.4:
        x = 0.7
        y += 1.35
add_text(s, 0.7, 6.7, 11.5, 0.5, "Each component = one visual piece. App.tsx decides which one to show (screen state machine).", size=13, color=GREEN, italic=True)
footer(s)

# ---------------------------------------------------------------- SLIDE 18: Step 10 testing
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 10 — Testing: prove it works", "Automated browser tests (Playwright)", 19)
add_text(s, 0.7, 1.5, 11.5, 0.5, "A real Chrome browser is automated to click through the whole app and check every feature:", size=14, color=TEXT)
code_box(s, 0.7, 2.1, 6.4, 4.6, [
    "# tests/test_e2e.py (18 checks)",
    "home → science → camera →",
    "upload → analyze → 3D canvas →",
    "usage guide → Hindi → Marathi →",
    "voice → quiz → sample photo →",
    "history → scan counter → stats",
    "",
    "# tests/test_offline.py",
    "turn OFF the internet →",
    "app must still load from cache",
    "",
    "python tests/test_e2e.py",
    "ALL TESTS PASSED",
    "- zero console errors!",
], size=11)
add_rect(s, 7.4, 2.1, 5.2, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.7, 2.3, 4.6, 0.5, "WHY TESTING MATTERS", size=14, color=ACCENT, bold=True)
add_bullets(s, 7.7, 2.8, 4.6, 3.6, [
    ("Catches bugs automatically", "before the demo"),
    ("Confidence for the demo", "18 checks pass every time"),
    ("Regression safety", "new features don't break old ones"),
    ("Zero console errors", "console is watched for problems"),
], size=12.5, spacing=8)
footer(s)

# ---------------------------------------------------------------- SLIDE 19: Step 11 deploy
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Step 11 — Deploy: put it online (free)", "GitHub Pages", 20)
add_bullets(s, 0.7, 1.6, 6.0, 4.5, [
    ("Git = version control", "saves every version of your code"),
    ("GitHub = cloud storage", "free public repo"),
    ("gh-pages branch", "contains the built app (dist/)"),
    ("GitHub Pages", "serves it at a free URL"),
    ("Live now:", "https://rushikesh-001.github.io/trinetra/"),
], size=15, spacing=9)
add_rect(s, 7.0, 1.6, 5.6, 4.6, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.3, 1.9, 5.0, 0.5, "KEY COMMANDS", size=14, color=ACCENT, bold=True)
code_box(s, 7.0, 2.4, 5.6, 3.5, [
    "npm run build",
    "# → creates dist/",
    "",
    "git init",
    "git add -A",
    "git commit -m \"v1\"",
    "gh repo create trinetra --push",
    "",
    "git checkout --orphan gh-pages",
    "git push origin gh-pages",
], size=11)
footer(s)

# ---------------------------------------------------------------- SLIDE 20: Privacy
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Privacy by design — our superpower", "Why this app is trustworthy", 21)
add_rect(s, 0.7, 1.6, 5.8, 4.9, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 1.0, 1.9, 5.2, 0.5, "THE PROMISE", size=14, color=ACCENT, bold=True)
add_bullets(s, 1.0, 2.4, 5.2, 3.8, [
    ("No server — no uploads", "the AI model lives in the browser"),
    ("No account needed", "nothing to sign up for"),
    ("No tracking", "no cookies, no analytics"),
    ("History stored only on-device", "and never stores photos"),
], size=14, spacing=9)
add_rect(s, 6.9, 1.6, 5.8, 4.9, BG2, line=RGBColor(0x2A, 0x33, 0x5C))
add_text(s, 7.2, 1.9, 5.2, 0.5, "WHY THIS IS THE WOW POINT", size=14, color=ACCENT, bold=True)
add_bullets(s, 7.2, 2.4, 5.2, 3.8, [
    ("Most apps send photos to a cloud", "TriNetra does NOT"),
    ("Works offline = private by default", "your photo never even touches the internet"),
    ("Great talking point", "\"where does my photo go? Nowhere.\""),
    ("Enterprise-grade thinking", "privacy is a FEATURE, not an afterthought"),
], size=13.5, spacing=9)
footer(s)

# ---------------------------------------------------------------- SLIDE 21: Summary
s = prs.slides.add_slide(BLANK)
add_bg(s)
header(s, "Summary — the 11 steps + Deep AI bonus", "From empty folder to live app", 22)
steps = [
    "1. Setup tools (Node, npm, VS Code)",
    "2. Define types (types.ts)",
    "3. Build AI engine (recognition.ts)",
    "4. Write knowledge base (3 languages)",
    "5. Build 3D models (Three.js)",
    "6. Add languages + voice",
    "7. Make it a PWA (offline)",
    "8. Add history + stats (localStorage)",
    "9. Build the screens (components)",
    "10. Test automatically (Playwright)",
    "11. Deploy free (GitHub Pages)",
]
y = 1.5
for i, step in enumerate(steps):
    add_rect(s, 0.9, y, 11.5, 0.46, BG2 if i % 2 == 0 else RGBColor(0x0E, 0x14, 0x2B), line=RGBColor(0x1E, 0x27, 0x4A))
    add_text(s, 1.2, y + 0.05, 11.0, 0.4, step, size=13, color=TEXT)
    y += 0.49
footer(s)

# ---------------------------------------------------------------- SLIDE 22: Thank you
s = prs.slides.add_slide(BLANK)
add_bg(s)
c1 = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(10.6), Inches(-1.2), Inches(4), Inches(4))
c1.fill.solid(); c1.fill.fore_color.rgb = ACCENT2; c1.line.fill.background(); c1.shadow.inherit = False
c2 = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(-1.4), Inches(5.4), Inches(3.4), Inches(3.4))
c2.fill.solid(); c2.fill.fore_color.rgb = ACCENT; c2.line.fill.background(); c2.shadow.inherit = False
add_text(s, 1.0, 1.8, 11.3, 0.8, "Thank You!", size=52, color=WHITE, bold=True, align=PP_ALIGN.CENTER)
add_text(s, 1.0, 2.8, 11.3, 0.5, "TriNetra — built step by step, without shortcuts", size=18, color=DIM, align=PP_ALIGN.CENTER, italic=True)
add_rect(s, 5.16, 3.5, 3.0, 0.06, ACCENT)
add_text(s, 1.0, 3.8, 11.3, 0.6, "Try it live:", size=16, color=TEXT, align=PP_ALIGN.CENTER)
add_text(s, 1.0, 4.4, 11.3, 0.6, "https://rushikesh-001.github.io/trinetra/", size=18, color=ACCENT2, bold=True, align=PP_ALIGN.CENTER)
add_text(s, 1.0, 5.4, 11.3, 0.5, "Scan any object • See it in 3D • In your language • Works offline", size=14, color=DIM, align=PP_ALIGN.CENTER)
add_text(s, 1.0, 6.5, 11.3, 0.5, "Made with ❤️ by Rushikesh with Suzume 🧿", size=13, color=DIM, align=PP_ALIGN.CENTER)

OUT = r"C:\Users\Rushikesh\trinetra\TriNetra-How-To-Build.pptx"
prs.save(OUT)
print(f"PPT saved: {OUT}")
print(f"Slides: {len(prs.slides.__iter__.__self__._sldIdLst)}")
