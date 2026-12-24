/* ---------- Jarvis : PC (rooms[].devices type: pc) — écran + tour, allumés d'après la puissance de la prise ---------- */
const pcArt = `<svg class="pc-art" viewBox="0 0 200 190" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="14" y="14" width="118" height="84" rx="8"/><rect class="pc-screen" x="21" y="21" width="104" height="70" rx="3"/>
  <path class="pc-bars" d="M32 36h46M32 48h70M32 60h34M32 72h58"/>
  <path d="M73 98v20M50 118h46" opacity=".8"/>
  <rect x="22" y="142" width="104" height="20" rx="5"/><path d="M32 152h6M44 152h6M56 152h6M68 152h6M80 152h6M92 152h6M104 152h12" opacity=".6"/>
  <rect x="146" y="30" width="40" height="132" rx="8"/><circle class="pc-led" cx="166" cy="44" r="3"/><path d="M154 56h24" opacity=".5"/>
  <circle cx="166" cy="96" r="15" opacity=".8"/>
  <g class="pc-fan"><path d="M166 96v-11M166 96l9.5 5.5M166 96l-9.5 5.5" stroke-width="2"/></g>
  <path d="M154 140h24M154 148h24" opacity=".5"/>
</svg>`;
