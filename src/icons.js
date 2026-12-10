const sh = (c, t, tc = "#fff") => `<rect x="6" y="6" width="36" height="36" rx="8" fill="${c}"/><text x="24" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="${tc}" font-family="Inter,system-ui,sans-serif">${t}</text>`;

export const IC = {
  React: `<g fill="none" stroke="#61dafb" stroke-width="2.2"><ellipse cx="24" cy="24" rx="20" ry="7.5"/><ellipse cx="24" cy="24" rx="20" ry="7.5" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="7.5" transform="rotate(120 24 24)"/></g><circle cx="24" cy="24" r="3.6" fill="#61dafb"/>`,
  JavaScript: sh("#f7df1e", "JS", "#111"),
  TypeScript: sh("#3178c6", "TS", "#fff"),
  HTML5: `<path d="M8 5h32l-3 33-13 5-13-5z" fill="#e44d26"/><path d="M24 8v32l11-4 2.6-28z" fill="#f16529"/><text x="24" y="31" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" font-family="Inter">5</text>`,
  CSS3: `<path d="M8 5h32l-3 33-13 5-13-5z" fill="#264de4"/><path d="M24 8v32l11-4 2.6-28z" fill="#2965f1"/><text x="24" y="31" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" font-family="Inter">3</text>`,
  "Node.js": `<path d="M24 4l17 10v20L24 44 7 34V14z" fill="#3c873a"/><text x="24" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="Inter">JS</text>`,
  Python: `<path d="M24 5c-8 0-8 3-8 6v4h8v2H12c-4 0-7 3-7 8s3 8 7 8h3v-5c0-3 3-6 6-6h8c3 0 5-2 5-5v-8c0-4-4-6-11-6z" fill="#3776ab"/><path d="M24 43c8 0 8-3 8-6v-4h-8v-2h12c4 0 7-3 7-8s-3-8-7-8h-3v5c0 3-3 6-6 6h-8c-3 0-5 2-5 5v8c0 4 4 6 11 6z" fill="#ffd43b"/>`,
  PHP: `<ellipse cx="24" cy="24" rx="21" ry="13" fill="#777bb3"/><text x="24" y="29" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="Inter">php</text>`,
  MySQL: `<text x="24" y="23" text-anchor="middle" font-size="12" font-weight="800" fill="#00758f" font-family="Inter">My</text><text x="24" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="#f29111" font-family="Inter">SQL</text>`,
  Java: `<path d="M15 20h20v8c0 6-4 10-10 10s-10-4-10-10z" fill="#e76f00"/><path d="M35 22h3c3 0 3 7-3 7" fill="none" stroke="#e76f00" stroke-width="2.5"/><path d="M20 15c-3-3 3-5 0-9M28 15c-3-3 3-5 0-9" fill="none" stroke="#5382a1" stroke-width="2"/>`,
  "C#": `<path d="M24 4l17 10v20L24 44 7 34V14z" fill="#68217a"/><text x="24" y="30" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="Inter">C#</text>`,
  Dart: `<path d="M6 24L16 8l24 4-4 24-18 8z" fill="#0175c2"/><path d="M16 8l24 4-6 6z" fill="#40c4ff"/>`,
  SQL: `<g fill="none" stroke="#60a5fa" stroke-width="2.5"><ellipse cx="24" cy="12" rx="14" ry="6"/><path d="M10 12v24c0 3 6 6 14 6s14-3 14-6V12M10 24c0 3 6 6 14 6s14-3 14-6"/></g>`,
  Git: `<rect x="9" y="9" width="30" height="30" rx="4" transform="rotate(45 24 24)" fill="#f05032"/><g fill="#fff"><circle cx="20" cy="30" r="3"/><circle cx="20" cy="16" r="3"/><circle cx="31" cy="23" r="3"/></g><path d="M20 16v14M20 20c8 0 8 3 11 3" stroke="#fff" stroke-width="2" fill="none"/>`,
  GitHub: `<circle cx="24" cy="24" r="19" fill="#1e293b"/><path d="M15 14l4 4c3-1 7-1 10 0l4-4v8c2 2 2 5 0 8-2 3-6 4-9 4s-7-1-9-4c-2-3-2-6 0-8z" fill="#fff"/>`,
  Tailwind: `<path d="M24 12c-5 0-8 3-9 8 2-3 4-4 7-3 2 .5 3 2 4.5 3.5C29 22 31 24 35 24c5 0 8-3 9-8-2 3-4 4-7 3-2-.5-3-2-4.5-3.5C30 14 28 12 24 12zM13 24c-5 0-8 3-9 8 2-3 4-4 7-3 2 .5 3 2 4.5 3.5C18 34 20 36 24 36c5 0 8-3 9-8-2 3-4 4-7 3-2-.5-3-2-4.5-3.5C19 26 17 24 13 24z" fill="#38bdf8"/>`,
  "VS Code": `<path d="M34 5l9 4v30l-9 4L14 28 6 34l-2-2V16l2-2 8 6z" fill="#007acc"/><path d="M34 14L22 24l12 10z" fill="#1f9cf0"/>`,
  "Three.js": `<path d="M24 5l17 10v18L24 43 7 33V15z" fill="none" stroke="#22d3ee" stroke-width="2.5"/><path d="M24 5v19l17 9.5M24 24L7 33.5" fill="none" stroke="#22d3ee" stroke-width="2.5"/><circle cx="24" cy="24" r="3" fill="#22d3ee"/>`,
  Docker: `<path d="M5 26h38c-1 9-8 15-19 15S5 35 5 26z" fill="#2496ed"/><rect x="13" y="19" width="5" height="5" rx="1" fill="#2496ed"/><rect x="19" y="19" width="5" height="5" rx="1" fill="#2496ed"/><rect x="25" y="19" width="5" height="5" rx="1" fill="#2496ed"/><rect x="19" y="13" width="5" height="5" rx="1" fill="#2496ed"/>`,
  LinkedIn: `<rect x="6" y="6" width="36" height="36" rx="8" fill="#0a66c2"/><circle cx="15" cy="15" r="2.5" fill="#fff"/><rect x="13" y="20" width="4" height="15" fill="#fff"/><path d="M21 20h4v2.5c1-1.8 3-2.8 5-2.8 4 0 6 2.5 6 7v8.3h-4.2V27.5c0-2.2-.8-3.5-2.6-3.5-2 0-3.2 1.4-3.2 3.5V35H21V20z" fill="#fff"/>`,
  Telegram: `<circle cx="24" cy="24" r="19" fill="#229ed9"/><path d="M12 23.5l21-8-4 19-6-5-3 3-1-5 13-10-16 8z" fill="#fff"/>`,
  Twitter: `<rect x="6" y="6" width="36" height="36" rx="8" fill="#000"/><path d="M15 14l6.5 8.5L15 34h3l5-6.5L28 34h6l-7-9.5L33 14h-3l-4.5 6L21 14h-6z" fill="#fff"/>`,
  FastAPI: `<circle cx="24" cy="24" r="19" fill="#059669"/><path d="M26 10L14 26h8l-2 12 14-18h-9l3-10z" fill="#fff"/>`
};
