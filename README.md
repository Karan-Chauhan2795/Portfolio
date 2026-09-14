# Karan Chauhan - Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-38bdf8?style=for-the-badge&logo=github)](https://karan-chauhan2795.github.io/Portfolio/)
[![Tech Stack](https://img.shields.io/badge/Tech_Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla_JS-8b5cf6?style=for-the-badge)](https://developer.mozilla.org/)
[![Status](https://img.shields.io/badge/Status-Production_Ready-10b981?style=for-the-badge)]()

A modern, recruiter-friendly personal portfolio website crafted from scratch with a futuristic dark theme, deep navy/blue tones, cyan and purple gradient accents, tasteful glassmorphism, and smooth micro-interactions.

Built entirely using **HTML5**, **CSS3**, and **Vanilla JavaScript** with **zero external libraries or frameworks**, ensuring maximum performance, fast load times, and native GitHub Pages compatibility.

---

## 🌟 Highlights & Features

- **Futuristic Dark Aesthetic**: Deep navy base (`#050914`), cyan (`#06b6d4`), and purple (`#8b5cf6`) accents with glowing ambient meshes and glassmorphism.
- **Pure Vanilla Stack**: Zero bloated dependencies. No React, Vue, Angular, Bootstrap, Tailwind, or jQuery.
- **Interactive Project Showcase**:
  - **Aura Attire**: Flutter & Dart wardrobe companion with Firebase Auth, Cloud Firestore, Firebase Storage, Supabase, and AI styling concepts.
  - **AutoVerse**: Automobile spare-parts e-commerce platform with React/Vite storefront, PHP API, MySQL database, admin dashboard, and Chart.js analytics.
  - **Pet-Insta**: CEC web application project highlighting responsive UI and community data flows.
  - **FlashCrayogenics**: Verified web project engineered for responsiveness and clean modular code.
- **Scroll Reveal & Micro-Interactions**: Smooth entrance animations powered by native `IntersectionObserver` with full support for `prefers-reduced-motion`.
- **Responsive Architecture**: Pixel-perfect layout tailored for mobile devices, tablets, laptops, and ultra-wide desktops.
- **Recruiter-Focused Sections**:
  - Hero with developer tagline, code visual card, and direct CTAs.
  - Categorized Technical Arsenal (Frontend, Backend, Database, Mobile, Tools).
  - "What I Do" service breakdown (6 core competencies).
  - Development journey timeline.
  - Education credentials (GLS University - Integrated MCA).
  - Interactive contact section with 1-click email copy and validated contact form UI.
- **SEO & Social Sharing**: Complete Open Graph meta tags, Twitter card tags, search engine keywords, and custom SVG favicon.

---

## 📁 Project Architecture

```
Portfolio/
├── index.html                       # Semantic HTML5 single-page document
├── css/
│   └── style.css                    # Design tokens, dark futuristic theme, animations & responsive queries
├── js/
│   └── script.js                    # Navigation state, mobile drawer, scroll reveals, clipboard copy
├── assets/
│   ├── images/
│   │   ├── favicon.svg              # Custom KC monogram vector favicon
│   │   ├── project-aura-attire.svg  # Custom mobile UI vector illustration
│   │   ├── project-autoverse.svg    # Custom SaaS e-commerce & admin dashboard illustration
│   │   ├── project-pet-insta.svg    # Custom CEC web app illustration
│   │   └── project-flash-crayogenics.svg # Custom industrial web platform illustration
│   └── icons/
│       ├── github.svg
│       ├── linkedin.svg
│       ├── mail.svg
│       ├── external-link.svg
│       ├── arrow-right.svg
│       └── graduation.svg
├── README.md                        # Documentation & setup instructions
└── .gitignore                       # Git ignore configuration
```

---

## 🚀 Running Locally

Because this site is built purely with standard web technologies, it runs directly in any modern browser without any build steps or npm installations.

### Option 1: Direct File
Simply open `index.html` in your browser of choice (Chrome, Edge, Firefox, Safari).

### Option 2: Local HTTP Server (Recommended)
Using Python (pre-installed on most systems):
```bash
# Python 3
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

Or with Node.js:
```bash
npx serve .
```

---

## 🌐 Deploying to GitHub Pages

1. Ensure all files are committed and pushed to your repository:
   ```bash
   git add .
   git commit -m "feat: create premium developer portfolio"
   git push -u origin main
   ```
2. Navigate to your repository on GitHub:
   `https://github.com/Karan-Chauhan2795/Portfolio`
3. Go to **Settings** > **Pages** (in the left sidebar under *Code and automation*).
4. Under **Build and deployment**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `main` (or `master`) and folder `/ (root)`.
5. Click **Save**.
6. GitHub Pages will build and publish your site at:
   **`https://karan-chauhan2795.github.io/Portfolio/`**

---

## ⚙️ Customization Guide

- **Contact Information**:
  - Update `chauhankaran2795@gmail.com` in `index.html` and `js/script.js`.
  - Update your LinkedIn URL in `index.html`.
- **Connecting a Live Form Service**:
  - Replace the form action in `index.html` with your preferred service endpoint such as [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com):
    ```html
    <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    ```

---

## 👤 Author

**Karan Chauhan**
- GitHub: [@Karan-Chauhan2795](https://github.com/Karan-Chauhan2795)
- LinkedIn: [Karan Chauhan](https://www.linkedin.com/in/karan-chauhan)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
