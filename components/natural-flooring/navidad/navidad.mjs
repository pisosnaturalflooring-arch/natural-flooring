// Decoración de Navidad de la home: se apaga sola el 26/12/2026 a las 00:00 de Argentina (UTC−3).
// La home es estática, así que la fecha se mira en el navegador: no hace falta volver a publicar para apagarla.
export const NAVIDAD_HASTA = Date.UTC(2026, 11, 26, 3);

export const esNavidad = (ahora = Date.now()) => ahora < NAVIDAD_HASTA;

/** Script en línea: prende la decoración antes de la primera pintura, así no aparece de golpe después.
    Además marca `data-fuera` cuando el bloque sale de pantalla, para pausar la nieve y el titilar. */
export const NAVIDAD_SCRIPT = `(function(e){if(Date.now()>=${NAVIDAD_HASTA})return;e.setAttribute("data-navidad","");if(window.IntersectionObserver)new IntersectionObserver(function(r){e.toggleAttribute("data-fuera",!r[0].isIntersecting)}).observe(e)})(document.currentScript.parentElement)`;
