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

  // --- Mascote ---
  // A imagem parada é a base: o vídeo só é baixado na hora de tocar, toca uma vez e termina na mesma pose
  const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)');
  // O Safari toca WebM, mas sem a transparência; nele o mascote continua como imagem
  const semVideoTransparente = navigator.vendor.startsWith('Apple');

  const atuar = (video) => {
    if (!video || movimentoReduzido.matches) return;
    video.play().catch(() => {});
  };

  const criarMascote = (id) => {
    const imagem = document.getElementById(id);
    if (!imagem || semVideoTransparente || !('IntersectionObserver' in window)) return null;

    const video = document.createElement('video');
    video.preload = 'none';
    video.muted = true;
    video.playsInline = true;
    video.src = imagem.dataset.video;
    video.setAttribute('aria-hidden', 'true');
    video.addEventListener('playing', () => {
      imagem.classList.add('em-cena');
    });
    imagem.after(video);

    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (entries[0].isIntersecting) {
          atuar(video);
          obs.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    window.addEventListener('load', () => {
      observer.observe(imagem);
    });

    return video;
  };

  const mascoteFicha = criarMascote('mascote-ficha');
  const mascoteMural = criarMascote('mascote-mural');

  // --- Modo Lanterna ---
  const luz = document.getElementById('luz');
  const btnLanterna = document.getElementById('btn-lanterna');
  const btnFlutuante = document.getElementById('btn-lanterna-flutuante');
  const botoesLanterna = [btnLanterna, btnFlutuante].filter(Boolean);

  const moverLanterna = (event) => {
    if (!luz || luz.hidden) return;
    luz.style.setProperty('--x', `${event.clientX}px`);
    luz.style.setProperty('--y', `${event.clientY}px`);
  };

  if (luz && btnLanterna) {
    const alternarLanterna = () => {
      const ativada = luz.hidden;
      luz.hidden = !ativada;
      botoesLanterna.forEach((botao) => {
        botao.querySelector('.lanterna-texto').textContent = ativada ? 'Desligar lanterna' : 'Ligar lanterna';
        botao.setAttribute('aria-pressed', String(ativada));
      });
      if (ativada && mascoteFicha) mascoteFicha.currentTime = 0;
      atuar(mascoteFicha);
    };

    botoesLanterna.forEach((botao) => {
      botao.addEventListener('click', alternarLanterna);
    });

    // O botão flutuante aparece quando o da ficha sai por cima da tela
    if (btnFlutuante && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        const { isIntersecting, boundingClientRect } = entries[entries.length - 1];
        const flutuar = !isIntersecting && boundingClientRect.top < 0;
        const tinhaFoco = document.activeElement === btnFlutuante;
        btnFlutuante.hidden = !flutuar;
        if (!flutuar && tinhaFoco) btnLanterna.focus({ preventScroll: true });
      });
      observer.observe(btnLanterna);
    }

    // Com a lanterna ligada, o lobo fica com a lupa no olho até ela desligar
    if (mascoteFicha) {
      mascoteFicha.addEventListener('timeupdate', () => {
        const { currentTime } = mascoteFicha;
        if (!luz.hidden && currentTime > 2.4 && currentTime < 3.2) mascoteFicha.pause();
      });
    }

    window.addEventListener('pointermove', moverLanterna);
    window.addEventListener('pointerdown', moverLanterna);
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !luz.hidden) {
        alternarLanterna();
      }
    });
  }

  // --- Inventário interativo (Bolsa de Campo) ---
  const TOOL_ICONS = {
    Playwright: 'assets/icons/playwright.svg',
    Cypress: 'assets/icons/cypress.svg',
    TypeScript: 'assets/icons/typescript.svg',
    Java: 'assets/icons/java.svg',
    Python: 'assets/icons/python.svg',
    'GitHub Actions': 'assets/icons/github-actions.svg',
    Jira: 'assets/icons/jira.svg',
    Trello: 'assets/icons/trello.svg',
    Notion: 'assets/icons/notion.svg',
    Scrum: 'assets/icons/scrum.svg',
    Kanban: 'assets/icons/kanban.svg',
  };

  const criarElementoIcone = (src, alt) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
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
      const iconPath = TOOL_ICONS[nome];

      const botao = document.createElement('button');
      botao.type = 'button';
      botao.setAttribute('aria-pressed', 'false');

      const spanIcone = document.createElement('span');
      spanIcone.className = 'tool-icon';
      spanIcone.setAttribute('aria-hidden', 'true');
      if (iconPath) {
        spanIcone.append(criarElementoIcone(iconPath, ''));
      } else {
        spanIcone.textContent = '🔹';
      }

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
        usoIcon.textContent = '';
        if (iconPath) {
          usoIcon.append(criarElementoIcone(iconPath, nome));
        } else {
          usoIcon.textContent = '🔹';
        }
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
        atuar(mascoteMural);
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
