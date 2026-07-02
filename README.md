# Sofian Web Portfolio

A polished personal portfolio website built with React, Vite, Tailwind CSS, and AOS, designed to showcase technical projects in software engineering, robotics, and automation. The project combines a clean, dark-themed UI with responsive layouts, multilingual support, interactive portfolio content, and an embedded AI chess demo.

## Overview

This portfolio serves as a professional showcase for early-career opportunities, highlighting work in robotics, embedded systems, web development, and AI. It is structured around:

* A concise hero introduction with a strong technical summary
* A multilingual user experience in English, Indonesian, and Japanese
* Project showcases with descriptive cards, technology tags, and GitHub links
* A dedicated profile section for education, certifications, and language skills
* A responsive contact form integrated through FormSubmits
* An interactive chess demo built with chess.js and react-chessboard

## Project Description

The portfolio is built to present a coherent technical story for internships and professional introductions. Key sections include:

* **Hero section**: a strong personal introduction, action buttons, and social links.
* **About section**: a contextual summary of technical interests, practice areas, and the problem-solving approach.
* **Skills section**: a compact display of tools, programming languages, and robotics platforms.
* **Portfolio section**: a featured project highlight plus a grid of other projects, each with detailed descriptions and tool tags.
* **Profile section**: education timeline, languages with proficiency levels, and a focused certification call-to-action.
* **AI Chess section**: an interactive chessboard with move validation, engine-based opponent moves, hints, and sound feedback.

## Key Features

* Responsive dark theme layout
* Smooth scrolling with animated section transitions
* Language selector for EN / ID / JA
* Project cards linking directly to GitHub repositories
* Dedicated "More Projects" GitHub button
* Secure contact form via FormSubmits
* Interactive AI chess section with sound feedback and hints
* Mobile-friendly header with visible language selector
* Translated play section for English, Indonesian, and Japanese
* Improved chess game over overlay and responsive board display
* Professional social link integration

## Technology Stack

* React.js
* Vite
* Tailwind CSS
* AOS (Animate On Scroll)
* chess.js
* react-chessboard

## Project Structure

```bash
sofian-web-porto-main/
├── public/
│   └── assets/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── data.js
│   └── components/
│       ├── AIChess.jsx
│       ├── Footer.jsx
│       ├── Navbar.jsx
│       └── PreLoader.jsx
├── package.json
├── vite.config.js
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Lukikato101/sofian-web-porto-main.git
cd sofian-web-porto-main
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

## Localization

The website supports three languages using the language selector in the navigation bar.
The mobile header also exposes the language controls for easy switching on small screens.

* English
* Indonesian
* Japanese

Section titles, buttons, labels, and the interactive chess section update dynamically.

## Customization

### Core files to update

* `src/App.jsx` — page layout, hero text, section content, navigation labels, language strings
* `src/data.js` — project cards, tool list, image assets, and GitHub links
* `src/components/Footer.jsx` — social media links and footer branding
* `src/components/AIChess.jsx` — chess demo controls, sounds, and game behavior

### Project data

Project card entries in `src/data.js` include:

* `nama` — project title
* `desk` — short description
* `tools` — technology tags
* `link` — repository or demo URL

## Recommended Content Practices

Use concrete, outcome-focused language in your profile text. Prefer statements like:

* "Built an autonomous IoT watering system using Arduino and ESP8266 with live dashboard monitoring."
* "Designed and implemented a drone computer vision pipeline using OpenCV and MediaPipe for gesture-based control."

Avoid overly generic phrases and keep messaging direct, professional, and specific.

## Social Profiles

* GitHub: https://github.com/Lukikato101
* Instagram: https://www.instagram.com/sofianzz_z
* LinkedIn: https://www.linkedin.com/in/sofian-hidayat-a8052b282?utm_source=share_via&utm_content=profile&utm_medium=member_android
* YouTube: https://www.youtube.com/@Sofihiday

## Troubleshooting

If the application does not start correctly:

1. Confirm dependencies were installed with `npm install`
2. Run `npm run dev`
3. Check browser console errors and asset paths in `src/data.js`

## License

This repository is intended as a personal portfolio and technical showcase. Update the license as needed for your own use.
