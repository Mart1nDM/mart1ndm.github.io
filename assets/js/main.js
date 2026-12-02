/* Portfolio · Martín Della Maggiora
   Tema claro/oscuro, menú mobile y aparición suave al scrollear. */
(function () {
  const root = document.documentElement;

  /* ---------- Tema ---------- */
  const btnTema = document.querySelector('.theme-toggle');
  const sistemaClaro = window.matchMedia('(prefers-color-scheme: light)');

  const leerTema = () => { try { return localStorage.getItem('tema'); } catch (e) { return null; } };
  const guardarTema = (t) => { try { localStorage.setItem('tema', t); } catch (e) { /* modo privado */ } };

  function aplicarTema(t) {
    root.dataset.theme = t;
    if (btnTema) {
      btnTema.setAttribute('aria-label', t === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    }
  }

  aplicarTema(root.dataset.theme || (sistemaClaro.matches ? 'light' : 'dark'));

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

  if (btnMenu && nav) {
    const setMenu = (abierto) => {
      nav.classList.toggle('is-open', abierto);
      btnMenu.setAttribute('aria-expanded', String(abierto));
      btnMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    };

    btnMenu.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        btnMenu.focus();
      }
    });
  }

  /* ---------- Formulario de contacto (Web3Forms) ----------
     La access_key de Web3Forms es pública por diseño. */
  const form = document.getElementById('form-contacto');

  if (form) {
    const WEB3FORMS_KEY = '3fb9c111-d00c-48b6-b32c-cc5f4d453747';
    const estado = document.getElementById('form-estado');
    const btn = document.getElementById('form-btn');
    const btnLabel = btn.querySelector('.btn-label');
    const campos = Array.from(form.querySelectorAll('[required]'));

    const mensajesError = {
      nombre: 'Contame cómo te llamás.',
      email: 'Poné un email válido así te puedo responder.',
      motivo: 'Elegí un motivo.',
      asunto: 'Sumá un asunto corto.',
      mensaje: 'Escribí tu mensaje.'
    };

    function validar(campo) {
      if (campo.tagName !== 'SELECT' && /^\s+$/.test(campo.value)) campo.value = ''; // solo espacios = vacío
      const ok = campo.checkValidity();
      const err = document.getElementById('err-' + campo.id);
      campo.setAttribute('aria-invalid', String(!ok));
      if (err) err.textContent = ok ? '' : mensajesError[campo.name];
      return ok;
    }

    function setEstado(tipo, texto) {
      estado.className = 'form-estado' + (tipo ? ' is-' + tipo : '');
      estado.textContent = texto;
    }

    // Revalida en vivo los campos que ya marcamos con error
    form.addEventListener('input', (e) => {
      if (e.target.getAttribute('aria-invalid') === 'true') validar(e.target);
    });
    form.addEventListener('change', (e) => {
      if (e.target.getAttribute('aria-invalid') === 'true') validar(e.target);
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const invalidos = campos.filter((c) => !validar(c));
      if (invalidos.length) {
        setEstado('error', '> Revisá los campos marcados.');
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
        Motivo: motivo
      };

      btn.disabled = true;
      btnLabel.textContent = 'Enviando…';
      setEstado('', '> Enviando mensaje…');

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        const json = await res.json().catch(() => ({}));

        if (res.ok && json.success !== false) {
          setEstado('ok', '> ¡Listo! Tu mensaje llegó. Te respondo lo antes posible.');
          form.reset();
          campos.forEach((c) => c.removeAttribute('aria-invalid'));
        } else {
          setEstado('error', '> No se pudo enviar. Probá de nuevo en un rato o escribime por mail.');
        }
      } catch (err) {
        setEstado('error', '> Parece que no hay conexión. Revisá internet y probá de nuevo.');
      } finally {
        btn.disabled = false;
        btnLabel.textContent = 'Enviar mensaje';
      }
    });
  }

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
