/* ---------- Jarvis : dessins de pièces supplémentaires (même gabarit 148×82, [trait, halo]) ---------- */
Object.assign(roomArt, {
  // WC vu de profil : réservoir, cuvette, pied, dérouleur de papier
  wc: ['M10 79h128 M30 8v71 M44 16h22v30H44z M50 12h10 M44 34H30 M66 46h44 M66 46v6q0 15 17 17h11q15-2 17-17v-6 M80 69l-3 10h24l-3-10 M108 46l4-24 M36 40h-6 M36 46a5 5 0 1 0 0-10',
       'M72 51h32q-2 9-16 10-14-1-16-10z'],
  // garage : toit, porte sectionnelle à moitié levée, voiture rentrée
  garage: ['M8 79h132 M14 30 74 8l60 22 M22 27v52 M126 27v52 M36 35h76v44 M36 35v44 M36 35h76v20H36z M36 42h76 M36 49h76 M46 79v-7q0-4 4-5l8-6q3-2 7-2h18q4 0 7 2l8 6q4 1 4 5v7 M52 79a4 4 0 1 0 8 0 M88 79a4 4 0 1 0 8 0 M60 64h28',
           'M98 70h3 M47 70h3'],
  // chambre : tête de lit, deux oreillers, couette repliée, table de chevet et sa lampe
  bed2: ['M8 79h132 M18 78V40q0-6 6-6h72q6 0 6 6v16 M14 56h94v14H14z M18 70v8 M104 70v8 M26 52v-5q0-5 5-5h20q5 0 5 5v5z M62 52v-5q0-5 5-5h20q5 0 5 5v5z M14 62h94 M60 56q8 3 14 0 M114 60h24v19h-24z M114 68h24 M126 60V44 M117 44h18l-4-12h-10z',
         'M117 44h18l-4-12h-10z'],
  // bureau : table, écran, clavier, chaise
  desk: ['M8 79h132 M16 52h90 M22 52v27 M100 52v27 M76 52v14h24 M84 59h8 M40 20h44v26H40z M62 46v6 M54 52h16 M48 49h28 M120 36v20 M112 58h20 M114 58l-4 21 M130 58l4 21 M114 36h12v18h-12z',
         'M43 23h38v20H43z'],
  // escalier : marches, main courante, petite fenêtre
  stairs: ['M8 79h18v-12h18v-12h18v-12h18v-12h18v-12h18v-12h24 M22 62 122 8 M34 69V56 M52 57V45 M70 45V34 M88 33V22 M106 21V11 M20 22h22v18H20z M31 22v18 M20 31h22',
           'M21 23h20v16H21z'],
});
Object.assign(glyphs, {wc: glyphs.bath, garage: glyphs.home, bed2: glyphs.bed, desk: glyphs.device, stairs: glyphs.door});
