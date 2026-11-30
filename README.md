# Vivek Lagshetti — Portfolio

A responsive React portfolio for showcasing professional experience, selected projects, technical skills and education.

## Stack
- React + Vite
- Tailwind CSS v4 (Vite plugin)
- Lucide React icons
- Custom responsive CSS

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
src/
  components/
    Contact.jsx
    Education.jsx
    Experience.jsx
    Footer.jsx
    Hero.jsx
    Navbar.jsx
    Projects.jsx
    SectionHeading.jsx
    Skills.jsx
  data/
    portfolio.js
  App.jsx
  index.css
  main.jsx
```

## Update your details
Edit `src/data/portfolio.js` to update profile details, experience, projects, skills or education. Project cards currently include only Prepwise and API Pulse.

## Notes
- The contact action uses the visitor's email client (`mailto:`); it does not claim to submit messages to a backend.
- No fabricated performance metrics, client counts, ratings or GitHub repository links are included.
- Verify the dates, role descriptions and skill list before publishing if any of them have changed.
