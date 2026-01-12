(function() {
  function hideOverlay() {
    const ex = document.querySelector('.text-mini-menu-overlay');
    if (ex) ex.remove();
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.left = '50%';
    toast.style.top = '90%';
    toast.style.transform = 'translate(-50%, -90%)';
    toast.style.backgroundColor = 'rgba(0,0,0,0.85)';
    toast.style.color = 'white';
    toast.style.padding = '12px 16px';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = '0 4px 16px rgba(0,0,0,0.25)';
    toast.style.zIndex = 2147483647;
    toast.style.fontSize = '14px';
    toast.style.opacity = '1';
    toast.style.transition = 'opacity 0.3s ease';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 1600);
  }

  function createOverlay(text, rect) {
    hideOverlay();
    const overlay = document.createElement('div');
    overlay.className = 'text-mini-menu-overlay';
    overlay.style.position = 'absolute';
    overlay.style.zIndex = 2147483647;
    overlay.style.backgroundColor = '#242424';
    overlay.style.color = '#333';
    overlay.style.padding = '0';
    overlay.style.borderRadius = '7px';
    overlay.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    overlay.style.minWidth = '108px';
    overlay.style.border = '1px solid #e0e0e0';
    overlay.style.fontFamily = 'Segoe UI, sans-serif';
    overlay.style.pointerEvents = 'auto';
    overlay.style.overflow = 'hidden';
    overlay.style.transition = 'max-height 0.2s ease-out, opacity 0.2s ease';

    const icons = {
      copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
      google: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
      bing: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`
    };

    const menuItems = [
      { title: 'Copy', icon: icons.copy, action: () => { navigator.clipboard.writeText(text); showToast('✓ Copied!'); hideOverlay(); } },
      { title: 'Google', icon: icons.google, action: () => { window.open('https://www.google.com/search?q=' + encodeURIComponent(text), '_blank'); hideOverlay(); } },
      { title: 'Bing', icon: icons.bing, action: () => { window.open('https://www.bing.com/search?q=' + encodeURIComponent(text), '_blank'); hideOverlay(); } }
    ];

    const ul = document.createElement('ul');
    ul.style.listStyle = 'none';
    ul.style.margin = '0';
    ul.style.padding = '0';

    const itemHeight = 36;
    let isExpanded = false;

    for (let i = 0; i < menuItems.length; i++) {
      const it = menuItems[i];
      const li = document.createElement('li');
      li.style.marginBottom = '0';
      li.style.overflow = 'hidden';
      li.style.transition = 'max-height 0.2s ease';
      li.style.maxHeight = i === 0 ? itemHeight + 'px' : '0px';
      
      const btn = document.createElement('button');
      btn.style.width = '100%';
      btn.style.padding = '0';
      btn.style.height = itemHeight + 'px';
      btn.style.boxSizing = 'border-box';
      btn.style.backgroundColor = 'transparent';
      btn.style.color = '#ffffff';
      btn.style.border = 'none';
      btn.style.cursor = 'pointer';
      btn.style.fontSize = '12px';
      btn.style.fontFamily = 'Segoe UI, sans-serif';
      btn.style.textAlign = 'left';
      btn.style.display = 'flex';
      btn.style.alignItems = 'center';
      btn.style.gap = '8px';
      btn.style.paddingLeft = '11px';
      btn.style.paddingRight = '11px';
      btn.style.transition = 'background-color 0.2s ease';
      btn.style.pointerEvents = 'auto';
      
      const iconSpan = document.createElement('span');
      iconSpan.style.display = 'flex';
      iconSpan.style.alignItems = 'center';
      iconSpan.innerHTML = it.icon;
      
      const textSpan = document.createElement('span');
      textSpan.textContent = it.title;
      
      btn.appendChild(iconSpan);
      btn.appendChild(textSpan);
      
      btn.addEventListener('mouseenter', () => {
        btn.style.backgroundColor = '#313131';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.backgroundColor = 'transparent';
      });
      btn.addEventListener('click', (e) => { e.stopPropagation(); it.action(); });
      li.appendChild(btn);
      ul.appendChild(li);
    }

    overlay.appendChild(ul);
    document.body.appendChild(overlay);

    overlay.addEventListener('mouseenter', () => {
      isExpanded = true;
      const items = ul.querySelectorAll('li');
      items.forEach((item, i) => {
        item.style.maxHeight = itemHeight + 'px';
      });
    });

    overlay.addEventListener('mouseleave', () => {
      isExpanded = false;
      const items = ul.querySelectorAll('li');
      items.forEach((item, i) => {
        if (i !== 0) {
          item.style.maxHeight = '0px';
        }
      });
    });

    const olRect = overlay.getBoundingClientRect();
    const left = (rect.left + window.scrollX);
    let top = rect.top + window.scrollY - olRect.height - 8;
    if (top < 0) top = rect.bottom + window.scrollY + 8;
    overlay.style.left = left + 'px';
    overlay.style.top = top + 'px';
  }

  document.addEventListener('mouseup', function(e) {
    // If the mouseup happened inside the overlay, ignore it so buttons receive the event
    if (e && e.target && e.target.closest && e.target.closest('.text-mini-menu-overlay')) return;

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) { hideOverlay(); return; }
    const text = selection.toString().trim();
    if (!text) { hideOverlay(); return; }
    const range = selection.getRangeAt(0);
    const startRange = range.cloneRange();
    startRange.collapse(true);
    const rect = startRange.getBoundingClientRect();
    createOverlay(text, rect);
  });
})();