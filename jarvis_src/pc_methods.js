  /* ---------- Jarvis : tuile PC (rooms[].devices type: pc) ----------
     power : capteur de puissance de la prise ; threshold : W au-dessus desquels le PC est considéré allumé (défaut 30) ;
     since : capteur timestamp du dernier allumage/extinction ; week : capteur d'heures d'allumage depuis lundi. */
  pcTile(d) {
    const row = this.row(d.power), ok = row && available(row), w = ok ? Number(row.state) : NaN;
    const on = ok && Number.isFinite(w) && w > (Number(d.threshold) || 30);
    const status = !ok || !Number.isFinite(w) ? 'Indisponible' : on ? 'Allumé' : 'Éteint';
    const sub = ok && Number.isFinite(w) ? `${number.format(Math.round(w))} W` : '';
    const hm = h => { const m = Math.round(h * 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; };
    const rows = [];
    const sinceRow = this.row(d.since), t = sinceRow && available(sinceRow) ? Date.parse(sinceRow.state) : NaN;
    if (Number.isFinite(t) && ok) {
      const at = new Date(t), now = new Date(), day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
      const gap = Math.round((day(now) - day(at)) / 864e5), hhmm = at.toLocaleTimeString('fr-BE', {hour: '2-digit', minute: '2-digit'});
      const when = gap <= 0 ? hhmm : gap === 1 ? `hier ${hhmm}` : `${at.toLocaleDateString('fr-BE', {day: '2-digit', month: '2-digit'})} ${hhmm}`;
      rows.push([on ? 'Allumé depuis' : 'Éteint depuis', on ? `${when} (${hm(Math.max(0, (now - at) / 36e5))})` : when]);
    }
    const weekRow = this.row(d.week);
    if (weekRow && available(weekRow) && Number.isFinite(Number(weekRow.state))) rows.push(['Cette semaine', hm(Number(weekRow.state))]);
    return `<article class="tile pc-tile${on ? ' on active' : ''}"><span class="label">${icon('device')}${escapeHTML(d.name || 'PC')}</span>
      ${pcArt}<span class="big-value">${status}</span>${sub ? `<span class="car-status">${escapeHTML(sub)}</span>` : ''}
      ${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
  }

