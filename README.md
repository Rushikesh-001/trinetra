# 🧿 TriNetra (त्रिनेत्र) — "See Beyond"

> **Every object has a story. See it in 3D.**
> An AI-powered web app: take a photo of any object → AI recognizes it in your
> browser → see a 3D model + full explanation in **English / हिन्दी / मराठी**,
> with a usage guide, safety note, fun fact, voice narration, and a quiz.

## 🌐 LIVE

**https://rushikesh-001.github.io/trinetra/**

Works on any phone/PC, installable like an app, and works **offline** after
the first visit (PWA).

---

## ✨ What it does (the demo story)

1. **📸 Capture or upload** — take a photo with your camera, upload from gallery,
   or pick a **built-in sample photo** (perfect for a no-camera demo).
2. **🤖 AI recognizes** — TensorFlow.js + COCO-SSD runs a real machine-learning
   model **entirely in the browser**. The photo **never leaves the device**.
3. **🧊 3D model** — Three.js builds a rotatable 3D model of the object.
4. **🗣️ Full explanation** — name, what it is, step-by-step usage guide, safety
   note, fun fact — all translated into English, Hindi and Marathi.
5. **🔊 Voice narration** — the explanation is read aloud using your device's
   built-in voices.
6. **🎯 Quiz** — test what you learned (great for teachers/classrooms).
7. **📚 History** — past scans are saved on the device for revisiting.
8. **🔬 "How it works" page** — a teacher-friendly explanation of the AI science.
9. **🔢 Scan counter** — total objects scanned, shown on the home screen.
10. **🖼️ 14 sample photos** — banana, bottle, chair, cup, phone, book, dog, cat,
    apple, orange, laptop, TV, remote, scissors — always demo-ready.
11. **🎯 AI Vision box** — the photo with the AI's detection box drawn on it.
12. **📹 Live AI detection** — point the camera at anything; objects are
    recognized in real time with on-screen boxes.
13. **🏆 Stats dashboard** — total scans, most-detected object, bar breakdown.
14. **📄 Printable flyer** — `flyer.html` + QR code of the live URL (in `dist/`).
15. **🧠 Deep AI** — one tap on "Run Deep AI" loads a **CLIP zero-shot model**
    (`@huggingface/transformers`, runs 100% locally via WebGPU/WASM) that gives
    fine-grained IDs — e.g. Dog → *German Shepherd*, Laptop → *MacBook Pro*,
    Apple → *Red Apple*. Gracefully falls back if the model can't load.
16. **✨ Premium redesign** — hero + bento feature grid home, confidence badge,
    photo with AI detection box, and 3D models that **sit on the ground** (PBR
    lighting + contact shadow) instead of floating.
17. **📚 Tutorial website** — "How to Build TriNetra Without AI" at
    `https://rushikesh-001.github.io/trinetra/tutorial/` — an 11-step teaching
    guide with Deep AI section, real results table, FAQ and a "what you learned"
    checklist.
18. **📊 Teaching pack** — `TriNetra-How-To-Build.pptx` (23 slides) + ready-to-send
    WhatsApp message files.

---

## 🚀 How to run it

```powershell
cd C:\Users\Rushikesh\trinetra
npm install        # only the first time
npm run dev        # start the development server
```

Open **http://localhost:5173** in Chrome/Edge.

For the **production build** (faster, real-world version):

```powershell
npm run build      # compiles everything into dist/
npm run preview    # serves the production build
```

Then open **http://localhost:4173**.

---

## 🎓 Teacher demo script (60 seconds)

1. Open the app → "Start — Take a Photo".
2. **Don't rely on the camera** — click a **sample photo** (e.g. *Bottle*).
3. Watch the "Analyzing" animation → AI detects the object.
4. Show the **3D model** — drag to rotate it.
5. Switch language to **हिन्दी** or **मराठी** — the whole explanation changes.
6. Tap **🔊 voice** — it reads the explanation aloud.
7. Tap **🎯 Start Quiz** — answer 3 questions, see the score.
8. Tap **"How it works"** — show the teacher the science page.
9. Mention: *"The AI runs on this device — no internet needed, photo never
   uploaded."* ← **This is the wow point.**

## 📦 Distribution (share without installing)

The build folder `dist/` is a complete static website. You can:

- **Host it anywhere** — GitHub Pages, Netlify, Vercel, or any static host.
- **Run it locally** — any simple web server: `npx serve dist` or `npm run preview`.
- **Demo offline** — the AI model loads from the internet once, then is cached.

---

## 🏗️ How the code is organized

```
trinetra/
├── index.html                 → App entry (title, PWA manifest, favicon)
├── public/
│   ├── samples/               → 6 demo photos (banana, bottle, chair, cup, phone, book)
│   ├── manifest.webmanifest   → PWA manifest (install on phone/home screen)
│   └── favicon.svg            → TriNetra logo
├── src/
│   ├── App.tsx                → Main app: screen flow + AI pipeline + history
│   ├── types.ts               → All TypeScript types (the "blueprint")
│   ├── index.css              → Global design system (dark glassmorphism)
│   ├── core/                  → 🧠 Logic that doesn't touch the screen
│   │   ├── recognition.ts     → 🤖 AI engine (TensorFlow + COCO-SSD, lazy-loaded)
│   │   ├── deepAI.ts          → 🧠 CLIP zero-shot fine-grained recognition
│   │   ├── deepKnowledge.ts   → 📚 Deep-AI fine-grained object knowledge
│   │   ├── knowledgeBase.ts   → 📚 Object knowledge in 3 languages (20+ objects)
│   │   ├── modelBuilder.ts    → 🧊 Procedural 3D model construction
│   │   ├── i18n.ts            → 🌐 Language helpers (en/hi/mr)
│   │   ├── tts.ts             → 🔊 Text-to-speech (voice narration)
│   │   ├── history.ts         → 📚 Save/load past scans + scan counter
│   │   └── util.ts            → Tiny shared helpers
│   └── components/            → 🎨 Visual building blocks
│       ├── HomeScreen.tsx     → Landing + 14 sample photos + counter
│       ├── CameraScreen.tsx   → Camera + file upload
│       ├── AnalyzingScreen.tsx→ "AI is thinking" animation
│       ├── ResultScreen.tsx   → 3D model + explanation (the main wow screen)
│       ├── ModelViewer3D.tsx  → Three.js 3D viewer
│       ├── UsageGuide.tsx     → Step-by-step instructions
│       ├── Quiz.tsx           → 🎯 Learning quiz
│       ├── HistoryScreen.tsx  → 📚 Past scans
│       ├── ScienceScreen.tsx  → 🔬 "How it works" for teachers
│       ├── DeepAIPanel.tsx    → 🧠 "Run Deep AI" fine-grained panel
│       ├── VoiceNarration.tsx → 🔊 Speak/stop button
│       └── LanguageSelector.tsx → 🌐 Language switch
└── tests/
    └── test_e2e.py            → Automated browser test (Playwright, 15 checks)
```

### The flow (easy to explain)

```
Home ──► Camera ──► Analyzing ──► Result (3D + info)
  ▲                                      │
  └──────────── History ◄────────────────┘
```

```
Photo → AI detects (recognition.ts) → best match
      → knowledgeBase.ts (name/description/usage/safety/fact in 3 languages)
      → modelBuilder.ts (procedural 3D shape) → ResultScreen shows everything
```

---

## 🧠 Key technologies (for the teacher)

| Tech | What it does |
|------|--------------|
| **React + TypeScript** | Modern UI framework; types catch bugs at compile time |
| **TensorFlow.js + COCO-SSD** | Real ML model that detects **80 everyday objects** in the browser |
| **Three.js** | Renders interactive 3D models |
| **Web Speech API** | Reads explanations aloud (device's own voices) |
| **localStorage** | Saves history on-device (privacy-friendly) |
| **PWA (manifest)** | Installable on any phone/PC like a real app |
| **Playwright** | Automated browser tests — the app is verified end-to-end |

---

## 🔒 Privacy promise

- The AI model runs **100% on your device**.
- Photos are **never uploaded** to any server.
- History is stored **only on your device** (and never stores the photo itself).

---

## ✅ Quality assurance

- `npm run build` — TypeScript + production build pass with **zero errors**.
- `tests/test_e2e.py` — full browser test (Playwright, **15 checks**) covering:
  home → science → camera → upload → analyze → 3D → usage guide → Hindi →
  Marathi → voice → quiz → sample photo → history → scan counter.
  **All tests pass with zero console errors.**
- The AI module is lazy-loaded: the app shell is only ~232 KB (gzipped),
  so it starts instantly even on slow networks.

---

*Built with ❤️ by Suzume for Rushikesh.*
