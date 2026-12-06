async function includeHTML() {
  const headerSlot = document.getElementById("header-slot");
  const footerSlot = document.getElementById("footer-slot");

  try {
    const [headerRes, footerRes] = await Promise.all([
      fetch("/components/header.html", { cache: "no-store" }),
      fetch("/components/footer.html", { cache: "no-store" })
    ]);

    if (headerSlot && headerRes.ok) {
      headerSlot.innerHTML = await headerRes.text();
    }
    
    if (footerSlot && footerRes.ok) {
      footerSlot.innerHTML = await footerRes.text();
    }
  } catch (err) {
    console.error("Error cargando componentes:", err);
  } finally {
    // ESTO ES LO MÁS IMPORTANTE: 
    // Quita el estado de carga SIEMPRE, incluso si hay error, para que la página no sea invisible
    document.documentElement.classList.remove("is-loading");
    document.body.classList.remove("is-loading");
    window.dispatchEvent(new Event('componentsLoaded'));
  }
}

document.addEventListener("DOMContentLoaded", includeHTML);

/* Calendly: la vista horizontal (datos a la izquierda, calendario a la derecha) solo aparece
   cuando el iframe mide 1140 px o más. En el marco de la web (≈1036 px) se pinta a 1140 px
   y se reduce con zoom, para que quepa entera y en horizontal. En pantallas estrechas no se toca. */
(function () {
  function fitCalendly() {
    document.querySelectorAll('.booking-widget-wrapper .calendly-inline-widget').forEach(function (d) {
      var w = d.parentElement.clientWidth;
      if (w >= 900 && w < 1140) {
        d.style.setProperty('width', '1140px', 'important');
        d.style.setProperty('min-width', '1140px', 'important');
        d.style.setProperty('height', '690px', 'important');
        d.style.zoom = (w / 1140).toFixed(4);
      } else {
        d.style.removeProperty('width');
        d.style.removeProperty('min-width');
        d.style.removeProperty('zoom');
        d.style.setProperty('height', w >= 1140 ? '690px' : '');
      }
    });
  }
  document.addEventListener('DOMContentLoaded', fitCalendly);
  window.addEventListener('resize', fitCalendly);
})();
