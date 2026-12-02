/* Portfolio · Martín Della Maggiora
   Idiomas, tema claro/oscuro, menú mobile, formulario y aparición al scrollear. */
(function () {
  const root = document.documentElement;
  const DICT = window.I18N || { es: {} };
  const IDIOMAS = ['es', 'en', 'pt'];

  /* ---------- Idiomas ----------
     El español vive en el HTML; se guarda el original de cada elemento
     para poder volver a él. EN/PT salen de assets/js/i18n.js. */
  let idioma = IDIOMAS.includes(root.dataset.lang) ? root.dataset.lang : 'es';
  const originales = new Map();     // elemento -> innerHTML en español
  const originalesAttr = new Map(); // elemento -> { atributo: valor en español }
  const tituloOriginal = document.title;

  document.querySelectorAll('[data-i18n]').forEach((el) => originales.set(el, el.innerHTML));
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const attrs = {};
    el.dataset.i18nAttr.split(';').forEach((par) => {
      const nombre = par.split(':')[0].trim();
      attrs[nombre] = el.getAttribute(nombre);
    });
    originalesAttr.set(el, attrs);
  });

  // Texto armado por JS (formulario, botones): busca en el idioma actual y si no, en español
  function t(clave) {
    return (DICT[idioma] && DICT[idioma][clave]) || DICT.es[clave] || clave;
  }

  function traducir(clave, original) {
    if (idioma === 'es') return original;
    const v = DICT[idioma] && DICT[idioma][clave];
    return v !== undefined ? v : original;
  }

  const btnIdioma = document.querySelector('.lang-btn');
  const menuIdioma = document.getElementById('lang-menu');

  function aplicarIdioma(nuevo) {
    idioma = IDIOMAS.includes(nuevo) ? nuevo : 'es';
    root.lang = idioma;
    root.dataset.lang = idioma;

    originales.forEach((es, el) => { el.innerHTML = traducir(el.dataset.i18n, es); });
    originalesAttr.forEach((attrs, el) => {
      el.dataset.i18nAttr.split(';').forEach((par) => {
        const [nombre, clave] = par.split(':').map((s) => s.trim());
        el.setAttribute(nombre, traducir(clave, attrs[nombre]));
      });
    });
    document.title = idioma === 'es' ? tituloOriginal : traducir('meta.title', tituloOriginal);

    if (btnIdioma) {
      btnIdioma.querySelector('.lang-code').textContent = idioma.toUpperCase();
      btnIdioma.setAttribute('aria-label', t('js.lang.label'));
    }
    if (menuIdioma) {
      menuIdioma.querySelectorAll('[data-lang]').forEach((b) => {
        b.setAttribute('aria-current', String(b.dataset.lang === idioma));
      });
    }

    // Textos que dependen del estado
    actualizarAriaTema();
    actualizarAriaMenu();
    if (form) {
      campos.forEach((c) => { if (c.getAttribute('aria-invalid') === 'true') validar(c); });
      const estado = document.getElementById('form-estado');
      if (estado && estado.dataset.clave) estado.textContent = t(estado.dataset.clave);
    }

    root.classList.remove('i18n-pending');
  }

  function abrirMenuIdioma(abrir) {
    menuIdioma.hidden = !abrir;
    btnIdioma.setAttribute('aria-expanded', String(abrir));
  }

  if (btnIdioma && menuIdioma) {
    btnIdioma.addEventListener('click', () => {
      const abrir = menuIdioma.hidden;
      abrirMenuIdioma(abrir);
      if (abrir) {
        const actual = menuIdioma.querySelector(`[data-lang="${idioma}"]`);
        if (actual) actual.focus();
      }
    });

    menuIdioma.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lang]');
      if (!b) return;
      aplicarIdioma(b.dataset.lang);
      try { localStorage.setItem('idioma', idioma); } catch (err) { /* modo privado */ }
      // El link refleja el idioma (para compartir ?lang=en)
      try {
        const url = new URL(location.href);
        if (idioma === 'es') url.searchParams.delete('lang'); else url.searchParams.set('lang', idioma);
        history.replaceState(null, '', url);
      } catch (err) { /* nada */ }
      abrirMenuIdioma(false);
      btnIdioma.focus();
    });

    // Flechas arriba/abajo dentro del menú
    menuIdioma.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      const opciones = Array.from(menuIdioma.querySelectorAll('[data-lang]'));
      const i = opciones.indexOf(document.activeElement);
      const sig = e.key === 'ArrowDown' ? (i + 1) % opciones.length : (i - 1 + opciones.length) % opciones.length;
      opciones[sig].focus();
    });

    document.addEventListener('click', (e) => {
      if (!menuIdioma.hidden && !e.target.closest('.lang')) abrirMenuIdioma(false);
    });
    document.querySelector('.lang').addEventListener('focusout', (e) => {
      if (!menuIdioma.hidden && !e.currentTarget.contains(e.relatedTarget)) abrirMenuIdioma(false);
    });
  }

  /* ---------- Tema ---------- */
  const btnTema = document.querySelector('.theme-toggle');
  const sistemaClaro = window.matchMedia('(prefers-color-scheme: light)');

  const leerTema = () => { try { return localStorage.getItem('tema'); } catch (e) { return null; } };
  const guardarTema = (v) => { try { localStorage.setItem('tema', v); } catch (e) { /* modo privado */ } };

  function actualizarAriaTema() {
    if (btnTema) btnTema.setAttribute('aria-label', t(root.dataset.theme === 'dark' ? 'js.theme.toLight' : 'js.theme.toDark'));
  }

  function aplicarTema(v) {
    root.dataset.theme = v;
    actualizarAriaTema();
  }

  if (btnTema) {
    btnTema.addEventListener('click', () => {
      const nuevo = root.dataset.theme === 'dark' ? 'light' : 'dark';
      aplicarTema(nuevo);
      guardarTema(nuevo);
    });
  }

  // Si nunca eligió tema a mano, seguimos al sistema
  sistemaClaro.addEventListener('change', (e) => {
    if (!leerTema()) aplicarTema(e.matches ? 'light' : 'dark');
  });

  /* ---------- Menú mobile ---------- */
  const btnMenu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('menu');

  function actualizarAriaMenu() {
    if (btnMenu && nav) btnMenu.setAttribute('aria-label', t(nav.classList.contains('is-open') ? 'js.menu.close' : 'js.menu.open'));
  }

  function setMenu(abierto) {
    nav.classList.toggle('is-open', abierto);
    btnMenu.setAttribute('aria-expanded', String(abierto));
    actualizarAriaMenu();
  }

  if (btnMenu && nav) {
    btnMenu.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  }

  // Escape cierra lo que esté abierto
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (menuIdioma && !menuIdioma.hidden) { abrirMenuIdioma(false); btnIdioma.focus(); return; }
    if (nav && nav.classList.contains('is-open')) { setMenu(false); btnMenu.focus(); }
  });

  /* ---------- Formulario de contacto (Web3Forms) ----------
     La access_key de Web3Forms es pública por diseño. */
  const form = document.getElementById('form-contacto');
  const campos = form ? Array.from(form.querySelectorAll('[required]')) : [];

  function validar(campo) {
    if (campo.tagName !== 'SELECT' && /^\s+$/.test(campo.value)) campo.value = ''; // solo espacios = vacío
    const ok = campo.checkValidity();
    const err = document.getElementById('err-' + campo.id);
    campo.setAttribute('aria-invalid', String(!ok));
    if (err) err.textContent = ok ? '' : t('js.form.err.' + campo.name);
    return ok;
  }

  if (form) {
    const WEB3FORMS_KEY = '3fb9c111-d00c-48b6-b32c-cc5f4d453747';
    const estado = document.getElementById('form-estado');
    const btn = document.getElementById('form-btn');
    const btnLabel = btn.querySelector('.btn-label');

    const setEstado = (tipo, clave) => {
      estado.className = 'form-estado' + (tipo ? ' is-' + tipo : '');
      estado.dataset.clave = clave;
      estado.textContent = t(clave);
    };

    // Revalida en vivo los campos que ya marcamos con error
    ['input', 'change'].forEach((ev) => form.addEventListener(ev, (e) => {
      if (e.target.getAttribute('aria-invalid') === 'true') validar(e.target);
    }));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const invalidos = campos.filter((c) => !validar(c));
      if (invalidos.length) {
        setEstado('error', 'js.form.review');
        invalidos[0].focus();
        return;
      }

      const datos = new FormData(form);
      if (datos.get('botcheck')) return; // bot

      const motivo = datos.get('motivo');
      const payload = {
        access_key: WEB3FORMS_KEY,
        from_name: 'Portfolio MDM',
        name: datos.get('nombre').trim(),
        email: datos.get('email').trim(),
        subject: `Portfolio [${motivo}]: ${datos.get('asunto').trim()}`,
        message: datos.get('mensaje').trim(),
        Motivo: motivo,
        Idioma: idioma.toUpperCase()
      };

      btn.disabled = true;
      btnLabel.textContent = t('js.form.sendingBtn');
      setEstado('', 'js.form.sending');

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        const json = await res.json().catch(() => ({}));

        if (res.ok && json.success !== false) {
          setEstado('ok', 'js.form.ok');
          form.reset();
          campos.forEach((c) => c.removeAttribute('aria-invalid'));
        } else {
          setEstado('error', 'js.form.error');
        }
      } catch (err) {
        setEstado('error', 'js.form.offline');
      } finally {
        btn.disabled = false;
        btnLabel.innerHTML = traducir('f.send', originales.get(btnLabel));
      }
    });
  }

  /* ---------- Arranque ---------- */
  aplicarTema(root.dataset.theme || (sistemaClaro.matches ? 'light' : 'dark'));
  aplicarIdioma(idioma);

  /* ---------- Aparición al scrollear ---------- */
  const items = document.querySelectorAll('.reveal');
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (sinMovimiento || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  }
})();
