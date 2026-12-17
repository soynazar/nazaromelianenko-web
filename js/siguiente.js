/*
  Bloque «Если хотите продолжить»: tres tarjetas con los siguientes pasos.
  Uso: <div data-siguiente data-opciones="clases,libro,diagnostika" data-origen="sobre-mi"></div>
  - data-opciones: orden de preferencia; se muestran las tres primeras que no se excluyan.
  - data-excluir: producto de la página actual (no se muestra).
  - data-excluir-url="p": excluye el producto indicado en ese parámetro de la URL (páginas de opiniones).
  - data-compacto: versión más ligera para páginas estrechas (formularios, agradecimientos).
  - data-origen: se añade a los enlaces como utm_medium para medir de dónde llegan los clics.
  Los colores y fuentes toman las variables de la web; en las páginas sin styles.css usan sus equivalentes.
*/
(function () {
  var TARJETAS = {
    diagnostika: {
      href: '/ru/diagnostika.html',
      eyebrow: 'Диагностика речи · 59 €',
      titulo: 'Персональный разбор вашего испанского',
      texto: 'По аудиозаписи – с детальным отчётом для устранения системных ошибок.'
    },
    libro: {
      href: '/book.html',
      eyebrow: 'Книга',
      titulo: '«По ту сторону правил»',
      texto: 'Как устроен испанский и почему наши ошибки закономерны – логика, которую я использую на консультациях.',
      portada: '/images/kniga-cover.jpg'
    },
    materiales: {
      href: '/ru/materiales.html',
      eyebrow: 'Авторские материалы · от 0 €',
      titulo: 'PDF-материалы и шпаргалки',
      texto: 'Материалы по темам, которые чаще всего вызывают трудности, – для самостоятельной работы в своём темпе.'
    },
    clases: {
      href: '/ru/reserva.html',
      eyebrow: 'Индивидуальные занятия',
      titulo: 'Индивидуальные консультации',
      texto: 'Онлайн, с опорой на метод из книги: разбираем ваши ошибки и выстраиваем логику языка.'
    }
  };

  // Producto de una opinión (parámetro p) → tarjeta que no tiene sentido ofrecer.
  var DE_OPINION = {
    libro: 'libro', prologo: 'libro', diagnostica: 'diagnostika', clases: 'clases',
    material: 'materiales', praktikum: 'materiales', katalanskiy: 'materiales', cuadernos: 'materiales'
  };

  var CSS =
    '.sg{max-width:1100px;margin:0 auto 6rem;padding:0 32px;box-sizing:border-box}' +
    '.sg-head{border-top:1px solid var(--line,rgba(43,39,35,.15));padding-top:4rem;margin-bottom:2.5rem;text-align:center}' +
    '.sg-h{font-family:var(--font-header,"Cormorant Garamond",Garamond,serif);font-size:1.8rem;font-weight:400;color:var(--color-charcoal,#2B2723);margin:0;line-height:1.2}' +
    '.sg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:2rem}' +
    '.sg-card{position:relative;display:flex;flex-direction:column;background:#fff;border:1px solid var(--line,rgba(43,39,35,.15));border-radius:var(--radius,8px);padding:2.5rem;color:var(--color-charcoal,#2B2723);text-decoration:none;box-sizing:border-box}' +
    '.sg-eye{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--color-terracotta,#BF653F);font-weight:600;margin-bottom:1rem}' +
    '.sg-tit{font-family:var(--font-header,"Cormorant Garamond",Garamond,serif);font-size:1.5rem;margin-bottom:.75rem;line-height:1.25}' +
    '.sg-txt{font-size:.95rem;color:var(--muted,#6A6159);line-height:1.6;flex-grow:1}' +
    '.sg-mas{margin-top:1.5rem;font-size:.9rem;color:var(--color-terracotta,#BF653F)}' +
    '.sg-con-portada .sg-tit{padding-right:80px}' +
    '.sg-portada{position:absolute;top:1.6rem;right:1.8rem;width:64px;perspective:900px}' +
    '.sg-portada img{display:block;width:100%;height:auto;border-radius:2px 4px 4px 2px;transform:rotateY(-22deg) rotateX(3deg);box-shadow:0 14px 26px -10px rgba(40,28,18,.45),0 5px 10px -6px rgba(40,28,18,.3)}' +
    '.sg-compacto{margin:2.5rem 0 0;padding:0;max-width:none}' +
    '.sg-compacto .sg-head{padding-top:2rem;margin-bottom:1.5rem;border-top:0}' +
    '.sg-compacto .sg-h{font-size:1.5rem}' +
    '.sg-compacto .sg-grid{grid-template-columns:1fr;gap:1rem}' +
    '.sg-compacto .sg-card{padding:1.5rem 1.6rem}' +
    '.sg-compacto .sg-eye{margin-bottom:.6rem}' +
    '.sg-compacto .sg-tit{font-size:1.25rem;margin-bottom:.4rem}' +
    '.sg-compacto .sg-txt{font-size:.88rem}' +
    '.sg-compacto .sg-mas{margin-top:.9rem}' +
    '.sg-compacto .sg-portada{top:1.3rem;right:1.4rem;width:48px}' +
    '.sg-compacto .sg-con-portada .sg-tit,.sg-compacto .sg-con-portada .sg-txt{padding-right:62px}';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function enlace(href, origen) {
    if (!origen) return href;
    return href + (href.indexOf('?') < 0 ? '?' : '&') +
      'utm_source=web&utm_medium=' + encodeURIComponent(origen) + '&utm_campaign=siguiente';
  }

  function tarjeta(t, origen) {
    var portada = t.portada
      ? '<span class="sg-portada" aria-hidden="true"><img src="' + t.portada + '" width="900" height="1481" alt="" loading="lazy"></span>'
      : '';
    return '<a class="sg-card' + (t.portada ? ' sg-con-portada' : '') + '" href="' + esc(enlace(t.href, origen)) + '">' +
      portada +
      '<span class="sg-eye">' + esc(t.eyebrow) + '</span>' +
      '<span class="sg-tit">' + esc(t.titulo) + '</span>' +
      '<span class="sg-txt">' + esc(t.texto) + '</span>' +
      '<span class="sg-mas">Подробнее →</span></a>';
  }

  function montar(el) {
    var opciones = (el.getAttribute('data-opciones') || 'diagnostika,libro,materiales,clases')
      .split(',').map(function (s) { return s.trim(); });
    var excluir = (el.getAttribute('data-excluir') || '').split(',').map(function (s) { return s.trim(); });
    var param = el.getAttribute('data-excluir-url');
    if (param) {
      var m = new RegExp('[?&]' + param + '=([^&#]*)').exec(location.search);
      var p = m ? decodeURIComponent(m[1]) : (el.getAttribute('data-defecto') || '');
      if (DE_OPINION[p]) excluir.push(DE_OPINION[p]);
    }
    var elegidas = opciones.filter(function (k) { return TARJETAS[k] && excluir.indexOf(k) < 0; }).slice(0, 3);
    if (!elegidas.length) return;
    var origen = el.getAttribute('data-origen') || '';
    el.classList.add('sg');
    if (el.hasAttribute('data-compacto')) el.classList.add('sg-compacto');
    el.innerHTML =
      '<div class="sg-head"><h2 class="sg-h">Если хотите продолжить</h2></div>' +
      '<div class="sg-grid">' + elegidas.map(function (k) { return tarjeta(TARJETAS[k], origen); }).join('') + '</div>';
  }

  function iniciar() {
    var nodos = document.querySelectorAll('[data-siguiente]');
    if (!nodos.length) return;
    if (!document.getElementById('sg-css')) {
      var st = document.createElement('style');
      st.id = 'sg-css';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    for (var i = 0; i < nodos.length; i++) montar(nodos[i]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
