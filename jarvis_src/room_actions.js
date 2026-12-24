  /* ---------- Jarvis : automatisations d'une pièce (rooms[].actions) + raccourci menu (shortcut.room) ---------- */
  roomActions(room) {
    const list = listOf(room.cfg?.actions);
    if (!list.length) return '';
    const btns = list.map((a, i) => {
      const key = `ract:${room.id}:${i}`, armed = this.gxArm === key;
      return `<button class="mini cv-act${armed ? ' arm' : ''}" data-act="room-act" data-rid="${escapeHTML(room.id)}" data-i="${i}" ${this.pending.has(key) ? 'disabled' : ''}>${icon(a.icon || 'bolt')}${escapeHTML(armed ? 'Confirmer' : a.name)}</button>`;
    }).join('');
    return this.block('Automatisations', 'bolt', `<div class="cv-actions">${btns}</div>`);
  }
  async roomAct(button) {
    const {rid, i} = button.dataset, room = this.getModel().rooms.find(r => r.id === rid), a = listOf(room?.cfg?.actions)[Number(i)];
    if (!a?.service) return;
    const key = `ract:${rid}:${i}`;
    if (a.confirm && this.gxArm !== key) {
      this.gxArm = key;
      clearTimeout(this.gxArmTimer);
      this.gxArmTimer = setTimeout(() => { this.gxArm = null; this.queue(); }, 6000);
      return this.queue();
    }
    this.gxArm = null;
    const [domain, service] = a.service.split('.');
    if (await this.call(key, domain, service, a.data || {}, 'Home Assistant a refusé la commande.')) this.toast(`Commande envoyée : ${a.name}`);
  }

