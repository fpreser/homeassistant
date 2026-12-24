  /* ---------- Jarvis : barre d'onglets glissable (souris, molette, doigt) + flèches ‹ › (2026-12-21) ---------- */
  navArrows() {
    const nav = this.$('.nav'), l = this.$('.nav-arrow.left'), r = this.$('.nav-arrow.right');
    if (!nav || !l || !r) return;
    const over = nav.scrollWidth > nav.clientWidth + 2;
    l.hidden = !over || nav.scrollLeft <= 2;
    r.hidden = !over || nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 2;
  }
  navSwipe() {
    const nav = this.$('.nav');
    if (!nav || nav.dataset.swipe) return;
    nav.dataset.swipe = '1';
    let drag = null;
    nav.addEventListener('pointerdown', ev => {
      if (ev.pointerType !== 'mouse' || ev.button !== 0 || nav.scrollWidth <= nav.clientWidth) return;
      drag = {x: ev.clientX, left: nav.scrollLeft, moved: false};
    });
    window.addEventListener('pointermove', ev => {
      if (!drag) return;
      const dx = ev.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; nav.classList.add('dragging'); }
      if (drag.moved) nav.scrollLeft = drag.left - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!drag) return;
      this.navDragged = drag.moved;
      drag = null;
      nav.classList.remove('dragging');
      setTimeout(() => { this.navDragged = false; }, 0);
    });
    // après un glisser, le relâchement ne doit pas ouvrir l'onglet sous la souris
    nav.addEventListener('click', ev => { if (this.navDragged) { ev.stopPropagation(); ev.preventDefault(); this.navDragged = false; } }, true);
    // molette verticale → défilement horizontal
    nav.addEventListener('wheel', ev => {
      if (nav.scrollWidth <= nav.clientWidth || Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return;
      nav.scrollLeft += ev.deltaY;
      ev.preventDefault();
    }, {passive: false});
    nav.addEventListener('scroll', () => this.navArrows(), {passive: true});
    window.addEventListener('resize', () => this.navArrows());
    this.shadowRoot.querySelectorAll('.nav-arrow').forEach(b => b.addEventListener('click', ev => {
      ev.stopPropagation();
      nav.scrollBy({left: Number(b.dataset.dir) * Math.max(120, nav.clientWidth * 0.6), behavior: 'smooth'});
    }));
    this.navArrows();
  }
