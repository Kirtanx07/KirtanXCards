<div align="center">

# ♫ KirtanXCards

### Song Card Studio — Printable Lyric Cards for Music Lovers

[![Live Demo](https://img.shields.io/badge/Live%20Demo-kirtan--x--cards.vercel.app-1DB954?style=for-the-badge&logo=vercel&logoColor=white)](https://kirtan-x-cards.vercel.app)
[![Made with Claude](https://img.shields.io/badge/Made%20with-Claude%20AI-orange?style=for-the-badge&logo=anthropic&logoColor=white)](https://claude.ai)
[![Antigravity](https://img.shields.io/badge/System-Antigravity%20Design-purple?style=for-the-badge)](https://deepmind.google)
[![Personal Use](https://img.shields.io/badge/Use-Personal%20Only-red?style=for-the-badge)](./README.md)
[![No Backend](https://img.shields.io/badge/Backend-None%20%E2%80%94%20100%25%20Browser-blue?style=for-the-badge)](./README.md)

*Design beautiful printable song lyric cards — for wall art, gifts & room decor.*

![KirtanXCards Preview](https://kirtan-x-cards.vercel.app)

</div>

---

## 🚨 Personal Use Only

> **This project is built for personal, non-commercial use only.**  
> Do not resell, redistribute, or commercially monetize this tool or its output.  
> All song lyrics remain the intellectual property of their respective artists and publishers.  
> Cards generated are for **personal gifting and decoration only** — not for sale.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎨 **5 Card Styles** | Spotify Canvas, Lyric Poster, Album Cover, Minimal Quote, Polaroid |
| 🎨 **20 Color Palettes** | Curated from rich darks to soft pastels |
| ✍️ **7 Lyric Fonts** | Nunito, Instrument Serif, Caveat, Dancing Script, Kalam, Marker, Pacifico |
| 🔍 **Spotify Search** | Auto-fill song name, artist & album art via Spotify Web API |
| 📝 **Lyrics Helper** | Quick links to Genius, AZLyrics, Musixmatch, JioSaavn |
| 🔀 **Drag & Drop** | Reorder cards before printing |
| 🖨️ **A4 Print-Ready** | Portrait/Landscape, 1–16 cards/page, custom margins & gaps |
| 📤 **Export/Import** | Save collections as JSON, restore anytime |
| 🔒 **100% Private** | Zero tracking, zero analytics, zero server — runs entirely in your browser |

---

## 🛠️ Tech Stack

```
Frontend:    Vanilla HTML5 + CSS3 + JavaScript (ES6+)
Fonts:       Google Fonts CDN — Syne, Nunito, Caveat, Dancing Script, Kalam,
             Instrument Serif, Pacifico, Permanent Marker
API:         Spotify Web API (Client Credentials Flow)
             — called directly from the browser, no proxy needed
Storage:     Browser localStorage (Spotify credentials only)
Print:       Native browser window.print() with @media print CSS
Hosting:     Vercel (static deployment)
Build:       None — zero build step, zero dependencies
```

### 🤖 Built With AI
| Tool | Role |
|---|---|
| **Claude (Anthropic)** | Code generation, architecture, logic, all card rendering |
| **Antigravity System** | AI coding assistant by Google DeepMind — pair programming & design system |

> Every line of code in this project was written through an AI-assisted workflow using **Claude** as the model and **Antigravity** as the agentic coding system. The design system, card rendering engine, drag-and-drop, Spotify integration, and print pipeline were all built through this collaboration.

---

## 🎧 Spotify API Setup

KirtanXCards uses the **Spotify Web API (Client Credentials flow)** — no user login required. Each user sets up their own free Spotify developer credentials.

### Step-by-Step

1. Go to [developer.spotify.com/dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account (free or paid)
3. Click **"Create app"** and fill in:
   - **App name:** `KirtanXCards`
   - **Redirect URI:** `https://kirtan-x-cards.vercel.app`
   - **Check:** `Web API`
4. Go to **Settings** → copy your **Client ID** and **Client Secret**
5. In KirtanXCards → **Spotify API tab** → paste both → **Save & Connect**

> 🔐 Credentials are stored **only in your browser's localStorage**. They are sent directly to Spotify's servers and never touch any other server.

### What Spotify API Is Used For
- Search songs by name/artist
- Auto-fill song name, artist name, album art URL
- Uses **Client Credentials** (no user OAuth, no scopes, no personal data)

---

## 🚀 Deployment

This is a pure static site — no build step, no server.

```
Hosting:   Vercel
Repo:      github.com/Kirtanx07/KirtanXCards
Branch:    master
Output:    . (root directory)
```

**Vercel Config** (`vercel.json`):
- Security headers: `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`
- Cache: HTML = `no-cache` (always fresh), static assets = long cache
- Rewrites: all routes → `index.html`

---

## 📁 Project Structure

```
KirtanXCards/
├── index.html      ← Entire app (HTML + CSS + JS ~1,700 lines)
├── vercel.json     ← Vercel deployment config + security headers
├── .gitignore      ← Git ignore rules
└── README.md       ← You are here
```

---

## 🖨️ How to Use

1. **Add Songs** — Manual entry, Spotify search, or paste `Song | Artist | Lyric line1 / line2`
2. **Get Lyrics** — Use Lyrics Helper → open Genius/AZLyrics → paste & trim to 3–6 lines
3. **Upload Art** — Click 📁 next to Album Art field — most reliable method
4. **Pick Style** — Choose from 5 card types + 20 palettes + 7 fonts
5. **Arrange** — Drag cards in the Arrange panel to set print order
6. **Print** → Enable **Background Graphics** in print dialog → A4 → Save as PDF
7. **Export** — Save your song collection as a `.json` file to restore later

### 💰 Print Cost (India)
- A4 photo sheet: ₹10–30/page at local print shop
- 6 cards/page = **₹2–5 per card**
- Laminate for ₹5 extra → total under ₹10/card

---

## ⚖️ Legal

- **Lyrics** are copyrighted by their respective artists/publishers. You are responsible for any lyrics you use.
- **Spotify** name, logo, and data belong to Spotify AB. This tool complies with [Spotify Developer Terms](https://developer.spotify.com/terms).
- **Personal use only** — do not sell cards made with this tool commercially.
- This tool does not store, host, or reproduce any third-party content.

---

## 📧 Contact

**Kirtan Kumar Kori**  
Email: [kirtankumarkori@gmail.com](mailto:kirtankumarkori@gmail.com)  
GitHub: [@Kirtanx07](https://github.com/Kirtanx07)

---

<div align="center">

Made with ❤️ + 🎵 by **Kirtan Kumar Kori**  
Built using **Claude AI** × **Antigravity** (Google DeepMind)  

*"Turn your favourite lyrics into beautiful art."*

</div>
