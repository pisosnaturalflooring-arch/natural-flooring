// Portada de Año Nuevo: se apaga sola el 1/2/2027 a las 00:00 de Argentina (UTC−3).
// La home es estática, así que la fecha se mira en el navegador: no hace falta volver a publicar para apagarla.
export const ANIO_NUEVO_HASTA = Date.UTC(2027, 1, 1, 3);

export const esAnioNuevo = (ahora = Date.now()) => ahora < ANIO_NUEVO_HASTA;

/** Script en línea: marca la sección antes de la primera pintura, así el título no cambia de golpe después. */
export const ANIO_NUEVO_SCRIPT = `if(Date.now()<${ANIO_NUEVO_HASTA})document.currentScript.parentElement.setAttribute("data-anio-nuevo","")`;
