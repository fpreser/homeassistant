/* ---------- Jarvis : onglet Réseau — dessin des bornes Orbi 960 (anthracite) et icônes ---------- */
Object.assign(glyphs, {
  wifi: 'M3.5 9.5a12 12 0 0 1 17 0M6.5 12.8a8 8 0 0 1 11 0M9.5 16a4 4 0 0 1 5 0M12 19h.01',
  wired: 'M5 4h14v9H5zM9 13v3h6v-3M12 16v4M8.500 7v2m3.500-2v2m3.500-2v2',
  phone: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm3 15h2',
  tv: 'M3 5h18v11H3zM8 20h8M12 16v4',
  speaker: 'M7 3h10v18H7zM12 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 7h.01',
  computer: 'M5 5h14v10H5zM2.500 19h19l-2-4h-15z',
  server: 'M5 4h14v7H5zM5 13h14v7H5zM8 7.500h.01M8 16.500h.01',
  appliance: 'M5 3h14v18H5zM5 8h14M12 18a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 5.500h.01',
  printer: 'M7 8V3h10v5M5 8h14a2 2 0 0 1 2 2v6h-4v-3H7v3H3v-6a2 2 0 0 1 2-2zM7 13h10v8H7z',
  chip: 'M7 7h10v10H7zM10 3v4m4-4v4m-4 10v4m4-4v4M3 10h4m-4 4h4m10-4h4m-4 4h4',
});
// Satellite / routeur Orbi 960 Black Edition, vu de face (d'après la photo constructeur RBSE960B)
function orbiArt(online, router = false) {
  const id = router ? 'r' : 's';
  return `<svg class="orbi${online ? '' : ' off'}" viewBox="0 0 220 326" aria-hidden="true">
    <defs>
      <linearGradient id="ob-${id}" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#2b2c2f"/><stop offset=".16" stop-color="#4b4c50"/><stop offset=".55" stop-color="#46474b"/><stop offset=".86" stop-color="#37383b"/><stop offset="1" stop-color="#242528"/>
      </linearGradient>
      <linearGradient id="ov-${id}" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/>
      </linearGradient>
    </defs>
    <ellipse class="orbi-shadow" cx="110" cy="316" rx="102" ry="8"/>
    <path fill="#2a2b2e" d="M16 268h188l-2 38q-1 9-12 10q-80 8-160 0q-11-1-12-10z"/>
    <path fill="#55575b" d="M16 296q94 14 188 0l-.6 9q-93 13-186.800 0z"/>
    <path fill="url(#ob-${id})" d="M20 24Q21 9 36 8Q110 1 184 8Q199 9 200 24L213 256Q213 268 200 270Q110 285 20 270Q7 268 7 256Z"/>
    <path fill="url(#ov-${id})" d="M20 24Q21 9 36 8Q110 1 184 8Q199 9 200 24L213 256Q213 268 200 270Q110 285 20 270Q7 268 7 256Z"/>
    <path fill="none" stroke="#fff" stroke-opacity=".16" d="M22 22Q24 11 37 10Q110 3.500 183 10Q196 11 198 22"/>
    <text class="orbi-logo" x="110" y="245" text-anchor="middle">orbi</text>
    <path class="orbi-led" d="M74 278.500q36 3.500 72 0"/>
  </svg>`;
}
