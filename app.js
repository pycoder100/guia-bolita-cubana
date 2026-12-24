// Bolita Cubana — Motor interactivo de la Guía Oficial (móvil y laptop)
(function () {
  // ===== 0. ENLACE DE DESCARGA DE LA APP (.apk) =====
  // Pega aquí tu enlace directo al archivo .apk para activar todos los botones "Descargar ahora":
  // - Opción A (recomendada): 'https://github.com/TU-USUARIO/TU-REPO/releases/latest/download/bolita-cubana.apk'
  // - Opción B (misma carpeta): 'cuba_bolita.apk'
  const APK_DOWNLOAD_URL = 'https://github.com/pycoder100/guia-bolita-cubana/releases/download/Version1_0/cuba_bolita.apk';

  const downloadLinks = document.querySelectorAll('.js-download-apk');
  const downloadStatus = document.getElementById('downloadStatus');
  if (APK_DOWNLOAD_URL) {
    const isExternal = /^https?:\/\//i.test(APK_DOWNLOAD_URL);
    downloadLinks.forEach(link => {
      link.setAttribute('href', APK_DOWNLOAD_URL);
      link.setAttribute('download', 'cuba_bolita.apk');
      if (isExternal) {
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
  } else {
    downloadLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const target = document.getElementById('descargar');
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        if (downloadStatus) {
          downloadStatus.textContent = 'La descarga directa estará disponible muy pronto. Consulta con soporte si necesitas el enlace.';
        }
      });
    });
  }

  // ===== 1. Menú móvil =====
  const menuBtn = document.getElementById('menuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  // ===== 2. Tour Animado Interactivo ("Video-Tour") =====
  const tourFrames = [
    {
      id: 'rotacion',
      title: 'Inicio y rotación automática',
      short: 'Loterías en turno',
      sub: 'Georgia (3) · Florida (2) · NY (2)',
      duration: 5200,
      toast: '✓ Florida Día abierta · Turno activo',
      cursor: { x: 52, y: 60 },
      caption: 'La app agrupa automáticamente las 3 familias: Georgia (3 tiros), Florida (2) y New York (2). Cada tiro abre y cierra solo según la hora de Cuba.',
      screenHtml: `
        <div class="phone-status"><span>9:41 AM</span><span>4G ▂▄▆█</span></div>
        <div class="conn-bar">
          <div class="conn-left"><span class="pulse-dot"></span><div>En línea<small>Ahorro · 420 ms</small></div></div>
          <span class="conn-pill">Todo sincronizado</span>
        </div>
        <div class="phone-body">
          <div class="phone-card gold-border">
            <div class="p-row">
              <div><p class="p-sub">Saldo disponible</p><p class="p-money">$1,250.00</p></div>
              <span class="p-pill gold">Cuba 10:15 AM</span>
            </div>
            <div class="p-grid2" style="margin-top:8px">
              <div class="p-btn">Depositar</div>
              <div class="p-btn crimson">Retirar</div>
            </div>
          </div>
          <p class="p-sub" style="font-weight:800;color:var(--gold);margin:2px 0 0">SORTEOS EN ROTACIÓN HOY</p>
          <div class="phone-card elevated">
            <div class="p-row"><strong class="p-title">Georgia (3 tiros)</strong><span class="p-pill open">Día abierta</span></div>
            <p class="p-sub">Día → Tarde → Noche · Cierra 12:15 PM</p>
          </div>
          <div class="phone-card gold-border">
            <div class="p-row"><strong class="p-title">Florida (2 tiros)</strong><span class="p-pill open">En turno</span></div>
            <p class="p-sub">Día → Noche · Cierra 1:10 PM</p>
          </div>
          <div class="phone-card">
            <div class="p-row"><strong class="p-title">New York (2 tiros)</strong><span class="p-pill closed">Próxima</span></div>
            <p class="p-sub">Día → Noche · Abre 11:00 AM</p>
          </div>
        </div>
        <div class="phone-nav">
          <span class="active"><i>⌂</i>Inicio</span>
          <span><i>◎</i>Jugadas</span>
          <span><i>▤</i>Billetera</span>
          <span><i>★</i>Resultados</span>
          <span><i>☺</i>Perfil</span>
        </div>`
    },
    {
      id: 'jugada',
      title: 'Realizar una jugada paso a paso',
      short: 'Armar y enviar',
      sub: 'Límites + Total automático',
      duration: 6000,
      toast: '✓ Ticket #BC-4821 registrado (390 ms)',
      cursor: { x: 50, y: 81 },
      caption: 'Elige la lotería y el turno, revisa el límite disponible de Fijo/Corrido/Parlé/Centena, agrega líneas con un toque y confirma. El Total se suma solo.',
      screenHtml: `
        <div class="phone-status"><span>10:18 AM</span><span>4G ▂▄▆█</span></div>
        <div class="conn-bar">
          <div class="conn-left"><span class="pulse-dot"></span><div>En línea<small>Ahorro · 390 ms</small></div></div>
          <span class="conn-pill">Todo sincronizado</span>
        </div>
        <div class="phone-body">
          <div class="p-row">
            <div><p class="p-title">Realizar jugada</p><p class="p-sub" style="color:var(--gold)">Saldo: $1,250.00</p></div>
            <span class="p-pill open">Florida Día</span>
          </div>
          <div class="p-grid2">
            <span class="p-chip active">⚡ Ahorro ON · 390 ms</span>
            <span class="p-chip">◉ Probar red</span>
          </div>
          <div class="phone-card gold-border">
            <p class="p-sub" style="font-weight:800;color:#fff;margin-bottom:4px">Límites disponibles hoy</p>
            <div class="p-grid2">
              <div class="p-chip active">Fijo: $420</div>
              <div class="p-chip">Corrido: $380</div>
              <div class="p-chip">Parlé: $190</div>
              <div class="p-chip">Centena: $160</div>
            </div>
          </div>
          <div class="p-input mono" id="tourTypedBet">44 fijo 5 y corrido 3\n12-34 parle 2\n\nTotal 10</div>
          <div class="p-row" style="padding:2px 4px">
            <span style="color:#4ade80;font-weight:800;font-size:10px">✓ Total detectado: $10.00</span>
          </div>
          <div class="p-btn">Confirmar y enviar jugada</div>
        </div>
        <div class="phone-nav">
          <span><i>⌂</i>Inicio</span>
          <span class="active"><i>◎</i>Jugadas</span>
          <span><i>▤</i>Billetera</span>
          <span><i>★</i>Resultados</span>
          <span><i>☺</i>Perfil</span>
        </div>`
    },
    {
      id: 'red',
      title: 'Modo Ahorro y Probar Red',
      short: 'Mínimo consumo',
      sub: 'Ideal para datos en Cuba',
      duration: 5400,
      toast: '✓ Servidor conectado · 410 ms (Buena)',
      cursor: { x: 74, y: 26 },
      caption: 'Con Ahorro ON la app usa menos datos que WhatsApp y evita conexiones fijas de fondo. Toca "Probar red" para medir tu conexión real con menos de 200 bytes.',
      screenHtml: `
        <div class="phone-status"><span>10:20 AM</span><span>3G ▂▄</span></div>
        <div class="conn-bar warn">
          <div class="conn-left"><span class="pulse-dot" style="background:var(--warn)"></span><div>En línea<small>Ahorro · 410 ms</small></div></div>
          <span class="conn-pill warn">Modo ahorro</span>
        </div>
        <div class="phone-body">
          <div class="p-grid2">
            <span class="p-chip active">⚡ Ahorro ON · 410 ms</span>
            <span class="p-chip active">◉ Probar red</span>
          </div>
          <div class="phone-card win-border">
            <p class="p-title" style="color:#86efac">✓ Servidor conectado · 410 ms</p>
            <p class="p-sub" style="color:#faf5ee;margin-top:4px">Tu teléfono SÍ alcanza el servidor correctamente. Consumo mínimo activado.</p>
          </div>
          <div class="phone-card warn-border">
            <p class="p-sub" style="font-weight:800;color:#fbbf24">Diagnósticos claros si falla:</p>
            <p class="p-sub" style="color:#faf5ee;margin-top:4px">• <b>DNS:</b> cambia datos / Wi-Fi o Modo Avión.</p>
            <p class="p-sub" style="color:#faf5ee">• <b>SSL:</b> pon fecha y hora en Automático.</p>
            <p class="p-sub" style="color:#faf5ee">• <b>Sin acceso:</b> prueba apagar la VPN.</p>
          </div>
          <div class="phone-card">
            <p class="p-sub" style="font-weight:800;color:var(--gold)">Si se corta al enviar:</p>
            <p class="p-sub" style="margin-top:3px">La jugada se guarda en cola local con clave única y sale sola al volver la señal. Nunca se duplica.</p>
          </div>
        </div>
        <div class="phone-nav">
          <span><i>⌂</i>Inicio</span>
          <span class="active"><i>◎</i>Jugadas</span>
          <span><i>▤</i>Billetera</span>
          <span><i>★</i>Resultados</span>
          <span><i>☺</i>Perfil</span>
        </div>`
    },
    {
      id: 'pagos',
      title: 'Depósitos y retiros con confirmación',
      short: 'Pagos seguros',
      sub: 'MiTransfer y Banco Metropolitano',
      duration: 5600,
      toast: '✓ Solicitud enviada con móvil confirmado',
      cursor: { x: 50, y: 63 },
      caption: 'Elige MiTransfer o Banco Metropolitano, introduce el importe, tu número de móvil a confirmar (obligatorio), referencia y adjunta el comprobante desde tu galería.',
      screenHtml: `
        <div class="phone-status"><span>10:25 AM</span><span>4G ▂▄▆█</span></div>
        <div class="conn-bar">
          <div class="conn-left"><span class="pulse-dot"></span><div>En línea<small>Ahorro · 420 ms</small></div></div>
          <span class="conn-pill">Seguro</span>
        </div>
        <div class="phone-body">
          <p class="p-title">← Solicitar depósito manual</p>
          <div class="p-grid2">
            <span class="p-chip active">MiTransfer</span>
            <span class="p-chip">Banco Metro</span>
          </div>
          <div class="phone-card gold-border">
            <p class="p-sub">Cuenta / Móvil para transferir:</p>
            <p style="margin:3px 0;font-family:var(--font-mono);font-weight:800;color:var(--gold-bright)">5555 •••• (Copiar)</p>
          </div>
          <div class="p-input"><label>Importe ($)</label>500.00</div>
          <div class="p-input" style="border-color:var(--gold)"><label>Número de móvil a confirmar *</label>+53 5123 4567</div>
          <div class="p-input"><label>Referencia / Código operación</label>MT-849302</div>
          <div class="p-chip" style="justify-content:center;padding:8px">▤ Adjuntar captura (sin permisos extra)</div>
          <div class="p-btn">Enviar solicitud de depósito</div>
        </div>
        <div class="phone-nav">
          <span><i>⌂</i>Inicio</span>
          <span><i>◎</i>Jugadas</span>
          <span class="active"><i>▤</i>Billetera</span>
          <span><i>★</i>Resultados</span>
          <span><i>☺</i>Perfil</span>
        </div>`
    },
    {
      id: 'resultados',
      title: 'Resultados de 7 dígitos y archivo offline',
      short: 'Premios y búsqueda',
      sub: 'Centena · Corrido · Fijo',
      duration: 5400,
      toast: '✓ Coincidencia encontrada en caché local',
      cursor: { x: 78, y: 40 },
      caption: 'Consulta el número ganador completo de 7 dígitos (Centena, Parlé y Fijo) y filtra el historial por posición o fecha incluso cuando no tengas internet.',
      screenHtml: `
        <div class="phone-status"><span>1:35 PM</span><span>4G ▂▄▆█</span></div>
        <div class="conn-bar">
          <div class="conn-left"><span class="pulse-dot"></span><div>En línea<small>Caché offline lista</small></div></div>
          <span class="conn-pill">7 dígitos</span>
        </div>
        <div class="phone-body">
          <p class="p-title">Resultados oficiales</p>
          <div class="phone-card gold-border">
            <div class="p-row"><strong>Florida Día</strong><span class="p-pill open">Hoy</span></div>
            <div class="p-digits">
              <span class="digit-ball centena">1</span>
              <span class="digit-ball centena">2</span>
              <span class="digit-ball centena">3</span>
              <span class="digit-ball corrido">5</span>
              <span class="digit-ball corrido">6</span>
              <span class="digit-ball">7</span>
              <span class="digit-ball">8</span>
            </div>
            <p class="p-sub" style="text-align:center">Centena <b>123</b> · Parlé <b>56-78</b> · Fijo <b>78</b></p>
          </div>
          <div class="p-input"><label>Buscar en historial offline</label>78</div>
          <div class="p-grid4">
            <span class="p-chip active">Fijo</span>
            <span class="p-chip">Parlé</span>
            <span class="p-chip">Cent</span>
            <span class="p-chip">Todo</span>
          </div>
          <div class="phone-card win-border">
            <div class="p-row"><strong>Georgia Noche</strong><span class="p-pill gold">Fijo 78</span></div>
            <p class="p-sub">456 12 78 · Pago automático de Fijo</p>
          </div>
        </div>
        <div class="phone-nav">
          <span><i>⌂</i>Inicio</span>
          <span><i>◎</i>Jugadas</span>
          <span><i>▤</i>Billetera</span>
          <span class="active"><i>★</i>Resultados</span>
          <span><i>☺</i>Perfil</span>
        </div>`
    },
    {
      id: 'soporte',
      title: 'Soporte directo y perfil seguro',
      short: 'Ayuda y perfil',
      sub: 'Mensajes incluso sin señal',
      duration: 5400,
      toast: '✓ Mensaje enviado al equipo de soporte',
      cursor: { x: 50, y: 78 },
      caption: '¿Tienes dudas con un depósito, retiro o jugada? Escribe directo desde Soporte dentro de la app. Si no hay señal, el mensaje se guarda y sale solo al reconectarte.',
      screenHtml: `
        <div class="phone-status"><span>4:12 PM</span><span>4G ▂▄▆█</span></div>
        <div class="conn-bar">
          <div class="conn-left"><span class="pulse-dot"></span><div>En línea<small>Ahorro · 400 ms</small></div></div>
          <span class="conn-pill">Todo sincronizado</span>
        </div>
        <div class="phone-body">
          <p class="p-title">← Soporte directo</p>
          <div class="phone-card">
            <p class="p-sub" style="color:#faf5ee"><b>Tú:</b> Hola, envié mi comprobante de MiTransfer de $500.</p>
            <p class="p-sub" style="margin-top:3px">4:10 PM · Enviado</p>
          </div>
          <div class="phone-card gold-border">
            <p class="p-sub" style="color:var(--gold-bright)"><b>Soporte:</b> ¡Recibido! Ya verificamos tu número y estamos acreditando tu saldo.</p>
            <p class="p-sub" style="margin-top:3px">4:11 PM</p>
          </div>
          <div class="phone-card win-border">
            <p class="p-sub" style="color:#86efac"><b>Tip:</b> Mantén tu teléfono actualizado en <b>Perfil</b> para recibir confirmaciones más rápido.</p>
          </div>
          <div class="p-input"><label>Escribe tu mensaje</label>¡Muchas gracias por la rapidez!</div>
          <div class="p-btn">Enviar mensaje</div>
        </div>
        <div class="phone-nav">
          <span><i>⌂</i>Inicio</span>
          <span><i>◎</i>Jugadas</span>
          <span><i>▤</i>Billetera</span>
          <span><i>★</i>Resultados</span>
          <span class="active"><i>☺</i>Perfil</span>
        </div>`
    }
  ];

  const tourPhoneFrame = document.getElementById('tourPhoneFrame');
  const tourPhoneScreen = document.getElementById('tourPhoneScreen');
  const tourTitle = document.getElementById('tourTitle');
  const tourCaption = document.getElementById('tourCaption');
  const tourProgressFill = document.getElementById('tourProgressFill');
  const tourProgressWrap = document.getElementById('tourProgressWrap');
  const tourChaptersEl = document.getElementById('tourChapters');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const prevBtn = document.getElementById('prevChapterBtn');
  const nextBtn = document.getElementById('nextChapterBtn');
  const speedBtn = document.getElementById('speedBtn');
  const tapCursor = document.getElementById('tapCursor');
  const tourToast = document.getElementById('tourToast');
  const tourStepLabel = document.getElementById('tourStepLabel');

  let activeIdx = 0;
  let playing = true;
  let elapsed = 0;
  let speed = 1;
  let lastTick = performance.now();

  if (tourChaptersEl) {
    tourFrames.forEach((f, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-btn' + (i === 0 ? ' active' : '');
      btn.innerHTML = `<span class="chapter-num">0${i + 1}</span><span><strong>${f.short}</strong><small>${f.sub}</small></span>`;
      btn.addEventListener('click', () => {
        setChapter(i);
        playing = true;
        updatePlayButton();
      });
      tourChaptersEl.appendChild(btn);
    });
  }

  function updatePlayButton() {
    if (!playPauseBtn) return;
    playPauseBtn.textContent = playing ? '❚❚ Pausar' : '▶ Reproducir';
  }

  function setChapter(idx) {
    activeIdx = (idx + tourFrames.length) % tourFrames.length;
    elapsed = 0;
    const frame = tourFrames[activeIdx];
    if (tourPhoneScreen) {
      tourPhoneScreen.innerHTML = frame.screenHtml;
    }
    if (tourTitle) tourTitle.textContent = frame.title;
    if (tourCaption) tourCaption.textContent = frame.caption;
    if (tourStepLabel) tourStepLabel.textContent = `Capítulo ${activeIdx + 1} de ${tourFrames.length}`;
    if (tourProgressFill) tourProgressFill.style.width = '0%';
    if (tourToast) {
      tourToast.classList.remove('show');
      tourToast.textContent = frame.toast;
    }
    if (tapCursor) {
      tapCursor.classList.remove('show', 'pulse');
      tapCursor.style.left = frame.cursor.x + '%';
      tapCursor.style.top = frame.cursor.y + '%';
    }
    if (tourChaptersEl) {
      tourChaptersEl.querySelectorAll('.chapter-btn').forEach((b, i) => {
        b.classList.toggle('active', i === activeIdx);
      });
    }
  }

  function tickTour(now) {
    const dt = now - lastTick;
    lastTick = now;
    if (playing && tourFrames[activeIdx]) {
      elapsed += dt * speed;
      const frame = tourFrames[activeIdx];
      const pct = Math.min(100, (elapsed / frame.duration) * 100);
      if (tourProgressFill) tourProgressFill.style.width = pct + '%';

      // Animación de toque realista y confirmación
      if (tapCursor && elapsed > frame.duration * 0.32 && elapsed < frame.duration * 0.72) {
        if (!tapCursor.classList.contains('show')) {
          tapCursor.classList.add('show');
          void tapCursor.offsetWidth;
          tapCursor.classList.add('pulse');
        }
      }
      if (tourToast && elapsed > frame.duration * 0.56) {
        tourToast.classList.add('show');
      }
      if (elapsed >= frame.duration) {
        setChapter(activeIdx + 1);
      }
    }
    requestAnimationFrame(tickTour);
  }

  if (tourPhoneScreen) {
    setChapter(0);
    updatePlayButton();
    requestAnimationFrame(tickTour);
  }

  playPauseBtn?.addEventListener('click', () => {
    playing = !playing;
    updatePlayButton();
  });
  prevBtn?.addEventListener('click', () => setChapter(activeIdx - 1));
  nextBtn?.addEventListener('click', () => setChapter(activeIdx + 1));
  speedBtn?.addEventListener('click', () => {
    speed = speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1;
    speedBtn.textContent = speed + '×';
  });
  tourProgressWrap?.addEventListener('click', (e) => {
    const rect = tourProgressWrap.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    elapsed = ratio * tourFrames[activeIdx].duration;
    if (tourProgressFill) tourProgressFill.style.width = (ratio * 100) + '%';
  });

  // ===== 3. Filtros de la galería de pantallas + Lightbox =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const screenCards = document.querySelectorAll('.screen-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      screenCards.forEach(card => {
        const show = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lbPhoneSlot = document.getElementById('lbPhoneSlot');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbPoints = document.getElementById('lbPoints');
  const lbClose = document.getElementById('lbClose');

  screenCards.forEach(card => {
    card.addEventListener('click', () => {
      if (!lightbox || !lbPhoneSlot) return;
      const frame = card.querySelector('.phone-frame');
      lbPhoneSlot.innerHTML = frame ? frame.outerHTML : '';
      lbTitle.textContent = card.dataset.title || '';
      lbDesc.textContent = card.dataset.desc || '';
      const pts = (card.dataset.points || '').split('|').filter(Boolean);
      lbPoints.innerHTML = pts.map((p, i) => `<li><b>${i + 1}.</b><span>${p}</span></li>`).join('');
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox?.classList.remove('open');
    document.body.style.overflow = '';
  }
  lbClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ===== 4. Simulador rápido de jugada =====
  const simTypeBtns = document.querySelectorAll('[data-sim-type]');
  const simNumber = document.getElementById('simNumber');
  const simAmount = document.getElementById('simAmount');
  const simAddBtn = document.getElementById('simAddBtn');
  const simSampleBtn = document.getElementById('simSampleBtn');
  const simClearBtn = document.getElementById('simClearBtn');
  const simCopyBtn = document.getElementById('simCopyBtn');
  const simOutput = document.getElementById('simOutput');
  const simTotalEl = document.getElementById('simTotal');

  let simType = 'fijo';
  const simLines = [];

  simTypeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      simType = btn.dataset.simType;
      simTypeBtns.forEach(b => b.classList.toggle('active', b === btn));
      if (simNumber) {
        simNumber.placeholder = simType === 'centena' ? 'Ej: 123' : simType === 'parle' ? 'Ej: 1234' : 'Ej: 44';
        simNumber.maxLength = simType === 'centena' ? 3 : simType === 'parle' ? 4 : 2;
        simNumber.value = simNumber.value.slice(0, simNumber.maxLength);
      }
    });
  });

  function renderSim() {
    if (!simOutput || !simTotalEl) return;
    if (simLines.length === 0) {
      simOutput.value = '';
      simTotalEl.textContent = '$0.00';
      return;
    }
    const total = simLines.reduce((acc, item) => acc + item.amt, 0);
    const totalTxt = Number.isInteger(total) ? String(total) : total.toFixed(2);
    simOutput.value = simLines.map(i => i.line).join('\n') + `\n\nTotal ${totalTxt}`;
    simTotalEl.textContent = '$' + total.toFixed(2);
  }

  simAddBtn?.addEventListener('click', () => {
    const rawNum = (simNumber?.value || '').replace(/\D/g, '');
    const amt = parseFloat((simAmount?.value || '').replace(',', '.'));
    if (!rawNum || !amt || amt <= 0) return;
    const amtStr = Number.isInteger(amt) ? String(amt) : amt.toFixed(2);
    let line = '';
    if (simType === 'fijo') line = `${rawNum.padStart(2, '0').slice(-2)} fijo ${amtStr}`;
    if (simType === 'corrido') line = `${rawNum.padStart(2, '0').slice(-2)} corrido ${amtStr}`;
    if (simType === 'centena') line = `${rawNum.padStart(3, '0').slice(-3)} centena ${amtStr}`;
    if (simType === 'parle') {
      const p = rawNum.padStart(4, '0').slice(-4);
      line = `${p.slice(0, 2)}-${p.slice(2, 4)} parle ${amtStr}`;
    }
    simLines.push({ line, amt });
    if (simNumber) simNumber.value = '';
    renderSim();
  });

  simSampleBtn?.addEventListener('click', () => {
    simLines.length = 0;
    simLines.push(
      { line: '44 fijo 5', amt: 5 },
      { line: '44 corrido 3', amt: 3 },
      { line: '12-34 parle 2', amt: 2 },
      { line: '123 centena 1', amt: 1 }
    );
    renderSim();
  });

  simClearBtn?.addEventListener('click', () => {
    simLines.length = 0;
    renderSim();
  });

  simCopyBtn?.addEventListener('click', async () => {
    if (!simOutput?.value) return;
    try {
      await navigator.clipboard.writeText(simOutput.value);
      const old = simCopyBtn.textContent;
      simCopyBtn.textContent = '✓ ¡Copiada!';
      setTimeout(() => { simCopyBtn.textContent = old; }, 1600);
    } catch {
      simOutput.select();
      document.execCommand('copy');
    }
  });

  // ===== 5. Animación suave al hacer scroll =====
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }
})();
