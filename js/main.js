(() => {
  'use strict';

  // --- Controles de casos ---
  const casos = document.querySelectorAll('.casos-grid details');
  const btnAbrirTodos = document.getElementById('btn-abrir-todos');
  const btnArquivarTodos = document.getElementById('btn-arquivar-todos');

  if (btnAbrirTodos) {
    btnAbrirTodos.addEventListener('click', () => {
      casos.forEach((item) => {
        item.open = true;
      });
    });
  }

  if (btnArquivarTodos) {
    btnArquivarTodos.addEventListener('click', () => {
      casos.forEach((item) => {
        item.open = false;
      });
    });
  }

  // --- Modo Lanterna ---
  const luz = document.getElementById('luz');
  const btnLanterna = document.getElementById('btn-lanterna');

  const moverLanterna = (event) => {
    if (!luz || luz.hidden) return;
    luz.style.setProperty('--x', `${event.clientX}px`);
    luz.style.setProperty('--y', `${event.clientY}px`);
  };

  if (luz && btnLanterna) {
    btnLanterna.addEventListener('click', () => {
      const ativada = luz.hidden;
      luz.hidden = !ativada;
      btnLanterna.textContent = ativada ? '💡 Desligar lanterna' : '🔦 Ligar lanterna';
      btnLanterna.setAttribute('aria-pressed', String(ativada));
    });

    window.addEventListener('pointermove', moverLanterna);
    window.addEventListener('pointerdown', moverLanterna);
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !luz.hidden) {
        btnLanterna.click();
      }
    });
  }

  // --- Inventário interativo (Bolsa de Campo) ---
  const TOOL_ICONS = {
    Playwright: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 8.5C4 7.1 5.1 6 6.5 6h11C18.9 6 20 7.1 20 8.5v7.2c0 4.5-3.6 8.3-8 8.3s-8-3.8-8-8.3V8.5Z" fill="#E25D3F"/><circle cx="9.2" cy="12.2" r="1.4" fill="#fff"/><circle cx="14.8" cy="12.2" r="1.4" fill="#fff"/><path d="M8.8 16.5c1.6 1.5 4.8 1.5 6.4 0" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M12 10.5c0-1.4 1.1-2.5 2.5-2.5h11c1.4 0 2.5 1.1 2.5 2.5v7.2c0 4.5-3.6 8.3-8 8.3s-8-3.8-8-8.3v-7.2Z" fill="#2EAD33" fill-opacity="0.92"/><circle cx="17.2" cy="14.2" r="1.4" fill="#fff"/><circle cx="22.8" cy="14.2" r="1.4" fill="#fff"/><path d="M16.8 18.5c1.6 1.5 4.8 1.5 6.4 0" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    Cypress: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="13" fill="#1B1E2E" stroke="#69D3A7" stroke-width="2"/><path d="M14.7 12.6a3.7 3.7 0 1 0 0 6.8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M17.4 12.8 20 19m2.4-6.2-3.4 8.7c-.4 1-.9 1.5-2 1.5" stroke="#69D3A7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    TypeScript: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="26" height="26" rx="4" fill="#3178C6"/><path d="M9.5 15.2h7.6M13.3 15.2v9.6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M24.2 16.5c-.7-.8-1.8-1.2-3-1.2-1.7 0-2.8.8-2.8 2.1 0 1.4 1 1.9 2.7 2.4 1.6.4 2.7.9 2.7 2.5 0 1.5-1.2 2.5-3.1 2.5-1.4 0-2.6-.5-3.4-1.4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    Java: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 5c2 2.2-1.8 4 0 6.2M18.5 4c2.2 2.4-1.8 4.4 0 6.8" stroke="#EA2D2E" stroke-width="1.8" stroke-linecap="round"/><path d="M8.5 14h12v4.8a6 6 0 0 1-12 0V14Z" fill="#5382A1"/><path d="M20.5 15.2h2.2a2.3 2.3 0 0 1 0 4.6h-2.2" stroke="#5382A1" stroke-width="2" stroke-linecap="round"/><path d="M7 26.8c4.5 1.3 10.5 1.3 15 0" stroke="#EA2D2E" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    Python: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.8 4C11.2 4 11.5 6 11.5 6v2.8h4.5v1H9.5S6 9.4 6 14.5s3 4.8 3 4.8h1.8v-2.4s-.1-3 3-3h5.1s2.8 0 2.8-2.7V6.8S22.1 4 15.8 4Z" fill="#3776AB"/><circle cx="13.4" cy="6.8" r="1" fill="#fff"/><path d="M16.2 28c4.6 0 4.3-2 4.3-2v-2.8H16v-1h6.5s3.5.4 3.5-4.7-3-4.8-3-4.8h-1.8v2.4s.1 3-3 3h-5.1s-2.8 0-2.8 2.7v4.4S9.9 28 16.2 28Z" fill="#FFD43B"/><circle cx="18.6" cy="25.2" r="1" fill="#1B1E2E"/></svg>`,
    'GitHub Actions': `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="12.5" fill="#2088FF" fill-opacity="0.18" stroke="#2088FF" stroke-width="2"/><path d="M13 11.2 21.5 16 13 20.8v-9.6Z" fill="#79B8FF"/><circle cx="9.5" cy="9.5" r="2.2" fill="#2088FF"/><circle cx="22.5" cy="22.5" r="2.2" fill="#2088FF"/></svg>`,
    Jira: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M26.8 14.8 17.2 5.2 16 4l-7.2 7.2-3.6 3.6a1.7 1.7 0 0 0 0 2.4l6.6 6.6L16 28l7.2-7.2.1-.1 3.5-3.5a1.7 1.7 0 0 0 0-2.4ZM16 19.6 12.4 16l3.6-3.6 3.6 3.6-3.6 3.6Z" fill="#2684FF"/><path d="M16 12.4a6 6 0 0 1 0-8.4L8.8 11.2 12.4 14.8 16 12.4Z" fill="#0052CC"/><path d="M19.6 16 16 19.6a6 6 0 0 1 0 8.4l7.2-7.2L19.6 16Z" fill="#0052CC"/></svg>`,
    Trello: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="24" height="24" rx="4.5" fill="#0079BF"/><rect x="7.8" y="8" width="6.8" height="15" rx="1.6" fill="#fff"/><rect x="17.4" y="8" width="6.8" height="9.8" rx="1.6" fill="#fff"/></svg>`,
    Notion: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 6.8 20.8 5.5l5.2 3v17.2l-15 1.1-4.5-3.4V6.8Z" fill="#F7F6F3" stroke="#191919" stroke-width="1.6" stroke-linejoin="round"/><path d="M11.8 21.8V12l2.1-.2 4.6 7.4V11.5l1.9-.1v9.9l-2 .2-4.7-7.6v7.7l-1.9.2Z" fill="#191919"/></svg>`,
    Scrum: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M23.5 11.5A8.5 8.5 0 1 0 24.5 18" stroke="#62C4B8" stroke-width="2.6" stroke-linecap="round"/><path d="M24 7v5.2h-5.2" stroke="#62C4B8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 22.5h20" stroke="#F0B84A" stroke-width="2.4" stroke-linecap="round"/><path d="m23.2 19.8 3 2.7-3 2.7" stroke="#F0B84A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    Kanban: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="5" width="24" height="22" rx="3.5" fill="#1C2526" stroke="#C79BE0" stroke-width="2"/><rect x="7.5" y="9" width="4.5" height="12" rx="1.2" fill="#F0B84A"/><rect x="13.8" y="9" width="4.5" height="15" rx="1.2" fill="#62C4B8"/><rect x="20" y="9" width="4.5" height="8.5" rx="1.2" fill="#C79BE0"/></svg>`,
  };

  const listaInventario = document.getElementById('lista-inventario');
  const usoIcon = document.getElementById('uso-icon');
  const usoNome = document.getElementById('uso-nome');
  const usoCat = document.getElementById('uso-cat');
  const usoDesc = document.getElementById('uso-desc');
  const bagCount = document.getElementById('bag-count');
  const bagTabs = document.querySelectorAll('.bag-tabs button');

  if (listaInventario && usoIcon && usoNome && usoCat && usoDesc) {
    const itens = Array.from(listaInventario.children);

    itens.forEach((li, index) => {
      const nome = li.dataset.tool || li.textContent.trim();
      const catLabel = li.dataset.catLabel || 'Ferramenta';
      const descricao = li.dataset.desc || nome;
      const svgIcon = TOOL_ICONS[nome] || '<span>🔹</span>';

      const botao = document.createElement('button');
      botao.type = 'button';
      botao.setAttribute('aria-pressed', 'false');

      const spanIcone = document.createElement('span');
      spanIcone.className = 'tool-icon';
      spanIcone.setAttribute('aria-hidden', 'true');
      spanIcone.innerHTML = svgIcon;

      const spanNome = document.createElement('span');
      spanNome.className = 'tool-name';
      spanNome.textContent = nome;

      botao.append(spanIcone, spanNome);
      li.style.setProperty('--i', String(index));
      li.textContent = '';
      li.append(botao);

      botao.addEventListener('click', () => {
        listaInventario.querySelectorAll('button').forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn === botao));
        });
        usoIcon.innerHTML = svgIcon;
        usoNome.textContent = nome;
        usoCat.textContent = catLabel;
        usoDesc.textContent = descricao;
      });
    });

    bagTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filtro = tab.dataset.filter || 'todos';
        bagTabs.forEach((t) => {
          t.setAttribute('aria-selected', String(t === tab));
        });

        let visiveis = 0;
        itens.forEach((li) => {
          const mostrar = filtro === 'todos' || li.dataset.cat === filtro;
          li.hidden = !mostrar;
          if (mostrar) visiveis += 1;
        });

        if (bagCount) {
          bagCount.textContent =
            filtro === 'todos' ? `${visiveis} / 12 espaços` : `${visiveis} itens`;
        }
      });
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        if (entries[0].isIntersecting) {
          listaInventario.classList.add('on');
          obs.disconnect();
        }
      });
      observer.observe(listaInventario);
    } else {
      listaInventario.classList.add('on');
    }
  }

  // --- Mural de suspeitos ---
  const listaSuspeitos = document.getElementById('lista-suspeitos');
  const laudo = document.getElementById('laudo');

  if (listaSuspeitos && laudo) {
    const botoesSuspeitos = listaSuspeitos.querySelectorAll('button');

    botoesSuspeitos.forEach((botao) => {
      botao.addEventListener('click', () => {
        botoesSuspeitos.forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn === botao));
        });
        laudo.textContent = botao.dataset.laudo || 'Sem registro no dossiê.';
      });
    });
  }

  // --- Voltar ao topo ---
  const btnTopo = document.getElementById('btn-topo');
  if (btnTopo) {
    btnTopo.addEventListener('click', () => {
      window.scrollTo({ top: 0 });
    });
  }
})();
