// ==UserScript==
// @name         Google Personalizado - Hola Mar (Estilo Barbie)
// @namespace    http://tampermonkey.net/
// @version      1.7
// @description  Portada limpia de Google con "Hola Mar" estilo Barbie, iconos superiores en rosa Barbie y cero textos traseros
// @match        *://www.google.com/*
// @match        *://www.google.es/*
// @match        *://google.es/*
// @grant        GM_xmlhttpRequest
// @connect      fonts.googleapis.com
// @connect      fonts.gstatic.com
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    if (window.location.pathname.startsWith('/search')) return;

    const CACHE_KEY = 'mar_barbie_font_leckerli_v1';
    let fuenteIniciada = false;
    let fuenteCargada = false;

    const cssStyles = `
      style, script {
        display: none !important;
      }

      /* Ocultar elementos originales sobrantes de Google, promociones, lazos/Doodles y textos traseros */
      img[alt="Google"],
      svg[aria-label="Google"],
      #hplogo,
      .lnXdpd,
      .k1zIA,
      .LLD4me,
      .o3j99.LLD4me,
      .L3eUgb > div:not(.n1xJcf):not(:has(#gb)),
      .c93Gbe,
      footer,
      div[role="contentinfo"],
      .FPdoLc,
      .lJ9FBc,
      .tfB0Bf,
      #SIvCob,
      #gws-output-pages-elements-homepage_additional_languages__als,
      .qarstb,
      .ijnCbb,
      .MG7lrf,
      .osc,
      .J9372d,
      [jsname="i377Ge"],
      [jsname="E2SX0e"],
      .vcVZ7d,
      #prm,
      .SwDSDf,
      .SzZmKb,
      .NKcBbd,
      a.NKcBbd {
        display: none !important;
      }

      /* Ocultar cualquier bloque o enlace promocional dentro del formulario fuera de la barra y sugerencias */
      form[action="/search"] > *:not(.A8SBwf):not(:has(.A8SBwf)),
      form[action="/search"] a:not(.UUbT9 a):not(.dRYYxd a) {
        display: none !important;
      }

      /* Colapsar a 0 cualquier rastro de la caja de botones dentro del desplegable y quitar el hueco */
      .UUbT9 .lJ9FBc,
      .UUbT9 .tfB0Bf,
      .UUbT9 center {
        display: none !important;
        height: 0 !important;
        min-height: 0 !important;
        max-height: 0 !important;
        padding: 0 !important;
        margin: 0 !important;
        border: none !important;
        overflow: hidden !important;
      }

      /* Ajustar el contenedor de la lista de sugerencias para que cierre pegado abajo */
      .aajZCb,
      .aajBba {
        padding-bottom: 6px !important;
        height: auto !important;
        min-height: 0 !important;
        background: #ffffff !important;
        border: 1px solid #f7c6dc !important;
        border-top: none !important;
        box-shadow: 0 6px 16px rgba(224, 33, 138, 0.1) !important;
      }

      .mkHrUc,
      .erkvQe {
        padding-bottom: 4px !important;
        margin-bottom: 0 !important;
      }

      /* Fondo rosa pastel suave tipo Barbie y blanco (Modo claro) + protección de tamaño mínimo */
      html, body {
        height: 100vh !important;
        width: 100vw !important;
        min-width: 252px !important;
        min-height: 93px !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
        background: linear-gradient(135deg, #ffd6e8 0%, #fff0f6 48%, #ffffff 100%) !important;
        background-attachment: fixed !important;
      }

      /* ESQUINA SUPERIOR DERECHA: Fija arriba a la derecha, ampliada y con el mismo color que el botón Buscar */
      .n1xJcf,
      .o3j99.n1xJcf {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        width: 100vw !important;
        height: auto !important;
        display: flex !important;
        justify-content: flex-end !important;
        align-items: center !important;
        padding: 16px 28px !important;
        box-sizing: border-box !important;
        z-index: 2147483640 !important;
        pointer-events: none !important;
        background: transparent !important;
      }

      .n1xJcf *,
      .o3j99.n1xJcf * {
        pointer-events: auto !important;
      }

      #gb, .gb_Ed, .gb_Fd, .gb_Ad {
        transform: scale(1.35) !important;
        transform-origin: top right !important;
        background: transparent !important;
      }

      #gb {
        margin-left: auto !important;
        width: auto !important;
        position: relative !important;
        z-index: 2147483645 !important;
      }

      /* Color rosa Barbie para Gmail, Imágenes e icono de aplicaciones (9 puntos) */
      .n1xJcf a,
      #gb a {
        color: #b81d70 !important;
        font-weight: 500 !important;
        transition: color 0.15s ease !important;
      }

      .n1xJcf a:hover,
      #gb a:hover {
        color: #e0218a !important;
      }

      .n1xJcf svg,
      #gb svg {
        fill: #e0218a !important;
        color: #e0218a !important;
      }

      /* Cualquier iframe o panel flotante de cuenta/apps siempre en la capa máxima */
      iframe,
      div[aria-label="Google apps"],
      div[aria-label="Aplicaciones de Google"],
      div[role="dialog"],
      div[jsname="V68bde"] {
        z-index: 2147483647 !important;
      }

      /* CONTENEDOR CENTRAL: Con fondo opaco propio en z-index: 100 para tapar cualquier resto de Google */
      #mar-contenedor-total {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        padding: 0 16px 70px 16px !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        z-index: 100 !important;
        box-sizing: border-box !important;
        background: linear-gradient(135deg, #ffd6e8 0%, #fff0f6 48%, #ffffff 100%) !important;
      }

      .o3j99.ikrT4e {
        display: none !important;
      }

      form[action="/search"] {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 auto !important;
      }

      /* Logo personalizado: oculto hasta que la fuente Barbie esté lista */
      #logo-mar {
        font-family: 'Bartex', 'BarbieFontMar', sans-serif !important;
        font-size: clamp(48px, 8vw, 114px);
        font-weight: 400 !important;
        letter-spacing: 0px !important;
        color: #e0218a !important;
        display: inline-flex !important;
        justify-content: center !important;
        align-items: center !important;
        user-select: none;
        white-space: nowrap;
        line-height: 1.2 !important;
        padding: 6px 14px !important;
        margin: 0 auto 22px auto !important;
        text-align: center !important;
        transform: rotate(-2.5deg);
        opacity: 0 !important;
        visibility: hidden !important;
        transition: opacity 0.12s ease-in;
        text-shadow:
          -2px -2px 0 #ffffff,
           2px -2px 0 #ffffff,
          -2px  2px 0 #ffffff,
           2px  2px 0 #ffffff,
           0px  6px 16px rgba(224, 33, 138, 0.25) !important;
      }

      #logo-mar.fuente-lista {
        opacity: 1 !important;
        visibility: visible !important;
      }

      .A8SBwf,
      .A8SBwf.emcav {
        position: relative !important;
        display: flex !important;
        flex-direction: row !important;
        flex-wrap: nowrap !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 12px !important;
        margin: 0 auto !important;
        padding: 0 !important;
        box-sizing: border-box !important;
        width: 100% !important;
        max-width: 760px !important;
      }

      /* Cápsula de búsqueda blanca con borde y sombra rosa pastel */
      .RNNXgb,
      .emcav .RNNXgb {
        position: relative !important;
        flex: 1 1 0% !important;
        width: auto !important;
        max-width: calc(100% - var(--ancho-boton-mar, 145px) - 12px) !important;
        min-width: 0 !important;
        height: 58px !important;
        min-height: 58px !important;
        border-radius: 29px !important;
        border: 1px solid #f7c6dc !important;
        box-shadow: 0 3px 12px rgba(224, 33, 138, 0.08) !important;
        padding: 0 10px 0 16px !important;
        margin: 0 !important;
        display: flex !important;
        align-items: center !important;
        box-sizing: border-box !important;
        background: #ffffff !important;
        overflow: hidden !important;
        z-index: 2 !important;
        transition: box-shadow 0.15s, border-color 0.15s !important;
      }

      .RNNXgb:hover,
      .RNNXgb:focus-within {
        border-color: #f09bc2 !important;
        box-shadow: 0 4px 16px rgba(224, 33, 138, 0.15) !important;
      }

      .UUbT9 {
        position: absolute !important;
        top: 58px !important;
        left: 0 !important;
        width: var(--ancho-capsula-mar, calc(100% - 150px)) !important;
        max-width: var(--ancho-capsula-mar, calc(100% - 150px)) !important;
        z-index: 9999 !important;
        margin: 0 !important;
      }

      .SDkEP {
        display: flex !important;
        align-items: center !important;
        width: 100% !important;
        height: 100% !important;
        padding: 0 !important;
        gap: 4px !important;
        min-width: 0 !important;
        box-sizing: border-box !important;
      }

      .iblpc {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        height: 100% !important;
        padding: 0 6px !important;
        margin: 0 !important;
        flex-shrink: 0 !important;
      }

      .dRYYxd {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        height: 100% !important;
        gap: 6px !important;
        padding: 0 16px 0 6px !important;
        margin: 0 !important;
        flex-shrink: 0 !important;
      }

      .dRYYxd > div:not(:last-child) {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        height: 40px !important;
        padding: 0 8px !important;
        margin: 0 !important;
        box-sizing: border-box !important;
        flex-shrink: 0 !important;
      }

      .dRYYxd > *:not(style):not(script):last-child,
      .dRYYxd > *:not(style):not(script):last-child button,
      .dRYYxd > *:not(style):not(script):last-child a,
      .dRYYxd > *:not(style):not(script):last-child > div {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        box-sizing: border-box !important;
      }

      .dRYYxd > *:not(style):not(script):last-child {
        margin-left: 2px !important;
        margin-right: 2px !important;
      }

      .dRYYxd > *:not(style):not(script):last-child button,
      .dRYYxd > *:not(style):not(script):last-child a,
      .plR5qb {
        padding-left: 14px !important;
        padding-right: 16px !important;
        height: 40px !important;
        border-radius: 20px !important;
        gap: 6px !important;
        white-space: nowrap !important;
      }

      .a4bIc {
        display: flex !important;
        align-items: center !important;
        flex: 1 1 20px !important;
        min-width: 20px !important;
        height: 100% !important;
        padding: 0 4px !important;
        overflow: hidden !important;
      }

      textarea[name="q"], input[name="q"] {
        font-size: 20px !important;
        line-height: 30px !important;
        height: 30px !important;
        width: 100% !important;
        padding: 0 !important;
        margin: auto 0 !important;
        align-self: center !important;
        resize: none !important;
        color: #b81d70 !important;
        -webkit-text-fill-color: #b81d70 !important;
        caret-color: #e0218a !important;
        background: transparent !important;
        white-space: nowrap !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        scrollbar-width: none !important;
      }

      textarea[name="q"]::-webkit-scrollbar {
        display: none !important;
      }

      /* Botón "Buscar" a juego en blanco y rosa pastel Barbie */
      #btn-buscar-mar {
        position: relative !important;
        z-index: 3 !important;
        height: 58px !important;
        padding: 0 24px !important;
        border-radius: 29px !important;
        border: 1px solid #f7c6dc !important;
        background-color: #ffffff !important;
        color: #b81d70 !important;
        font-family: 'Product Sans', Arial, sans-serif !important;
        font-size: 18px !important;
        font-weight: 500 !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 8px !important;
        cursor: pointer !important;
        white-space: nowrap !important;
        flex: 0 0 auto !important;
        box-shadow: 0 3px 12px rgba(224, 33, 138, 0.08) !important;
        transition: background-color 0.15s, box-shadow 0.15s, border-color 0.15s !important;
        user-select: none !important;
        box-sizing: border-box !important;
      }

      #btn-buscar-mar:hover {
        background-color: #fff0f6 !important;
        border-color: #f09bc2 !important;
        box-shadow: 0 4px 14px rgba(224, 33, 138, 0.18) !important;
      }

      #btn-buscar-mar svg {
        width: 20px !important;
        height: 20px !important;
        fill: #e0218a !important;
        display: block !important;
      }

      /* Reglas Responsive */
      @media (max-width: 1129px) {
        #logo-mar { font-size: clamp(48px, 9.5vw, 98px) !important; }
      }
      @media (max-width: 600px) {
        #btn-buscar-mar { padding: 0 16px !important; font-size: 15px !important; height: 50px !important; }
        .RNNXgb, .emcav .RNNXgb { height: 50px !important; min-height: 50px !important; }
        .UUbT9 { top: 50px !important; }
        #logo-mar { font-size: 46px !important; }
      }
      @media (max-width: 200px) {
        .grupo-mar { display: none !important; }
        #logo-mar { font-size: 28px !important; }
        #btn-buscar-mar span { display: none !important; }
        #btn-buscar-mar { padding: 0 12px !important; }
      }
    `;

    function arrayBufferToBase64(buffer) {
        let binary = '';
        const bytes = new Uint8Array(buffer);
        for (let i = 0; i < bytes.byteLength; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return window.btoa(binary);
    }

    function base64ToArrayBuffer(base64) {
        const binaryString = window.atob(base64);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }
        return bytes.buffer;
    }

    function mostrarLogoCuandoEsteListo() {
        const logo = document.getElementById('logo-mar');
        if (logo && fuenteCargada) {
            logo.classList.add('fuente-lista');
            igualarAnchoBarra();
        }
    }

    function activarFuenteDesdeBuffer(buffer) {
        const fuente = new FontFace('BarbieFontMar', buffer);
        fuente.load().then(function(cargada) {
            document.fonts.add(cargada);
            fuenteCargada = true;
            mostrarLogoCuandoEsteListo();
        }).catch(function() {
            fuenteCargada = true;
            mostrarLogoCuandoEsteListo();
        });
    }

    function cargarFuenteBarbie() {
        if (fuenteIniciada) return;
        fuenteIniciada = true;

        try {
            const cached = localStorage.getItem(CACHE_KEY);
            if (cached) {
                activarFuenteDesdeBuffer(base64ToArrayBuffer(cached));
                return;
            }
        } catch (e) {}

        GM_xmlhttpRequest({
            method: 'GET',
            url: 'https://fonts.googleapis.com/css2?family=Leckerli+One&display=swap',
            onload: function(res) {
                const match = res.responseText.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/);
                if (!match) {
                    fuenteCargada = true;
                    mostrarLogoCuandoEsteListo();
                    return;
                }

                GM_xmlhttpRequest({
                    method: 'GET',
                    url: match[1],
                    responseType: 'arraybuffer',
                    onload: function(fontRes) {
                        try {
                            localStorage.setItem(CACHE_KEY, arrayBufferToBase64(fontRes.response));
                        } catch (e) {}
                        activarFuenteDesdeBuffer(fontRes.response);
                    },
                    onerror: function() {
                        fuenteCargada = true;
                        mostrarLogoCuandoEsteListo();
                    }
                });
            },
            onerror: function() {
                fuenteCargada = true;
                mostrarLogoCuandoEsteListo();
            }
        });
    }

    function inyectarEstilos() {
        cargarFuenteBarbie();
        if (document.getElementById('estilos-mar')) return;
        const styleSheet = document.createElement("style");
        styleSheet.id = 'estilos-mar';
        styleSheet.textContent = cssStyles;
        (document.head || document.documentElement).appendChild(styleSheet);
    }

    const textoHTML = `
      <div id="logo-mar">
        <span class="grupo-hola">Hola</span>
        <span class="grupo-mar">&nbsp;Mar</span>
      </div>
    `;

    function limpiarElementosSobrantes() {
        document.querySelectorAll('img[alt="Google"], svg[aria-label="Google"], #hplogo, .lnXdpd, .k1zIA, .LLD4me, .vcVZ7d, #prm, .SwDSDf, .SzZmKb, .NKcBbd').forEach(el => {
            el.remove();
        });

        document.querySelectorAll('img, picture, canvas').forEach(img => {
            if (!img.closest('#gb') && !img.closest('.n1xJcf') && !img.closest('.UUbT9') && !img.closest('[role="dialog"]')) {
                img.style.setProperty('display', 'none', 'important');
                img.remove();
            }
        });

        // Eliminar cualquier enlace suelto (como el texto azul promocional) fuera de la esquina superior, sugerencias y Modo IA
        document.querySelectorAll('a').forEach(a => {
            if (!a.closest('#gb') && !a.closest('.n1xJcf') && !a.closest('.UUbT9') && !a.closest('.dRYYxd') && !a.closest('[role="dialog"]')) {
                a.style.setProperty('display', 'none', 'important');
                a.remove();
            }
        });

        document.querySelectorAll('.FPdoLc, .lJ9FBc, .tfB0Bf, .ijnCbb, .MG7lrf, .osc, .J9372d, [jsname="i377Ge"], [jsname="E2SX0e"], input[name="btnK"], input[name="btnI"]').forEach(el => {
            el.style.setProperty('display', 'none', 'important');
            el.style.setProperty('height', '0px', 'important');
            el.style.setProperty('margin', '0px', 'important');
            el.style.setProperty('padding', '0px', 'important');
        });

        document.querySelectorAll('form *, body > div *').forEach(el => {
            if (el.id === 'mar-contenedor-total' || el.id === 'logo-mar' || el.id === 'btn-buscar-mar') return;
            if (el.closest('#gb') || el.closest('.n1xJcf') || el.closest('.dRYYxd') || el.closest('.UUbT9')) return;

            const txt = (el.textContent || '').trim().toLowerCase();
            if (!txt) return;

            if (
                txt === 'denunciar predicciones inadecuadas' ||
                txt === 'report inappropriate predictions' ||
                txt === 'más información' ||
                txt === 'learn more' ||
                (el.children.length === 0 && (
                    txt.includes('denunciar predicciones') ||
                    txt.includes('habilidades de ia') ||
                    txt.includes('para tu trabajo con google') ||
                    txt.includes('fitbit edge') ||
                    txt.includes('¡recién lanzado!')
                ))
            ) {
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('visibility', 'hidden', 'important');
                el.style.setProperty('opacity', '0', 'important');
                el.style.setProperty('pointer-events', 'none', 'important');
            }
        });

        const barraCapsula = document.querySelector('.RNNXgb');
        const listaSugerencias = document.querySelector('.UUbT9');
        if (barraCapsula && listaSugerencias) {
            const desplegableAbierto = listaSugerencias.offsetHeight > 15;
            if (desplegableAbierto) {
                barraCapsula.style.setProperty('border-bottom-left-radius', '0px', 'important');
                barraCapsula.style.setProperty('border-bottom-right-radius', '0px', 'important');
            } else {
                barraCapsula.style.setProperty('border-bottom-left-radius', '29px', 'important');
                barraCapsula.style.setProperty('border-bottom-right-radius', '29px', 'important');
            }
        }

        document.querySelectorAll('.o3j99').forEach(bloque => {
            if (!bloque.classList.contains('n1xJcf') && !bloque.querySelector('#gb')) {
                bloque.style.setProperty('display', 'none', 'important');
            }
        });

        document.querySelectorAll('iframe').forEach(ifr => {
            ifr.style.setProperty('z-index', '2147483647', 'important');
            if (ifr.parentElement && ifr.parentElement !== document.body) {
                ifr.parentElement.style.setProperty('z-index', '2147483647', 'important');
            }
        });
    }

    function montarEstructura() {
        if (!document.body) return;
        const contenedorA8 = document.querySelector('.A8SBwf');
        const barraCapsula = document.querySelector('.RNNXgb');
        const formOriginal = document.querySelector('form[action="/search"]');
        if (!contenedorA8 || !barraCapsula || !formOriginal) return;

        let contenedorTotal = document.getElementById('mar-contenedor-total');
        if (!contenedorTotal) {
            contenedorTotal = document.createElement('div');
            contenedorTotal.id = 'mar-contenedor-total';
            document.body.prepend(contenedorTotal);
        }

        if (!document.getElementById('logo-mar')) {
            const wrap = document.createElement('div');
            wrap.innerHTML = textoHTML;
            contenedorTotal.appendChild(wrap.firstElementChild);
            mostrarLogoCuandoEsteListo();
        } else {
            mostrarLogoCuandoEsteListo();
        }

        if (!contenedorTotal.contains(formOriginal)) {
            formOriginal.style.setProperty('max-width', 'none', 'important');
            formOriginal.style.setProperty('width', '100%', 'important');
            contenedorTotal.appendChild(formOriginal);

            const ro = new ResizeObserver(() => igualarAnchoBarra());
            ro.observe(document.getElementById('logo-mar'));
        }

        if (!document.getElementById('btn-buscar-mar')) {
            const btn = document.createElement('button');
            btn.id = 'btn-buscar-mar';
            btn.type = 'submit';
            btn.innerHTML = '<span>Buscar </span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>';

            btn.addEventListener('click', () => formOriginal.submit());
            barraCapsula.insertAdjacentElement('afterend', btn);
        }

        igualarAnchoBarra();
    }

    function igualarAnchoBarra() {
        const logo = document.getElementById('logo-mar');
        const contenedorA8 = document.querySelector('.A8SBwf');
        const barraCapsula = document.querySelector('.RNNXgb');
        const btnBuscar = document.getElementById('btn-buscar-mar');
        const iconosIzq = document.querySelector('.iblpc');
        const iconosDer = document.querySelector('.dRYYxd');
        if (!logo || !contenedorA8 || !barraCapsula || !btnBuscar) return;

        const anchoLogo = Math.round(logo.getBoundingClientRect().width);
        if (anchoLogo <= 0) return;

        const anchoBoton = Math.round(btnBuscar.getBoundingClientRect().width) || 140;
        const anchoIconosInternos = (iconosIzq ? iconosIzq.offsetWidth : 45) + (iconosDer ? iconosDer.offsetWidth : 225);

        const anchoMinimoSeguridad = anchoIconosInternos + anchoBoton + 80;
        const extraAncho = window.innerWidth <= 200 ? 20 : 80;

        const anchoFinal = Math.max(anchoLogo + extraAncho, anchoMinimoSeguridad);

        contenedorA8.style.setProperty('--ancho-boton-mar', `${anchoBoton}px`);
        contenedorA8.style.setProperty('width', `${anchoFinal}px`, 'important');
        contenedorA8.style.setProperty('max-width', '95vw', 'important');

        const anchoCapsula = Math.round(barraCapsula.getBoundingClientRect().width);
        if (anchoCapsula > 0) {
            contenedorA8.style.setProperty('--ancho-capsula-mar', `${anchoCapsula}px`);
        }
    }

    function protegerTamanoMinimo() {
        if (window.innerWidth < 252 || window.innerHeight < 93) {
            try {
                window.resizeTo(Math.max(window.outerWidth, 252), Math.max(window.outerHeight, 93));
            } catch(e) {}
        }
    }

    function aplicarCambios() {
        inyectarEstilos();
        limpiarElementosSobrantes();
        montarEstructura();
        protegerTamanoMinimo();
    }

    cargarFuenteBarbie();
    aplicarCambios();

    const interval = setInterval(aplicarCambios, 50);
    setTimeout(() => clearInterval(interval), 4000);

    const observer = new MutationObserver(aplicarCambios);
    observer.observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener('resize', () => {
        igualarAnchoBarra();
        protegerTamanoMinimo();
    });
})();