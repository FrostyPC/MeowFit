// Meow Fit — custom art system.
//
// Everything is generated as SVG markup strings so companions are infinitely
// scalable, themeable, and serializable. The same renderer draws the built-in
// cats, user-designed cats (Companion Studio), and uploaded photos.

/* ------------------------------------------------------------- color util -- */

function clamp(n) { return Math.max(0, Math.min(255, n)); }

export function shade(hex, amt) {
  // amt in [-1, 1]; negative darkens, positive lightens.
  const h = String(hex || "#888888").replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const f = (c) => clamp(Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt));
  return "#" + [f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, "0")).join("");
}

/* --------------------------------------------------------- the cat itself -- */

function ears(a) {
  return `
    <polygon points="20,40 32,6 50,32" fill="${a.fur}"/>
    <polygon points="80,40 68,6 50,32" fill="${a.fur}"/>
    <polygon points="29,34 34,17 44,32" fill="${a.ear}"/>
    <polygon points="71,34 66,17 56,32" fill="${a.ear}"/>`;
}

function patternLayer(a) {
  if (a.pattern === "tabby") {
    return `<g opacity="0.75" fill="${a.stripe || shade(a.fur, -0.25)}">
      <rect x="47" y="30" width="6" height="16" rx="3"/>
      <rect x="38" y="33" width="5" height="12" rx="2.5"/>
      <rect x="57" y="33" width="5" height="12" rx="2.5"/>
    </g>`;
  }
  if (a.pattern === "tiger") {
    const s = a.stripe || "#241F1B";
    return `<g fill="${s}">
      <rect x="14" y="40" width="14" height="4" rx="2" transform="rotate(20 21 42)"/>
      <rect x="16" y="50" width="12" height="4" rx="2" transform="rotate(20 22 52)"/>
      <rect x="72" y="40" width="14" height="4" rx="2" transform="rotate(-20 79 42)"/>
      <rect x="74" y="50" width="12" height="4" rx="2" transform="rotate(-20 80 52)"/>
      <rect x="47" y="30" width="6" height="14" rx="3"/>
    </g>
    <ellipse cx="50" cy="70" rx="16" ry="11" fill="${shade(a.fur, 0.45)}"/>`;
  }
  if (a.pattern === "spots") {
    const sp = a.spot || shade(a.fur, -0.12);
    return `<g fill="${sp}" opacity="0.8">
      <circle cx="34" cy="46" r="4"/><circle cx="66" cy="46" r="4"/>
      <circle cx="40" cy="38" r="3"/><circle cx="60" cy="38" r="3"/>
    </g>`;
  }
  return "";
}

function accessory(a, accent) {
  switch (a.accessory) {
    case "headband":
      return `<g><rect x="17" y="30" width="66" height="9" rx="4" fill="${accent}"/>
        <circle cx="22" cy="34" r="5" fill="${shade(accent, -0.15)}"/></g>`;
    case "crown":
      return `<polygon points="32,20 40,8 50,17 60,8 68,20 68,26 32,26"
        fill="#F8C84E" stroke="#D69E38" stroke-width="1.5"/>
        <circle cx="40" cy="8" r="2.4" fill="#FFF1B8"/><circle cx="50" cy="6" r="2.4" fill="#FFF1B8"/>
        <circle cx="60" cy="8" r="2.4" fill="#FFF1B8"/>`;
    case "scarf":
      return `<path d="M22 80 Q50 92 78 80 L78 86 Q50 98 22 86 Z" fill="#EF5B72"/>
        <rect x="62" y="82" width="9" height="16" rx="3" fill="#D9425A"/>`;
    case "glasses":
      return `<g fill="none" stroke="#222633" stroke-width="2.4">
        <circle cx="38" cy="56" r="9"/><circle cx="62" cy="56" r="9"/>
        <line x1="47" y1="56" x2="53" y2="56"/></g>`;
    case "bow":
      return `<g transform="translate(70 22)"><polygon points="0,0 10,-6 10,6" fill="${accent}"/>
        <polygon points="0,0 -10,-6 -10,6" fill="${accent}"/>
        <circle cx="0" cy="0" r="3.2" fill="${shade(accent, -0.2)}"/></g>`;
    default:
      return "";
  }
}

function sparkles() {
  const star = (x, y, s, c) =>
    `<path d="M${x} ${y - s} L${x + s * 0.28} ${y - s * 0.28} L${x + s} ${y}
      L${x + s * 0.28} ${y + s * 0.28} L${x} ${y + s} L${x - s * 0.28} ${y + s * 0.28}
      L${x - s} ${y} L${x - s * 0.28} ${y - s * 0.28} Z" fill="${c}"/>`;
  return `<g class="cat-sparkle">${star(82, 18, 7, "#FFF1B8")}${star(16, 30, 4.5, "#FFFFFF")}${star(20, 70, 3.5, "#E9C0FF")}</g>`;
}

/**
 * Build an SVG cat from an art descriptor.
 * a = { fur, furShade?, ear, eye, nose, pattern, stripe?, spot?, mane?, maneShade?, glow?, sparkle?, accessory }
 */
export function catSVG(a = {}, { size = 88, idle = false, accent = "#FF7A90", title = "" } = {}) {
  const fur = a.fur || "#B4BCC9";
  const furShade = a.furShade || shade(fur, -0.18);
  const art = { ...a, fur, furShade, ear: a.ear || shade(fur, 0.25), eye: a.eye || "#23262E", nose: a.nose || "#EF8FA6" };
  const cls = idle ? "cat-svg cat-idle" : "cat-svg";

  const glow = art.glow
    ? `<circle cx="50" cy="56" r="46" fill="${art.glow}" opacity="0.18"/>` : "";
  const mane = art.pattern === "mane"
    ? `<circle cx="50" cy="58" r="42" fill="${art.maneShade || shade(art.mane || fur, -0.2)}"/>
       <circle cx="50" cy="58" r="35" fill="${art.mane || shade(fur, -0.1)}"/>` : "";

  return `
<svg class="${cls}" viewBox="0 0 100 100" width="${size}" height="${size}"
     role="img" aria-label="${title || "Cat companion"}" xmlns="http://www.w3.org/2000/svg">
  ${glow}${mane}
  ${ears(art)}
  <rect x="16" y="30" width="68" height="58" rx="27" fill="${fur}"/>
  <path d="M16 64 a27 27 0 0 0 68 0 v0 a34 34 0 0 1-68 0 Z" fill="${furShade}" opacity="0.35"/>
  ${patternLayer(art)}
  <g class="cat-eyes">
    <ellipse cx="38" cy="57" rx="6" ry="7.6" fill="${art.eye}"/>
    <ellipse cx="62" cy="57" rx="6" ry="7.6" fill="${art.eye}"/>
    <circle cx="40" cy="54" r="2" fill="#FFFFFF" opacity="0.92"/>
    <circle cx="64" cy="54" r="2" fill="#FFFFFF" opacity="0.92"/>
  </g>
  <g stroke="${furShade}" stroke-width="1.4" stroke-linecap="round" opacity="0.8">
    <line x1="6" y1="62" x2="24" y2="60"/><line x1="6" y1="68" x2="24" y2="67"/>
    <line x1="94" y1="62" x2="76" y2="60"/><line x1="94" y1="68" x2="76" y2="67"/>
  </g>
  <polygon points="46,64 54,64 50,70" fill="${art.nose}"/>
  <path d="M50 70 Q45 75 41 72 M50 70 Q55 75 59 72" fill="none" stroke="${furShade}" stroke-width="1.6" stroke-linecap="round"/>
  ${accessory(art, accent)}
  ${art.sparkle ? sparkles() : ""}
</svg>`;
}

/* ----------------------------------------------- companion markup wrapper -- */
// Renders either an uploaded photo or a generated SVG cat. `cat` may carry
// `art.image` (a data URL) for uploaded custom art.

export function companionMarkup(cat, { size = 88, idle = false, accent = "#FF7A90" } = {}) {
  const art = (cat && cat.art) || {};
  if (art.image) {
    return `<span class="cat-photo" style="width:${size}px;height:${size}px">
      <img src="${art.image}" alt="${(cat && cat.name) || "Custom cat"}" />
    </span>`;
  }
  return catSVG(art, { size, idle, accent, title: (cat && cat.name) || "Cat" });
}

/* --------------------------------------------------------------- branding -- */

export function logoSVG(theme, size = 40) {
  const T = theme;
  return `
<svg viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="4" y="4" width="92" height="92" rx="26" fill="${T.accent}"/>
  <circle cx="74" cy="74" r="36" fill="${T.accent2}" opacity="0.32"/>
  <polygon points="24,46 33,16 50,42" fill="${T.buttonText}"/>
  <polygon points="76,46 67,16 50,42" fill="${T.buttonText}"/>
  <rect x="26" y="40" width="48" height="40" rx="19" fill="${T.buttonText}"/>
  <circle cx="42" cy="58" r="4.6" fill="${T.accent}"/>
  <circle cx="58" cy="58" r="4.6" fill="${T.accent}"/>
  <polygon points="46,64 54,64 50,70" fill="${T.accent}"/>
</svg>`;
}

export function pawSVG(color = "#FFFFFF", size = 26, opacity = 1) {
  return `
<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="opacity:${opacity}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="50" cy="68" rx="24" ry="20" fill="${color}"/>
  <circle cx="26" cy="42" r="9" fill="${color}"/>
  <circle cx="42" cy="30" r="9" fill="${color}"/>
  <circle cx="58" cy="30" r="9" fill="${color}"/>
  <circle cx="74" cy="42" r="9" fill="${color}"/>
</svg>`;
}

export function medalSVG(glyph, earned, theme, size = 54) {
  const T = theme;
  const ring = earned ? T.gold : T.border;
  const face = earned ? T.gold : T.panel2;
  const faceB = earned ? T.accent : T.panel2;
  const gl = earned ? (T.id === "daybreak" ? "#10131A" : "#10131A") : T.muted;
  return `
<svg viewBox="0 0 64 76" width="${size}" height="${Math.round(size * 76 / 64)}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="20" y="42" width="11" height="24" rx="2" fill="${earned ? T.accent : T.border}" transform="rotate(8 25 54)"/>
  <rect x="33" y="42" width="11" height="24" rx="2" fill="${earned ? T.accent2 : T.border}" transform="rotate(-8 39 54)"/>
  <circle cx="32" cy="30" r="28" fill="${ring}"/>
  <circle cx="32" cy="30" r="22" fill="${face}"/>
  ${earned ? `<path d="M10 30 a22 22 0 0 0 44 0 Z" fill="${faceB}" opacity="0.55"/>` : ""}
  <text x="32" y="38" text-anchor="middle" font-size="22" font-weight="900" fill="${gl}" font-family="system-ui,sans-serif">${glyph}</text>
</svg>`;
}

/* ----------------------------------------------------------- nav/ui icons -- */

export const ICONS = {
  home: '<path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  train: '<path d="M2 9h2v6H2zM20 9h2v6h-2zM5 7h2v10H5zM17 7h2v10h-2zM7 11h10v2H7z"/>',
  cats: '<path d="M4 21c0-5 3.5-8 8-8s8 3 8 8zM7 3l3 4H6zM17 3l-1 4h-4z" /><circle cx="9.5" cy="9.5" r="1.2"/><circle cx="14.5" cy="9.5" r="1.2"/>',
  quests: '<path d="M12 2 15 8l6 .9-4.5 4.3 1 6L12 16.8 6.5 19.2l1-6L3 8.9 9 8z"/>',
  awards: '<path d="M8 2h8v6a4 4 0 0 1-8 0zM6 4H4v2a3 3 0 0 0 3 3zM18 4h2v2a3 3 0 0 1-3 3zM9 14h6l-1 8H10z"/>',
  settings: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm9 4-2 1 1 3-2 2-3-1-1 2h-4l-1-2-3 1-2-2 1-3-2-1V10l2-1-1-3 2-2 3 1 1-2h4l1 2 3-1 2 2-1 3 2 1z"/>',
};

export function icon(name, size = 22) {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}
