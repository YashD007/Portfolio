<div align="center">

<img src="public/avatar.jpg" width="120" alt="Yash Dhanawde" />

# Yash Dhanawde

**Unity game developer · VR · WebGL · Web3**
Mumbai, India

[LinkedIn](https://linkedin.com/in/yash-dhanawde-8b1909215) · [GitHub](https://github.com/YashD007) · [ArtStation](https://artstation.com/yashdhanawde) · [Resume (PDF)](public/Yash_Dhanawde.pdf) · [yashdhanawde2000@gmail.com](mailto:yashdhanawde2000@gmail.com)

</div>

---

This repo is my portfolio website: a scroll-driven, game-flavoured site where you can **play my WebGL games right inside an on-page gaming monitor**.

## 🎮 Games

You can play these in the browser. On the site they run inside the monitor; the links below open them directly.

| | Game | What it is | Play |
|---|---|---|---|
| <img src="public/games/drc.png" width="96" /> | **Deod Racing Cartel** | Gritty night-time off-road racing through mud, junkyards and shipping yards in beat-up muscle cars. | [▶ Play](https://induszone.s3.ap-south-1.amazonaws.com/DRC%3A+Deod+Racing+Cartel/WebGL/index.html) |
| <img src="public/games/dh2.jpg" width="96" /> | **Deod Hunt 2** | The follow-up to Deod Hunt. | [▶ Play](https://induszone.s3.ap-south-1.amazonaws.com/Deod+Hunt+2+/WebGL/index.html) |
| <img src="public/games/dh1.png" width="96" /> | **Deod Hunt** | The first game in the series. | [▶ Play](https://induszone.s3.ap-south-1.amazonaws.com/Deod+Hunt+/WebGL/index.html) |
| <img src="public/games/nexus.png" width="96" /> | **Decentrawood Nexus** | A single-player, round-based shooter in a neon-soaked city, where every round hits harder than the last. | [▶ Play](https://induszone.s3.ap-south-1.amazonaws.com/D_Nexus/WebGL/index.html) |

### Side projects

| | Project | Type | Built with |
|---|---|---|---|
| <img src="public/games/mystical-maze.png" width="96" /> | **Mystical Maze** | Puzzle level navigation with VFX | Unity, Shader Graph, Cinemachine |
| <img src="public/games/lord-of-space.png" width="96" /> | **Lord of the Space** | Space battle arena with projectile physics and waves | Unity, C#, Particle System |
| <img src="public/games/match-mania.png" width="96" /> | **Match Mania** | Casual match-3 mobile game | Unity, UI Toolkit |
| | **Mumbai Gullies** | 3D open-world urban prototype inspired by Indian locales | Unity, Blender |

## 💼 Experience

**Biz Technologies**, Unity Game Developer · *June 2025 – Present*
VR/Web3 games with cross-platform builds; WebXR environments; AWS deployment (S3, CloudFront, EC2); GitHub repos, build pipelines and WebGL/APK releases.

**GameEon Studios**, Jr Game Developer · *Sep 2024 – May 2025*
2D and 3D game mechanics in Unity and C#; level and environment design, particle systems and animation.

**I Realities**, Unreal Environment Artist · *Oct 2023 – Apr 2024*
Cinematic 3D environments for video production in Unreal Engine 5, Blender and Maya.

## 🛠️ Skills

- **Game development:** Unity 2D/3D, C#, level design, game mechanics
- **VR/AR and Web3:** Meta Quest, WebXR, Web3 and blockchain integration
- **Cloud and DevOps:** AWS S3, EC2, CloudFront, Git, GitHub
- **3D and design:** Blender, Maya, Photoshop, After Effects, Shader Graph
- **Optimization:** WebGL optimization, performance tuning, cross-platform builds

## 🎓 Education

- Unity Certified Programmer, Professional level (in progress, 2025)
- Game Dev Accelerator, Nikhil Malankar (2024)
- Diploma in Advanced Game Development and VFX, MAAC (2018–2022)

---

## About this site

Built with **React + TypeScript + Vite**, **Tailwind CSS**, **Framer Motion** and **Lenis**.

- Pixel-style loader, then a scroll-driven hero where the avatar flies into the About section
- Experience section that scrolls sideways
- Games timeline with hover-tilt cards
- A gaming monitor that rotates into view and works as a game launcher, running the WebGL builds in an iframe
- Contact form powered by EmailJS

### Run locally

```bash
npm install
npm run dev
```

The contact form needs these EmailJS keys in a `.env` file:

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

### Where things live

- `src/data/portfolio.ts`: games, experience, skills and links (edit content here)
- `src/components/`: page sections (`Hero`, `About`, `Experience`, `Games`, `Monitor`, `Contact`)
- `src/neon.css`: theme colours and the accent (`--accent`)
- `public/games/`: game art
