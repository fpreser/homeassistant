/* ---------- Jarvis : électroménager (rooms[].devices type: appliance) ---------- */
const apKinds = {
  hob: 'Plaques', dishwasher: 'Lave-vaisselle', steam_oven: 'Four vapeur', microwave: 'Micro-ondes',
  toaster: 'Grille-pain', kettle: 'Bouilloire', towel: 'Sèche-serviettes', heater: 'Radiateur d\'appoint', coffee: 'Machine à café', washer: 'Lave-linge', dryer: 'Sèche-linge', iron: 'Fer à repasser',
};
// états natifs Miele (cuisine) et Bosch (lave-linge, suffixe de BSH.Common.EnumType.OperationState.*), en minuscules
const apStatus = {
  off: 'Éteint', inactive: 'Éteint', unavailable: 'Indisponible', unknown: '—',
  on: 'Allumé', heat_cool: 'Chauffe', heat: 'Chauffe', standby: 'Veille', idle: 'Prêt', ready: 'Prêt',
  in_use: 'En cours', run: 'En cours', programmed: 'Programmé', waiting_to_start: 'Départ différé', delayedstart: 'Départ différé',
  pause: 'En pause', program_ended: 'Terminé', finished: 'Terminé', program_interrupted: 'Interrompu', aborting: 'Arrêt en cours',
  actionrequired: 'Action requise', failure: 'Défaut', error: 'Défaut', rinse_hold: 'Maintien rinçage', service: 'Service', supercooling: 'Refroidissement',
};
const apPhase = {
  not_running: '', drying: 'Séchage', main_wash: 'Lavage', pre_wash: 'Prélavage', rinse: 'Rinçage', final_rinse: 'Rinçage final', cleaning: 'Nettoyage',
  intermediatespin: 'Essorage intermédiaire', finalspin: 'Essorage', spin: 'Essorage', washing: 'Lavage', rinsing: 'Rinçage', prewash: 'Prélavage',
  drain: 'Vidange', pump_out: 'Vidange', heating: 'Chauffe', cooling_down: 'Refroidissement', steam: 'Vapeur',
};
const apModeOf = (modes, w) => (modes || []).filter(m => w > Number(m.above)).sort((a, b) => Number(b.above) - Number(a.above))[0] || null;
const apSeg = v => String(v ?? '').split('.').pop();
const apHuman = v => { const t = apSeg(v).replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1) : ''; };
/* Dessins au trait ; classes on (allumé) / run (en marche) pilotent les animations (voir ap.css). */
function apArt(kind, on, run, plates, blow) {
  const cls = `ap-art ap-${kind}${on ? ' on' : ''}${run ? ' run' : ''}${blow ? ' blow' : ''}`, head = `<svg class="${cls}" viewBox="0 0 200 150" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
  const bodies = {
    dishwasher: `<rect x="40" y="10" width="120" height="130" rx="10"/><path d="M40 34h120"/><circle class="ap-led" cx="56" cy="22" r="3"/><path d="M70 22h38" opacity=".5"/><circle cx="146" cy="22" r="5" opacity=".6"/>
      <rect class="ap-glow" x="52" y="46" width="96" height="84" rx="6"/><path d="M60 118h80" opacity=".4"/><g class="ap-drum"><path d="M70 96h60" stroke-width="2"/><circle cx="100" cy="96" r="3.5"/></g>
      <g class="ap-water"><path d="M78 66v12M100 62v14M122 66v12M89 74v10M111 74v10"/></g>`,
    hob: (() => {
      const pos = [[62, 60, 18], [138, 60, 18], [62, 100, 14], [138, 100, 20]];
      return `<rect x="16" y="30" width="168" height="94" rx="12"/>` + pos.map(([x, y, r], i) => {
        const lit = (plates?.[i] || 0) > 0;
        return `<circle class="ap-plate${lit ? ' lit' : ''}" cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${Math.round(r / 2)}" opacity=".45"/>${lit ? `<g class="ap-heat"><path d="M${x - 5} ${y - r - 4}v-8M${x + 5} ${y - r - 4}v-8"/></g>` : ''}`;
      }).join('') + `<path d="M92 112h16" opacity=".5"/><circle class="ap-led" cx="100" cy="42" r="3"/>`;
    })(),
    steam_oven: `<rect x="30" y="14" width="140" height="122" rx="10"/><path d="M30 40h140"/><circle cx="52" cy="27" r="5" opacity=".7"/><circle cx="72" cy="27" r="5" opacity=".7"/><rect x="108" y="20" width="48" height="14" rx="4" opacity=".6"/><circle class="ap-led" cx="98" cy="27" r="2.6"/>
      <rect class="ap-glow" x="46" y="52" width="108" height="72" rx="8"/><path d="M60 74h80M60 98h80" opacity=".3"/>
      <g class="ap-steam"><path d="M78 112c-8-10 8-16 0-26M100 112c-8-10 8-16 0-26M122 112c-8-10 8-16 0-26"/></g>`,
    microwave: `<rect x="14" y="30" width="172" height="96" rx="10"/><rect class="ap-glow" x="26" y="42" width="102" height="72" rx="6"/><path d="M136 42v72" opacity=".5"/>
      <g opacity=".7"><circle cx="152" cy="54" r="3"/><circle cx="168" cy="54" r="3"/><circle cx="152" cy="68" r="3"/><circle cx="168" cy="68" r="3"/><circle cx="152" cy="82" r="3"/><circle cx="168" cy="82" r="3"/></g><circle class="ap-led" cx="160" cy="102" r="4"/>
      <g class="ap-wave"><path d="M44 78c9-9 18 9 27 0s18 9 27 0"/><path d="M44 94c9-9 18 9 27 0s18 9 27 0" opacity=".6"/></g><path d="M30 126v6M170 126v6"/>`,
    toaster: `<rect x="26" y="52" width="148" height="68" rx="24"/><rect class="ap-slot" x="46" y="46" width="48" height="10" rx="5"/><rect class="ap-slot" x="106" y="46" width="48" height="10" rx="5"/>
      <path d="M174 70h12M174 96h12" opacity=".7"/><rect x="184" y="64" width="6" height="14" rx="3"/><circle class="ap-led" cx="42" cy="104" r="3.5"/><path d="M50 120v8M150 120v8"/>
      <g class="ap-heat"><path d="M70 40v-14M130 40v-14M84 40v-10M116 40v-10"/></g>`,
    kettle: `<path d="M58 128 64 44c1-12 9-18 20-18h32c11 0 19 6 20 18l6 84z"/><path d="M60 128h80" stroke-width="2"/><path d="M50 134h100" opacity=".7"/>
      <path d="M78 26c2-12 42-12 44 0" opacity=".8"/><path d="M136 56c22 0 26 44 2 50"/><path d="M64 52 38 34" stroke-width="2.4"/>
      <rect class="ap-glow" x="72" y="62" width="12" height="52" rx="6"/><path class="ap-heat" d="M78 108V78" stroke-width="3"/><circle class="ap-led" cx="100" cy="120" r="3"/>
      <g class="ap-steam"><path d="M34 26c-6-8 6-12 0-20M24 30c-6-8 6-12 0-20"/></g>`,
    towel: `<path d="M58 10v118M142 10v118" stroke-width="2.4"/><path d="M58 14h84" opacity=".7"/>
      <g class="ap-bars"><path d="M58 24h84M58 36h84M58 48h84M58 60h84M58 72h84M58 84h84"/></g>
      <path d="M70 30h60v40c0 6-6 8-10 4l-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6c-4 4-8 2-8-4z" opacity=".55"/>
      <rect x="62" y="96" width="76" height="30" rx="6"/><circle class="ap-fanring" cx="100" cy="111" r="11"/><g class="ap-fan"><path d="M100 111l0-9M100 111l8 5M100 111l-8 5"/></g><circle class="ap-led" cx="128" cy="103" r="2.6"/>
      <g class="ap-blowair"><path d="M70 136c6-4 10 4 16 0M92 138c6-4 10 4 16 0M114 136c6-4 10 4 16 0"/></g><path d="M52 132h12M136 132h12" opacity=".6"/>`,
    heater: `<path d="M100 14c-26 0-34 22-34 50s8 50 34 50 34-22 34-50-8-50-34-50z"/><path d="M100 30c-14 0-18 14-18 34s4 34 18 34 18-14 18-34-4-34-18-34z" opacity=".6"/>
      <path d="M84 114l-6 16h44l-6-16" /><path d="M70 130h60" stroke-width="2"/><circle class="ap-led" cx="100" cy="122" r="2.6"/>
      <g class="ap-heat"><path d="M150 44c8 8-8 14 0 22s-8 14 0 22M164 50c8 8-8 14 0 22s-8 14 0 22M36 44c8 8-8 14 0 22s-8 14 0 22"/></g>`,
    coffee: `<rect x="50" y="30" width="100" height="100" rx="12"/><path d="M62 8h76l-8 22H70z"/><g opacity=".6"><circle cx="86" cy="18" r="3"/><circle cx="102" cy="20" r="3"/><circle cx="116" cy="17" r="3"/></g>
      <rect x="62" y="42" width="76" height="22" rx="5"/><circle class="ap-led" cx="74" cy="53" r="3"/><path d="M84 53h40" opacity=".5"/><rect x="86" y="70" width="28" height="12" rx="3"/><path class="ap-drip" d="M100 84v10"/>
      <path d="M88 100h24l-3 22H91z"/><path d="M112 106c10 0 10 10 0 10"/><path d="M60 126h80" opacity=".5"/>
      <g class="ap-steam"><path d="M94 94c-6-8 6-12 0-20M106 94c-6-8 6-12 0-20"/></g>`,
    washer: `<rect x="40" y="10" width="120" height="132" rx="10"/><path d="M40 36h120"/><rect x="50" y="18" width="30" height="10" rx="3" opacity=".6"/><circle cx="138" cy="23" r="6" opacity=".7"/><circle class="ap-led" cx="118" cy="23" r="3"/>
      <circle cx="100" cy="90" r="38"/><circle class="ap-glow" cx="100" cy="90" r="31"/><g class="ap-drum"><path d="M100 64v52M74 90h52M82 72l36 36M118 72l-36 36" opacity=".45"/></g>
      <g class="ap-water"><path d="M74 98c7-6 13 6 26 0s19 6 26 0"/></g>`,
    dryer: `<rect x="40" y="10" width="120" height="132" rx="10"/><path d="M40 36h120"/><path d="M52 20h24M52 26h24" opacity=".5"/><circle cx="138" cy="23" r="6" opacity=".7"/><circle class="ap-led" cx="118" cy="23" r="3"/>
      <circle cx="100" cy="90" r="38"/><circle class="ap-glow" cx="100" cy="90" r="31"/><g class="ap-drum"><path d="M100 64v52M74 90h52" opacity=".45"/><circle cx="86" cy="76" r="3"/><circle cx="116" cy="102" r="3"/><circle cx="112" cy="78" r="2"/></g>
      <g class="ap-heat"><path d="M84 132v-8M100 132v-8M116 132v-8"/></g>`,
    iron: `<path d="M22 118h156l-16-38c-4-10-12-14-24-14H88c-36 0-66 22-66 52z"/><path d="M22 118h156" stroke-width="2.2"/><path d="M82 66c4-30 56-30 64 0" /><circle class="ap-led" cx="148" cy="92" r="4"/><path d="M52 102h60" opacity=".4"/>
      <g class="ap-steam"><path d="M54 138c-5-6 5-9 0-15M82 138c-5-6 5-9 0-15M110 138c-5-6 5-9 0-15M138 138c-5-6 5-9 0-15"/></g>`,
  };
  return head + (bodies[kind] || bodies.toaster) + '</svg>';
}
