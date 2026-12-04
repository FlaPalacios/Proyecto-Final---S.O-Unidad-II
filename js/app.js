(function () {
  'use strict';

  var ALGOS = DATOS.algoritmos;
  var OPT = ALGOS.filter(function (a) { return a.corto === ALGOS[1].corto; })[0];
  var NPASOS = 30;

  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function reiniciarAnim(e, cls) {
    e.classList.remove(cls);
    void e.offsetWidth;
    e.classList.add(cls);
  }

  /* ---------- portada ---------- */
  var pista = $('sliderPista');
  ALGOS.forEach(function (a) {
    var card = el('div', 'slider-card');
    card.appendChild(el('h3', null, a.nombre));
    card.appendChild(el('p', null, a.criterio + '.'));
    var dl = el('dl');
    dl.appendChild(el('dt', null, 'Dato que usa'));
    dl.appendChild(el('dd', null, a.dato));
    dl.appendChild(el('dt', null, 'Punto débil'));
    dl.appendChild(el('dd', null, a.debil));
    card.appendChild(dl);
    pista.appendChild(card);
  });
  $('sliderNext').addEventListener('click', function () {
    pista.scrollBy({ left: 300, behavior: 'smooth' });
  });
  $('sliderPrev').addEventListener('click', function () {
    pista.scrollBy({ left: -300, behavior: 'smooth' });
  });
  $('btnEntrar').addEventListener('click', function () {
    $('landing').hidden = true;
    $('appView').hidden = false;
  });
  $('btnPortada').addEventListener('click', function () {
    parar();
    $('appView').hidden = true;
    $('landing').hidden = false;
  });

  var estado = { a: 0, s: 0, jugando: false, timer: null };

  /* ---------- construccion inicial ---------- */
  var lista = $('lista');
  ALGOS.forEach(function (a, i) {
    var b = el('button', 'item');
    b.type = 'button';
    b.appendChild(el('span', 'n', String(a.n)));
    b.appendChild(el('span', 'nom', a.nombre.replace(/ \(.*\)$/, '')));
    b.addEventListener('click', function () { elegir(i); });
    lista.appendChild(b);
  });

  var marcosEl = $('marcos');
  var cards = [];
  for (var i = 0; i < 3; i++) {
    var c = el('div', 'marco vacio');
    c.appendChild(el('span', 'etq', 'Marco ' + (i + 1)));
    c.appendChild(el('span', 'num', 'libre'));
    c.appendChild(el('span', 'pie', ''));
    marcosEl.appendChild(c);
    cards.push(c);
  }

  var cintaEl = $('cinta');
  var fichas = [];
  var grupos = [];

  function construirCinta() {
    var a = ALGOS[estado.a];
    cintaEl.innerHTML = '';
    fichas = [];
    grupos = [];
    a.bloques.forEach(function (b) {
      var g = el('div', 'grupo-b');
      var h = el('h5');
      var bb = el('b', null, 'B' + b.n);
      h.appendChild(bb);
      h.appendChild(document.createTextNode(b.nombre));
      g.appendChild(h);
      var fs = el('div', 'fichas');
      for (var p = b.desde; p <= b.hasta; p++) {
        var paso = a.pasos[p - 1];
        var f = el('div', 'ficha');
        var r = el('span', 'r', paso.ref);
        if (paso.w) { r.appendChild(el('sup', null, 'w')); }
        f.appendChild(r);
        f.appendChild(el('span', 'p', String(p)));
        fs.appendChild(f);
        fichas.push(f);
      }
      g.appendChild(fs);
      cintaEl.appendChild(g);
      grupos.push(g);
    });
  }

  /* ---------- dibujo de un estado ---------- */
  function marcosEn(s) {
    return s === 0 ? [null, null, null] : ALGOS[estado.a].pasos[s - 1].marcos;
  }

  function contar(s) {
    var f = 0, k;
    var pasos = ALGOS[estado.a].pasos;
    for (k = 0; k < s; k++) if (pasos[k].fallo) f++;
    return { fallos: f, aciertos: s - f };
  }

  var ultimos = { fallos: 0, aciertos: 0 };

  function poner(id, valor, anim) {
    var e = $(id);
    if (e.textContent !== String(valor)) {
      e.textContent = valor;
      if (anim) reiniciarAnim(e, 'sube');
    }
  }

  // animar = true cuando se avanza exactamente un paso
  function dibujar(animar) {
    var a = ALGOS[estado.a];
    var s = estado.s;
    var paso = s > 0 ? a.pasos[s - 1] : null;
    var antes = animar && s > 1 ? a.pasos[s - 2].marcos : marcosEn(Math.max(s - 1, 0));
    var ahora = marcosEn(s);

    // marcos
    cards.forEach(function (c, i) {
      var num = c.querySelector('.num');
      var pie = c.querySelector('.pie');
      var fant = c.querySelector('.fantasma');
      if (fant) c.removeChild(fant);
      c.classList.remove('entra', 'hit');
      num.classList.remove('anim');
      var v = ahora[i];
      if (v == null) {
        c.classList.add('vacio');
        num.textContent = 'libre';
        pie.textContent = '';
        return;
      }
      c.classList.remove('vacio');
      num.textContent = v;
      pie.textContent = '';
      if (!paso) return;
      if (paso.fallo && paso.marco_nuevo === i) {
        c.classList.add('entra');
        pie.textContent = 'Entra la página ' + v;
        if (animar) {
          reiniciarAnim(num, 'anim');
          if (paso.sale != null) {
            var g = el('span', 'fantasma', paso.sale);
            c.appendChild(g);
          }
        }
      } else if (!paso.fallo && v === paso.ref) {
        c.classList.add('hit');
        pie.textContent = 'Acierto';
        if (animar) reiniciarAnim(c, 'hit');
      }
    });

    // pedida
    var pe = $('pedida');
    pe.classList.remove('fallo', 'acierto');
    if (!paso) {
      $('pedidaValor').textContent = '-';
      $('pedidaEstado').textContent = 'En espera';
    } else {
      $('pedidaValor').textContent = paso.ref + (paso.w ? 'w' : '');
      var det;
      if (!paso.fallo) det = 'Acierto';
      else if (paso.sale != null) det = 'Fallo, sale la ' + paso.sale;
      else det = 'Fallo, marco libre';
      $('pedidaEstado').textContent = det;
      pe.classList.add(paso.fallo ? 'fallo' : 'acierto');
    }
    if (animar && paso) reiniciarAnim(pe, 'cae');
    else pe.classList.remove('cae');

    // marcador
    var n = contar(s);
    poner('cPaso', s, animar);
    poner('cFallos', n.fallos, animar && n.fallos !== ultimos.fallos);
    poner('cAciertos', n.aciertos, animar && n.aciertos !== ultimos.aciertos);
    poner('cTasa', s === 0 ? '0 %' : Math.round(n.fallos * 100 / s) + ' %', false);
    ultimos = n;

    // cinta
    fichas.forEach(function (f, k) {
      f.className = 'ficha';
      if (k < s) f.classList.add(a.pasos[k].fallo ? 'f' : 'a');
      if (k === s - 1) f.classList.add('ahora');
    });
    var bloqueActual = paso ? paso.bloque : 0;
    grupos.forEach(function (g, k) { g.classList.toggle('activo', k + 1 === bloqueActual); });

    // texto
    var t = $('texto');
    t.className = 'texto' + (paso ? (paso.fallo ? ' fallo' : ' acierto') : '');
    t.innerHTML = '';
    if (!paso) {
      var ini = el('span', 'inicio',
        'Cadena de 30 referencias con 3 marcos, dividida en seis bloques de cinco pasos. Pulsa Reproducir o la flecha derecha para comenzar.');
      t.appendChild(ini);
    } else {
      var m = paso.texto;
      t.appendChild(el('b', null, 'Paso ' + paso.paso + '.'));
      t.appendChild(document.createTextNode(' ' + m));
      if (animar) reiniciarAnim(t, 'cambia');
    }

    // resumen de bloque
    var r = $('resumen');
    if (paso && s % 5 === 0) {
      var b = a.bloques[paso.bloque - 1];
      var mio = a.porBloque[paso.bloque - 1];
      var op = OPT.porBloque[paso.bloque - 1];
      var prom = ALGOS.reduce(function (acc, x) { return acc + x.porBloque[paso.bloque - 1]; }, 0) / ALGOS.length;
      r.innerHTML = '';
      var izq = el('div');
      izq.appendChild(el('span', 'tit', 'Bloque ' + b.n + ' cerrado · ' + b.nombre));
      izq.appendChild(el('p', null, b.resumen.replace(/^Resumen del bloque \d+: /, '')));
      var mini = el('div', 'mini');
      [['yo', a.corto, mio], ['opt', 'Óptimo', op], ['prom', 'Promedio', prom]].forEach(function (x) {
        var fila = el('div', 'fila-m ' + x[0]);
        fila.appendChild(el('span', null, x[1].length > 11 ? x[1].slice(0, 10) + '.' : x[1]));
        var bar = el('div', 'bar');
        var i = el('i');
        bar.appendChild(i);
        fila.appendChild(bar);
        fila.appendChild(el('b', null, (Math.round(x[2] * 10) / 10).toString().replace('.', ',')));
        mini.appendChild(fila);
        setTimeout(function () { i.style.width = Math.min(100, x[2] / 5 * 100) + '%'; }, 40);
      });
      r.appendChild(izq);
      r.appendChild(mini);
      r.hidden = false;
    } else {
      r.hidden = true;
    }

    // controles
    var pr = $('progreso');
    pr.firstElementChild.style.width = (s / NPASOS * 100) + '%';
    pr.setAttribute('aria-valuenow', s);
    $('bAnt').disabled = s === 0;
    $('bSig').disabled = s === NPASOS;
    $('bBloqueAnt').disabled = s === 0;
    $('bBloqueSig').disabled = s === NPASOS;
    $('bPlay').textContent = estado.jugando ? 'Pausar' : (s === NPASOS ? 'Repetir' : 'Reproducir');
  }

  /* ---------- navegacion ---------- */
  function ir(s, animar) {
    estado.s = Math.max(0, Math.min(NPASOS, s));
    dibujar(!!animar);
  }
  function siguiente() { if (estado.s < NPASOS) ir(estado.s + 1, true); }
  function anterior() { if (estado.s > 0) ir(estado.s - 1, false); }
  function bloqueSig() { ir(Math.floor(estado.s / 5) * 5 + 5, false); }
  function bloqueAnt() { ir(estado.s % 5 === 0 ? estado.s - 5 : Math.floor(estado.s / 5) * 5, false); }

  function parar() {
    estado.jugando = false;
    clearTimeout(estado.timer);
    $('bPlay').textContent = estado.s === NPASOS ? 'Repetir' : 'Reproducir';
  }
  function tick() {
    if (!estado.jugando) return;
    if (estado.s >= NPASOS) { parar(); return; }
    siguiente();
    if (estado.s >= NPASOS) { parar(); return; }
    if ($('pausaBloque').checked && estado.s % 5 === 0) { parar(); return; }
    estado.timer = setTimeout(tick, +$('velocidad').value);
  }
  function reproducir() {
    if (estado.jugando) { parar(); return; }
    if (estado.s >= NPASOS) ir(0, false);
    estado.jugando = true;
    $('bPlay').textContent = 'Pausar';
    estado.timer = setTimeout(tick, estado.s === 0 ? 500 : 250);
  }

  function elegir(i) {
    parar();
    estado.a = i;
    estado.s = 0;
    ultimos = { fallos: 0, aciertos: 0 };
    var a = ALGOS[i];
    $('numAlgo').textContent = 'Algoritmo ' + a.n + ' de 12';
    $('nombreAlgo').textContent = a.nombre;
    $('criterio').textContent = a.criterio + '.';
    Array.prototype.forEach.call(lista.children, function (b, k) { b.classList.toggle('activo', k === i); });
    var act = lista.children[i];
    if (act.scrollIntoView) act.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    construirCinta();
    dibujar(false);
  }

  /* ---------- paneles ---------- */
  var ultimoFoco = null;
  function abrirPanel(titulo, parrafos, extra) {
    ultimoFoco = document.activeElement;
    $('panelTitulo').textContent = titulo;
    var cu = $('panelCuerpo');
    cu.innerHTML = '';
    parrafos.forEach(function (p) { cu.appendChild(el('p', null, p)); });
    if (extra) cu.appendChild(extra);
    $('velo').hidden = false;
    $('cerrarPanel').focus();
  }
  function cerrarPanel() {
    $('velo').hidden = true;
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  $('btnQue').addEventListener('click', function () {
    var a = ALGOS[estado.a];
    var d = el('div', 'datos');
    [['Criterio', a.criterio], ['Dato que usa', a.dato], ['Punto débil', a.debil]].forEach(function (x) {
      var c = el('div');
      c.appendChild(el('span', null, x[0]));
      c.appendChild(document.createTextNode(x[1]));
      d.appendChild(c);
    });
    abrirPanel(a.nombre + ': qué hace', a.que_hace, d);
  });
  $('btnLectura').addEventListener('click', function () {
    var a = ALGOS[estado.a];
    abrirPanel(a.nombre + ': lectura del algoritmo', a.lectura);
  });
  $('cerrarPanel').addEventListener('click', cerrarPanel);
  $('velo').addEventListener('click', function (e) { if (e.target === $('velo')) cerrarPanel(); });

  /* ---------- comparacion ---------- */
  var METRICAS = {
    fallos: { etq: 'Fallos totales', mejorAlto: false, val: function (a) { return a.total.fallos; }, fmt: function (v) { return String(v); } },
    aciertos: { etq: 'Aciertos totales', mejorAlto: true, val: function (a) { return a.total.aciertos; }, fmt: function (v) { return String(v); } },
    tasa: { etq: 'Tasa de fallos', mejorAlto: false, val: function (a) { return parseFloat(a.total.tasa.replace(',', '.')); }, fmt: function (v) { return v.toFixed(1).replace('.', ',') + ' %'; } },
    escrituras: { etq: 'Escrituras a disco', mejorAlto: false, val: function (a) { return a.total.escrituras; }, fmt: function (v) { return String(v); } }
  };
  var comp = { metrica: 'fallos', vertical: false, sel: ALGOS.map(function () { return true; }) };

  var compAlgosEl = $('compAlgos');
  ALGOS.forEach(function (a, i) {
    var lab = el('label', 'comp-chk');
    var chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.checked = true;
    chk.addEventListener('change', function () {
      comp.sel[i] = chk.checked;
      $('compTodos').checked = comp.sel.every(Boolean);
      construirComparacion();
    });
    lab.appendChild(chk);
    lab.appendChild(el('span', null, a.nombre.replace(/ \(.*\)$/, '')));
    compAlgosEl.appendChild(lab);
  });
  $('compTodos').addEventListener('change', function (e) {
    var on = e.target.checked;
    comp.sel = comp.sel.map(function () { return on; });
    Array.prototype.forEach.call(compAlgosEl.querySelectorAll('input'), function (c) { c.checked = on; });
    construirComparacion();
  });
  $('compMetrica').addEventListener('change', function (e) {
    comp.metrica = e.target.value;
    construirComparacion();
  });
  $('compOrient').addEventListener('click', function () {
    comp.vertical = !comp.vertical;
    $('compOrient').textContent = comp.vertical ? 'Gráfico horizontal' : 'Gráfico vertical';
    $('compOrient').setAttribute('aria-pressed', String(comp.vertical));
    $('barras').classList.toggle('vertical', comp.vertical);
    $('compGrid').classList.toggle('comp-grid--vert', comp.vertical);
    animarBarras();
  });

  function animarBarras() {
    Array.prototype.forEach.call(document.querySelectorAll('.barra i'), function (i) {
      if (comp.vertical) { i.style.width = ''; i.style.height = i.dataset.w; }
      else { i.style.height = ''; i.style.width = i.dataset.w; }
    });
  }

  function construirComparacion() {
    var m = METRICAS[comp.metrica];
    var seleccionados = ALGOS.filter(function (a, i) { return comp.sel[i]; });
    if (!seleccionados.length) seleccionados = ALGOS.slice();
    var orden = seleccionados.slice().sort(function (x, y) {
      return (m.mejorAlto ? m.val(y) - m.val(x) : m.val(x) - m.val(y)) || x.n - y.n;
    });
    var max = Math.max.apply(null, seleccionados.map(m.val));

    $('compTituloBarras').textContent = m.etq + ' (3 marcos, 30 pasos)';

    var barras = $('barras');
    barras.innerHTML = '';
    orden.forEach(function (a) {
      var b = el('button', 'barra' + (a === OPT ? ' opt' : ''));
      b.type = 'button';
      b.title = a.total.aciertos + ' aciertos · tasa de fallos ' + a.total.tasa;
      b.appendChild(el('span', 'nom', a.nombre.replace(/ \(.*\)$/, '')));
      var c = el('div', 'carril');
      var i = el('i');
      c.appendChild(i);
      b.appendChild(c);
      b.appendChild(el('b', null, m.fmt(m.val(a))));
      b.addEventListener('click', function () { cerrarComparacion(); elegir(ALGOS.indexOf(a)); });
      barras.appendChild(b);
      i.dataset.w = (max ? m.val(a) / max * 100 : 0) + '%';
    });

    var calor = $('calor');
    calor.innerHTML = '';
    calor.appendChild(el('span', 'h', ''));
    for (var k = 1; k <= 6; k++) calor.appendChild(el('span', 'h', 'B' + k));
    calor.appendChild(el('span', 'h', 'Total'));
    orden.forEach(function (a) {
      var n = el('button', 'nom', a.nombre.replace(/ \(.*\)$/, ''));
      n.type = 'button';
      n.addEventListener('click', function () { cerrarComparacion(); elegir(ALGOS.indexOf(a)); });
      calor.appendChild(n);
      a.porBloque.forEach(function (v) {
        var c = el('span', 'c', String(v));
        var t = v / 5;
        c.style.background = 'rgb(' + Math.round(34 + t * (110 - 34)) + ',' + Math.round(33 + t * (108 - 33)) + ',' + Math.round(38 + t * (190 - 38)) + ')';
        c.style.color = t > .35 ? '#fff' : '#a4a2b4';
        calor.appendChild(c);
      });
      calor.appendChild(el('span', 'tot', String(a.total.fallos)));
    });

    var mejor = orden[0], peor = orden[orden.length - 1];
    var prom = seleccionados.reduce(function (acc, a) { return acc + m.val(a); }, 0) / seleccionados.length;
    var kpis = $('compKpis');
    kpis.innerHTML = '';
    [
      ['Mejor', mejor.nombre.replace(/ \(.*\)$/, '') + ' · ' + m.fmt(m.val(mejor))],
      ['Peor', peor.nombre.replace(/ \(.*\)$/, '') + ' · ' + m.fmt(m.val(peor))],
      ['Promedio del grupo', m.fmt(prom)],
      ['Algoritmos comparados', String(seleccionados.length) + ' de 12']
    ].forEach(function (x) {
      var c = el('div', 'comp-kpi');
      c.appendChild(el('span', 'et', x[0]));
      c.appendChild(el('span', 'va', x[1]));
      kpis.appendChild(c);
    });

    if (!$('comparacion').hidden) animarBarras();
  }
  function abrirComparacion() {
    parar();
    $('comparacion').hidden = false;
    setTimeout(animarBarras, 30);
  }
  function cerrarComparacion() {
    $('comparacion').hidden = true;
    Array.prototype.forEach.call(document.querySelectorAll('.barra i'), function (i) { i.style.width = '0'; i.style.height = '0'; });
  }
  $('btnComparar').addEventListener('click', abrirComparacion);
  $('cerrarComp').addEventListener('click', cerrarComparacion);
  $('toggleCalor').addEventListener('click', function () {
    var mostrar = $('seccionCalor').hidden;
    $('seccionCalor').hidden = !mostrar;
    this.textContent = mostrar ? 'Ocultar fallos por bloque' : 'Mostrar fallos por bloque';
    this.setAttribute('aria-expanded', String(mostrar));
    $('compGrid').classList.toggle('comp-grid--full', !mostrar);
  });

  /* ---------- controles ---------- */
  $('bSig').addEventListener('click', function () { parar(); siguiente(); });
  $('bAnt').addEventListener('click', function () { parar(); anterior(); });
  $('bBloqueSig').addEventListener('click', function () { parar(); bloqueSig(); });
  $('bBloqueAnt').addEventListener('click', function () { parar(); bloqueAnt(); });
  $('bPlay').addEventListener('click', reproducir);
  $('bReiniciar').addEventListener('click', function () { parar(); ir(0, false); });
  $('bPantalla').addEventListener('click', alternarPantalla);

  function alternarPantalla() {
    var d = document;
    if (!d.fullscreenElement) { if (d.documentElement.requestFullscreen) d.documentElement.requestFullscreen(); }
    else if (d.exitFullscreen) d.exitFullscreen();
  }

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'select' || tag === 'input') { if (e.key !== 'Escape') return; }
    if (e.key === 'Escape') {
      if (!$('velo').hidden) cerrarPanel();
      else if (!$('comparacion').hidden) cerrarComparacion();
      return;
    }
    if (!$('velo').hidden || !$('comparacion').hidden) {
      if (e.key.toLowerCase() === 'c' && !$('comparacion').hidden) cerrarComparacion();
      return;
    }
    var k = e.key;
    if (k === 'ArrowRight') { e.preventDefault(); parar(); siguiente(); }
    else if (k === 'ArrowLeft') { e.preventDefault(); parar(); anterior(); }
    else if (k === ' ') { e.preventDefault(); reproducir(); }
    else if (k === ']') { parar(); bloqueSig(); }
    else if (k === '[') { parar(); bloqueAnt(); }
    else if (k === 'ArrowDown') { e.preventDefault(); elegir((estado.a + 1) % ALGOS.length); }
    else if (k === 'ArrowUp') { e.preventDefault(); elegir((estado.a + ALGOS.length - 1) % ALGOS.length); }
    else if (k.toLowerCase() === 'c') abrirComparacion();
    else if (k.toLowerCase() === 'f') alternarPantalla();
  });

  construirComparacion();
  elegir(0);
})();
