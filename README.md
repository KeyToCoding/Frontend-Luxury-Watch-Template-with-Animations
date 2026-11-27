# TITAN - Luxury Watch Brand Experience

A modern, animated, and premium one-page website built for a watch-brand concept called "TITAN". This project was developed as a submission for the Converge Digitals Frontend Developer Challenge.

## ⌚ Brand Category
**Luxury watch / luxury product brand**
The goal was to create an ultra-premium, cinematic digital experience that reflects the prestige, precision, and craftsmanship of high-end horology.

## 🎨 Design Direction
- **Aesthetic:** Dark mode, cinematic lighting, sleek typography, and high contrast (deep blacks, rich champagnes, and gold accents).
- **Typography:** Elegant serif fonts for headings (to convey heritage and luxury) paired with clean geometric sans-serif fonts for UI elements and technical details.
- **Micro-interactions:** Magnetic hover effects, dynamic cursors, and subtle glows that make the interface feel tactile and alive without feeling overwhelming.

## 🚀 Animation & 3D Stack
- **Framework:** Next.js (React) + Tailwind CSS
- **Animation Libraries:**
  - **Framer Motion:** Used for smooth page load reveals, staggered text animations, and complex layout transitions.
  - **GSAP (GreenSock):** Used for advanced scroll-linked animations, specifically the pinning and scrubbed timeline in the "Craftsmanship" section.
- **3D Elements:**
  - **React Three Fiber (Three.js):** Instead of loading a heavy `.gltf` model, the entire 3D watch is procedurally generated using raw Three.js primitives (Cylinders, Toruses, Boxes).
  - **Cinematic Lighting:** The 3D scene uses 3-point directional lighting to mimic a professional product photography studio.
  - **Interactive 3D:** The watch responds to mouse parallax on the hero screen, rotates dynamically to highlight features during scroll, and allows interactive strap color customization in the configurator.

## 🧠 Important Technical Decisions
1. **Procedural 3D over GLTF:** The watch is built from Three.js primitives, avoiding a separate GLTF model download. Rendering performance still depends on the device and browser.
2. **Scroll-Driven Camera Orchestration:** In the Craftsmanship section, instead of swapping images, GSAP ScrollTrigger drives the camera coordinates and rotation of the 3D canvas, creating a seamless, cinematic deep-dive into the watch's anatomy.
3. **Optimized Rendering:** `dynamic` imports with `ssr: false` are utilized for all `Canvas` components to prevent Next.js hydration mismatches and delay WebGL initialization until the client is ready.
4. **Mobile First 3D:** The camera FOV and layouts are dynamically balanced using Tailwind grid systems to ensure the 3D canvas doesn't cause horizontal overflow on mobile devices.

## 📱 Responsiveness
The layout includes responsive styling for desktop and smaller screens. WebGL performance and interaction behaviour should be checked on target devices.

## Run locally

```bash
git clone https://github.com/KeyToCoding/Frontend-Luxury-Watch-Template-with-Animations.git
cd Frontend-Luxury-Watch-Template-with-Animations
npm install
npm run dev
```

Open **http://localhost:3000**. Run `npm run build` and `npm start` for a production build. This is a frontend challenge submission, not a storefront or an affiliation with a watch manufacturer.

## Author

[Kartikey Vishwakarma](https://github.com/KeyToCoding) · [LinkedIn](https://www.linkedin.com/in/kartikey28/)
