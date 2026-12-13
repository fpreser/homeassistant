/* ---------- Jarvis : voiture — Tesla Model Y Performance 2023, teinte Quicksilver, sans logo ----------
   Contours relevés sur une photo de profil droit (avant à droite), jantes 21" « Überturbine » sombres, étriers rouges.
   La prise de charge est du côté gauche (non visible) : le câble part derrière le feu arrière. */
let carArtSeq = 0;
function carArt(charging, plugged, battery, color) {
  const id = `car${++carArtSeq}`, paint = /^#[0-9a-fA-F]{6}$/.test(color || '') ? color : '#868d97';
  const wheel = (cx, cy, r) => {
    const rim = r - 12, blades = Array.from({length: 14}, (_, i) =>
      `<path transform="rotate(${(i * 360 / 14).toFixed(2)} ${cx} ${cy})" d="M${cx - 3} ${cy - 13} C${cx - 7} ${cy - 28} ${cx - 2} ${cy - 44} ${cx + 11} ${cy - rim + 2} L${cx + 17} ${cy - rim + 4} C${cx + 5} ${cy - 41} ${cx} ${cy - 28} ${cx + 3} ${cy - 13} Z"/>`).join('');
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#121316"/>
      <circle cx="${cx}" cy="${cy}" r="${r - 6}" fill="none" stroke="#24262a" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="${rim}" fill="#1b1d21" stroke="#5a5f67" stroke-width="2.5"/>
      <circle cx="${cx}" cy="${cy}" r="${rim - 16}" fill="#34373d"/>
      <path d="M${cx - 24} ${cy - 27} C${cx - 38} ${cy - 12} ${cx - 38} ${cy + 12} ${cx - 24} ${cy + 27} L${cx - 14} ${cy + 16} C${cx - 21} ${cy + 6} ${cx - 21} ${cy - 6} ${cx - 14} ${cy - 16} Z" fill="#d51f28"/>
      <g fill="url(#${id}w)">${blades}</g>
      <circle cx="${cx}" cy="${cy}" r="15" fill="#25282d" stroke="#656b73" stroke-width="1.5"/>
      <circle cx="${cx}" cy="${cy}" r="5" fill="#0f1012"/>`;
  };
  // carrosserie : passages de roue découpés
  const body = 'M97 292 L126 291 C155 280 185 270 215 261 C270 240 345 227 425 227 C500 227 560 238 608 256 C650 275 690 301 725 322 C780 331 840 347 884 362 C920 376 946 388 954 397 C961 410 960 428 956 440 L953 478 C950 492 935 495 905 495 L878 504 L872 500 C882 432 846 383 793 383 C740 383 706 428 704 492 L322 489 C322 420 290 379 235 379 C185 379 154 418 154 470 L120 468 C98 462 89 450 89 428 C88 395 90 372 101 352 C101 338 104 322 108 313 C112 304 108 298 97 292 Z';
  return `<svg class="car-art" viewBox="70 208 920 340" aria-hidden="true">
    <defs>
      <linearGradient id="${id}p" gradientUnits="userSpaceOnUse" x1="0" y1="227" x2="0" y2="500">
        <stop offset="0" stop-color="#e4ecf5" stop-opacity=".50"/><stop offset=".16" stop-color="#e4ecf5" stop-opacity=".05"/>
        <stop offset=".34" stop-color="#000" stop-opacity=".06"/><stop offset=".43" stop-color="#e9f0f8" stop-opacity=".46"/>
        <stop offset=".52" stop-color="#0b1018" stop-opacity=".16"/><stop offset=".72" stop-color="#0b1018" stop-opacity=".46"/>
        <stop offset=".84" stop-color="#c9d2de" stop-opacity=".12"/><stop offset="1" stop-color="#05080d" stop-opacity=".58"/>
      </linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2c333d"/><stop offset=".5" stop-color="#151a21"/><stop offset="1" stop-color="#3a4652"/>
      </linearGradient>
      <linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#6b7079"/><stop offset="1" stop-color="#3c4047"/>
      </linearGradient>
    </defs>
    <ellipse cx="520" cy="527" rx="440" ry="10" fill="#000" opacity=".32"/>
    <path fill="#101114" d="M150 470 C150 410 185 375 235 375 C290 375 326 420 326 489 L150 480 Z M700 495 C702 425 740 379 793 379 C850 379 886 430 876 504 Z"/>
    <path fill="${paint}" d="${body}"/>
    <path fill="url(#${id}p)" d="${body}"/>
    <!-- habillages noirs : passages de roue, bas de caisse, boucliers -->
    <path fill="none" stroke="#17181b" stroke-width="13" d="M154 470 C154 418 185 379 235 379 C290 379 322 420 322 489 M704 492 C706 428 740 383 793 383 C846 383 882 432 872 500"/>
    <path fill="#17181b" d="M322 470 L705 476 L704 497 L322 492 Z"/>
    <path fill="#1d1f23" d="M89 428 C92 442 100 450 118 456 L154 456 L154 476 L120 470 C100 464 90 452 89 428 Z"/>
    <path fill="#1d1f23" d="M877 478 L953 466 L953 480 C950 492 935 495 905 495 L877 503 Z"/>
    <path fill="#1d1f23" d="M905 447 C920 444 938 446 952 452 L952 462 C936 462 918 458 905 447 Z"/>
    <!-- vitrage -->
    <path fill="#0c0d10" d="M217 271 C260 249 330 236 425 235 C505 235 560 245 603 263 C640 281 668 303 690 328 L616 328 L455 317 L292 307 L257 301 Z"/>
    <g fill="url(#${id}g)">
      <path d="M226 271 C245 262 266 256 289 252 L291 298 L262 296 Z"/>
      <path d="M295 250 C335 242 380 239 431 239 L436 311 L295 303 Z"/>
      <path d="M453 239 C510 239 545 246 578 257 C598 265 618 280 632 296 L616 323 L457 312 Z"/>
    </g>
    <path d="M462 246 C510 245 545 252 572 262" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>
    <path d="M603 263 C650 284 690 303 722 322 L690 328 C668 303 640 281 603 263 Z" fill="#232b34"/>
    <!-- portes, poignées, répétiteur, rétroviseur -->
    <path d="M262 309 C262 338 270 352 292 390 C312 420 322 445 323 470 M455 317 L465 473 M692 333 C698 380 698 430 690 476" fill="none" stroke="#000" stroke-opacity=".38" stroke-width="2"/>
    <path d="M108 372 C240 352 330 356 460 360 C600 364 660 366 726 356" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
    <path d="M287 329 L323 333 M479 342 L515 346" stroke="#2a2e34" stroke-width="6" stroke-linecap="round"/>
    <path d="M287 327 L323 331 M479 340 L515 344" stroke="#e4e7ea" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M699 370 L718 367 L731 373 L716 379 Z" fill="#14161a"/>
    <path d="M614 325 C612 310 618 301 632 300 C650 300 662 309 676 327 C660 331 636 332 614 325 Z" fill="${paint}"/>
    <path d="M614 325 C612 310 618 301 632 300 C650 300 662 309 676 327 C660 331 636 332 614 325 Z" fill="url(#${id}p)"/>
    <path d="M615 325 C640 333 660 331 676 327 L668 333 C650 337 628 334 615 325 Z" fill="#17181b"/>
    <!-- feux, becquet -->
    <path d="M845 355 C872 359 905 372 929 394 C912 393 888 386 868 376 Z" fill="#e8f1fa" stroke="#22262c" stroke-width="3"/>
    <path d="M866 367 C884 372 902 381 914 389" fill="none" stroke="#22262c" stroke-width="4"/>
    <path d="M108 314 L158 313 C150 322 142 328 130 332 L107 340 Z" fill="#b3121f" stroke="#3b080c" stroke-width="2"/>
    <path d="M112 320 L145 318" stroke="#ff6b6b" stroke-width="2" stroke-linecap="round"/>
    <path d="M97 292 L127 290 L150 283 L128 297 L106 299 Z" fill="#17181b"/>
    ${wheel(235, 454, 69)}${wheel(792, 464, 70)}
    ${plugged ? `<path class="car-cable${charging ? ' on' : ''}" d="M103 336 C76 352 74 390 80 430 S76 500 76 524"/><circle class="car-plug${charging ? ' on' : ''}" cx="104" cy="335" r="7"/>` : ''}
    ${charging ? '<path class="car-bolt" d="m112 214-22 38h20l-13 33 36-45h-20l13-26z"/>' : ''}
  </svg>`;
}

/* ---------- Jarvis : Mercedes GLA (X156, 2018) blanche, trois quarts avant ----------
   Contours relevés sur une photo de référence (Wikimedia Commons, « 2018 Mercedes-Benz GLA 180 (X 156) »). */
function glaArt(color) {
  const id = `gla${++carArtSeq}`, paint = /^#[0-9a-fA-F]{6}$/.test(color || '') ? color : '#f1f1ee';
  const body = 'M62 420 C54 390 52 345 60 310 C64 285 66 262 72 240 C90 218 118 205 140 185 C160 158 182 134 208 118 C240 100 290 90 360 86 C450 79 560 78 650 86 C710 92 755 100 790 118 C850 145 900 175 955 212 C1040 224 1110 240 1165 262 C1196 276 1208 296 1210 325 L1212 350 C1230 362 1236 385 1234 410 L1231 455 C1220 475 1190 482 1150 486 L1060 494 L800 500 C806 390 766 318 700 316 C630 318 592 380 600 468 L222 440 C222 360 190 304 148 304 C100 304 70 355 80 428 Z';
  const wheel = (cx, cy, rx, ry) => {
    const spokes = Array.from({length: 5}, (_, i) => `<g transform="rotate(${i * 72 + 8})"><path d="M-9 -16 L-30 -72 L-18 -76 L-1 -20 Z M9 -16 L30 -72 L18 -76 L1 -20 Z"/></g>`).join('');
    return `<g transform="translate(${cx} ${cy}) scale(${rx / 100} ${ry / 100})"><circle r="100" fill="#141519"/><circle r="93" fill="none" stroke="#26282d" stroke-width="3"/>
      <circle r="76" fill="#1d1f24" stroke="#d5d9de" stroke-width="5"/><g fill="#e3e6ea" stroke="#9aa0a8" stroke-width="1.5">${spokes}</g>
      <circle r="20" fill="#17181c" stroke="#c4c9cf" stroke-width="4"/><circle r="7" fill="#c4c9cf"/></g>`;
  };
  return `<svg class="car-art" viewBox="40 62 1210 520" aria-hidden="true">
    <defs>
      <linearGradient id="${id}p" gradientUnits="userSpaceOnUse" x1="0" y1="80" x2="0" y2="500">
        <stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity=".1"/>
        <stop offset=".62" stop-color="#6b6f73" stop-opacity=".04"/><stop offset=".8" stop-color="#55606e" stop-opacity=".18"/>
        <stop offset="1" stop-color="#2a313c" stop-opacity=".36"/>
      </linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#27303a"/><stop offset=".5" stop-color="#3d4c52"/><stop offset="1" stop-color="#161b22"/>
      </linearGradient>
    </defs>
    <ellipse cx="640" cy="545" rx="590" ry="24" fill="#000" opacity=".3"/>
    <ellipse cx="510" cy="468" rx="62" ry="52" fill="#101114"/><ellipse cx="1065" cy="495" rx="68" ry="52" fill="#101114"/>
    <path fill="#0f1013" d="M76 428 C66 352 100 300 150 300 C200 300 228 362 224 442 Z M596 468 C588 372 632 312 700 312 C772 312 812 392 804 500 Z"/>
    <path fill="${paint}" d="${body}"/><path fill="url(#${id}p)" d="${body}"/>
    <!-- habillages noirs : passages de roue, bas de caisse, bouclier -->
    <path fill="none" stroke="#1a1b1f" stroke-width="17" stroke-linejoin="round" d="M79 430 C70 355 100 306 148 306 C194 306 222 362 221 440 M601 470 C593 380 632 320 700 320 C766 320 804 394 799 494"/>
    <path fill="#1a1b1f" d="M212 432 L600 462 L612 494 L218 468 Z"/>
    <path fill="#1a1b1f" d="M798 470 L930 476 L1080 468 L1232 452 L1228 468 C1215 480 1150 488 1080 494 L806 504 Z"/>
    <path fill="#cfd3d8" d="M926 472 L978 432 C1010 422 1070 420 1140 420 L1222 416 L1231 428 L1231 452 L1180 466 L1080 480 L940 488 Z"/>
    <path fill="#17181c" d="M950 471 L990 440 C1040 430 1120 430 1180 428 L1226 424 L1228 447 L1170 459 L1075 470 Z"/>
    <path fill="#141519" d="M862 410 C882 405 890 412 884 428 L866 466 C854 470 842 468 840 462 C840 440 848 418 862 410 Z"/>
    <!-- toit : barres noires, becquet, lunette -->
    <path d="M236 103 C290 84 390 78 468 83 C492 88 508 98 520 109" fill="none" stroke="#141519" stroke-width="9" stroke-linecap="round"/>
    <path d="M628 85 C690 86 745 96 781 113" fill="none" stroke="#141519" stroke-width="8" stroke-linecap="round"/>
    <path fill="#2a333d" d="M124 203 C142 172 162 148 186 135 L176 160 C160 178 146 192 124 203 Z"/>
    <!-- vitrage -->
    <path fill="#0d0e11" d="M186 190 C204 160 232 134 264 123 C310 108 420 102 482 112 C502 116 518 124 532 136 L590 214 C602 232 600 244 586 242 L500 224 L370 215 L248 201 L190 195 Z"/>
    <path fill="#0d0e11" d="M530 112 C620 106 720 108 772 122 C830 146 884 180 934 213 L640 215 C620 208 604 198 594 186 Z"/>
    <g fill="url(#${id}g)">
      <path d="M197 188 C212 164 234 141 262 130 L247 194 Z"/>
      <path d="M272 126 C300 115 340 111 378 112 L358 210 L250 196 Z"/>
      <path d="M404 112 C440 110 470 112 488 117 C506 122 517 128 527 138 L576 206 L556 214 L498 219 L390 212 Z"/>
      <path d="M546 116 C630 112 715 114 766 127 C820 148 870 178 918 210 L645 210 C628 204 612 194 602 184 Z"/>
    </g>
    <path d="M570 122 L660 204 M722 118 L820 190" stroke="#fff" stroke-opacity=".12" stroke-width="14"/>
    <!-- capot, portes, poignées -->
    <path d="M646 217 C700 250 760 278 802 291 M955 214 C1040 236 1110 258 1180 282 M646 216 C760 208 880 210 955 214" fill="none" stroke="#6d7480" stroke-opacity=".45" stroke-width="2.5"/>
    <path d="M356 214 L355 345 C355 390 358 420 360 444 M592 244 C588 300 584 380 584 464 M156 196 C152 236 156 272 168 304" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2.5"/>
    <path d="M160 262 C240 300 330 318 590 292 M222 396 C330 420 470 428 588 420" fill="none" stroke="#6d7480" stroke-opacity=".28" stroke-width="3"/>
    <path d="M188 232 C200 225 216 226 227 232 M371 243 C385 236 402 237 413 243" fill="none" stroke="#aeb3ba" stroke-width="10" stroke-linecap="round"/>
    <path d="M188 229 C200 223 216 224 227 229 M371 240 C385 234 402 235 413 240" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <!-- rétroviseur -->
    <path fill="${paint}" stroke="#aeb3ba" stroke-width="2" d="M494 208 C496 196 506 190 520 189 L549 187 C556 196 557 212 555 222 L494 222 Z"/>
    <path fill="#17181c" d="M494 222 L555 222 C558 226 570 224 576 232 L572 238 C548 238 512 236 494 232 Z"/>
    <path d="M502 207 L530 205 M502 214 L528 212" stroke="#9aa0a8" stroke-width="3"/>
    <!-- feu arrière, phare -->
    <path fill="#b3121f" stroke="#54090f" stroke-width="3" d="M68 284 C68 258 76 234 100 220 C98 240 88 266 72 284 Z"/>
    <path fill="#dbe7f1" stroke="#23272e" stroke-width="7" stroke-linejoin="round" d="M800 293 C815 280 850 280 884 287 C920 295 944 312 956 334 L970 370 C930 368 882 358 850 344 C822 332 804 314 800 293 Z"/>
    <path d="M820 296 C860 300 915 322 948 358" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="868" cy="322" rx="22" ry="17" fill="#525c69"/><ellipse cx="913" cy="340" rx="18" ry="14" fill="#6d7784"/>
    <!-- calandre, étoile, plaque -->
    <path fill="#141519" stroke="#c9ced4" stroke-width="4" d="M983 308 C1040 299 1130 298 1201 304 L1204 340 C1200 362 1190 376 1170 380 C1110 392 1050 390 1008 383 C992 368 984 338 983 308 Z"/>
    <path fill="#d5d9de" d="M988 325 L1088 322 L1092 334 L992 338 Z M998 355 L1090 353 L1093 366 L1006 367 Z M1142 321 L1202 323 L1202 335 L1143 333 Z M1144 351 L1198 350 L1190 362 L1142 364 Z"/>
    <g transform="translate(1116 347)"><ellipse rx="23" ry="33" fill="#141519" stroke="#eef0f3" stroke-width="6"/><path fill="#eef0f3" d="M0 -30 L4 -2 L20 17 L18 20 L0 8 L-18 20 L-20 17 L-4 -2 Z"/></g>
    <circle cx="1096" cy="282" r="7" fill="#d5d9de" stroke="#6d7480" stroke-width="2"/>
    <path fill="#20242b" d="M1056 399 L1175 395 L1177 448 L1058 453 Z"/><path fill="#f3f4f6" d="M1076 401 L1163 398 L1164 442 L1077 445 Z"/>
    ${wheel(160, 436, 80, 101)}${wheel(706, 454, 93, 113)}
  </svg>`;
}
