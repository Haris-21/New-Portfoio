// One-time script: generates on-brand placeholder SVGs so the portfolio
// renders correctly before real photos/screenshots are dropped in.
// Run with: node scripts/gen-placeholders.mjs
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd(), "public/images");

const palette = {
  ink: "#0B0E14",
  ink2: "#151A24",
  paper: "#F7F6F2",
  blue: "#4F7CFF",
  blueDark: "#2451D6",
  amber: "#F2B84B",
};

function projectCover(title, seedHue) {
  const h1 = seedHue;
  const h2 = (seedHue + 40) % 360;
  return `<svg width="1200" height="750" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="hsl(${h1} 70% 14%)"/>
      <stop offset="100%" stop-color="hsl(${h2} 65% 22%)"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="hsla(0,0%,100%,0.06)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="750" fill="url(#g)"/>
  <rect width="1200" height="750" fill="url(#grid)"/>
  <circle cx="1030" cy="120" r="180" fill="hsl(${h1} 80% 55%)" opacity="0.12"/>
  <circle cx="150" cy="650" r="220" fill="hsl(${h2} 80% 55%)" opacity="0.1"/>
  <text x="60" y="660" font-family="monospace" font-size="20" fill="hsla(0,0%,100%,0.55)">// ${title.toLowerCase().replace(/\s+/g, "-")}</text>
  <text x="60" y="600" font-family="'Space Grotesk', 'Arial', sans-serif" font-size="52" font-weight="700" fill="#F7F6F2">${title}</text>
</svg>`;
}

function avatarPlaceholder(initials) {
  return `<svg width="480" height="480" viewBox="0 0 480 480" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.blueDark}"/>
      <stop offset="100%" stop-color="${palette.blue}"/>
    </linearGradient>
  </defs>
  <rect width="480" height="480" rx="24" fill="url(#g)"/>
  <text x="240" y="270" font-family="'Space Grotesk', Arial, sans-serif" font-size="140" font-weight="700" fill="#F7F6F2" text-anchor="middle">${initials}</text>
</svg>`;
}

function personAvatar(name, hue) {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  return `<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <rect width="200" height="200" rx="100" fill="hsl(${hue} 55% 30%)"/>
  <circle cx="100" cy="82" r="34" fill="hsla(0,0%,100%,0.85)"/>
  <path d="M40 175c8-42 42-62 60-62s52 20 60 62" fill="hsla(0,0%,100%,0.85)"/>
  <text x="100" y="196" font-family="monospace" font-size="1" opacity="0">${initials}</text>
</svg>`;
}

function logoBadge(label, hue) {
  return `<svg width="160" height="160" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
  <rect width="160" height="160" rx="20" fill="hsl(${hue} 40% 16%)" stroke="hsl(${hue} 60% 40%)" stroke-width="2"/>
  <text x="80" y="90" font-family="'Space Grotesk', Arial, sans-serif" font-size="30" font-weight="700" fill="hsl(${hue} 80% 70%)" text-anchor="middle">${label}</text>
</svg>`;
}

function blogCover(title, hue) {
  return `<svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="hsl(${hue} 60% 12%)"/>
      <stop offset="100%" stop-color="hsl(${(hue + 30) % 360} 55% 20%)"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#g)"/>
  <line x1="0" y1="560" x2="1200" y2="560" stroke="hsla(0,0%,100%,0.15)" stroke-width="1"/>
  <text x="60" y="340" font-family="'Space Grotesk', Arial, sans-serif" font-size="46" font-weight="700" fill="#F7F6F2" width="1080">${title}</text>
</svg>`;
}

const dir = (p) => {
  fs.mkdirSync(path.join(root, p), { recursive: true });
};

dir("projects");
dir("testimonials");
dir("certifications");
dir("blog");

fs.writeFileSync(path.join(root, "avatar.svg"), avatarPlaceholder("AV"));

const projectSeeds = [
  ["orbit", "Orbit", 217],
  ["ledgerly", "Ledgerly", 262],
  ["fieldnote", "Fieldnote", 150],
  ["signalboard", "Signalboard", 38],
  ["recipe-radar", "Recipe Radar", 8],
  ["docuparse", "DocuParse", 190],
];
for (const [file, title, hue] of projectSeeds) {
  fs.writeFileSync(path.join(root, "projects", `${file}.svg`), projectCover(title, hue));
}

const people = [
  ["sarah-chen", "Sarah Chen", 217],
  ["marcus-webb", "Marcus Webb", 20],
  ["priya-sharma", "Priya Sharma", 300],
  ["daniel-osei", "Daniel Osei", 150],
];
for (const [file, name, hue] of people) {
  fs.writeFileSync(path.join(root, "testimonials", `${file}.svg`), personAvatar(name, hue));
}

const certs = [
  ["aws", "AWS", 30],
  ["gcp", "GCP", 217],
  ["meta", "META", 262],
  ["mongodb", "MDB", 130],
];
for (const [file, label, hue] of certs) {
  fs.writeFileSync(path.join(root, "certifications", `${file}.svg`), logoBadge(label, hue));
}

const posts = [
  ["rag-pipelines", "RAG Pipelines That Don't Hallucinate", 217],
  ["app-router", "Lessons From the App Router", 38],
  ["api-design", "APIs Developers Don't Hate", 150],
  ["offline-sync", "Offline-First Sync", 300],
];
for (const [file, title, hue] of posts) {
  fs.writeFileSync(path.join(root, "blog", `${file}.svg`), blogCover(title, hue));
}

console.log("Placeholder assets generated.");
