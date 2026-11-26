// ==UserScript==
// @name         Google Personalizado - Izan (V25.3 Definitivo)
// @namespace    http://tampermonkey.net/
// @version      25.3
// @description  Bloqueo estructural definitivo de banners/anuncios, texto legible con Dark Reader y sin fallos en el input
// @match        *://www.google.com/*
// @match        *://www.google.es/*
// @match        *://google.es/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    if (window.location.pathname.startsWith('/search')) return;

    const cssStyles = `
      /* Evitar que cualquier etiqueta <style> o <script> interna de Google se muestre como texto */
      style, script {
        display: none !important;
      }

      /* Ocultar elementos originales sobrantes de Google, promociones, lazos/Doodles y el botón de denunciar predicciones */
      img[alt="Google"],
      svg[aria-label="Google"],
      #hplogo,
      .lnXdpd,
      .k1zIA,
      .LLD4me,
      .o3j99.LLD4me,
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
      .L3eUgb > div:not(.n1xJcf):not(:has(#gb)) {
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
      }

      .mkHrUc,
      .erkvQe {
        padding-bottom: 4px !important;
        margin-bottom: 0 !important;
      }

      /* ESQUINA SUPERIOR DERECHA: Fija arriba a la derecha y ampliada con scale(1.35) */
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
      }

      .n1xJcf *, 
      .o3j99.n1xJcf * {
        pointer-events: auto !important;
      }

      #gb, .gb_Ed, .gb_Fd, .gb_Ad {
        transform: scale(1.35) !important;
        transform-origin: top right !important;
      }

      #gb {
        margin-left: auto !important;
        width: auto !important;
        position: relative !important;
        z-index: 2147483645 !important;
      }

      /* Cualquier iframe o panel flotante de cuenta/apps siempre en la capa máxima */
      iframe,
      div[aria-label="Google apps"],
      div[aria-label="Aplicaciones de Google"],
      div[role="dialog"],
      div[jsname="V68bde"] {
        z-index: 2147483647 !important;
      }

      /* CONTENEDOR CENTRAL: Centrado sin transform y en z-index: 0 para no pisar jamás ningún menú */
      #izan-contenedor-total {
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
        z-index: 0 !important;
        box-sizing: border-box !important;
        pointer-events: none !important;
      }

      #izan-contenedor-total > * {
        pointer-events: auto !important;
      }

      /* Protección estricta de tamaño mínimo (252px * 93px) */
      html, body {
        height: 100vh !important;
        width: 100vw !important;
        min-width: 252px !important;
        min-height: 93px !important;
        margin: 0 !important;
        padding: 0 !important;
        overflow: hidden !important;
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

      /* Logo personalizado */
      #logo-izan {
        font-family: 'Product Sans', 'Futura', Helvetica, Arial, sans-serif;
        font-size: clamp(32px, 6.5vw, 92px);
        font-weight: bold;
        letter-spacing: -2px;
        display: inline-flex !important;
        justify-content: center !important;
        align-items: center !important;
        user-select: none;
        white-space: nowrap;
        line-height: 1;
        margin: 0 auto 28px auto !important;
        text-align: center !important;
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

      .RNNXgb,
      .emcav .RNNXgb {
        position: relative !important;
        flex: 1 1 0% !important;
        width: auto !important;
        max-width: calc(100% - var(--ancho-boton-izan, 145px) - 12px) !important;
        min-width: 0 !important;
        height: 58px !important;
        min-height: 58px !important;
        border-radius: 29px !important;
        padding: 0 10px 0 16px !important;
        margin: 0 !important;
        display: flex !important;
        align-items: center !important;
        box-sizing: border-box !important;
        background: #fff !important;
        overflow: hidden !important;
        z-index: 2 !important;
      }

      .UUbT9 {
        position: absolute !important;
        top: 58px !important;
        left: 0 !important;
        width: var(--ancho-capsula-izan, calc(100% - 150px)) !important;
        max-width: var(--ancho-capsula-izan, calc(100% - 150px)) !important;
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

      /* Texto siempre oscuro (compatible con Dark Reader) y en una sola línea desplazable */
      textarea[name="q"], input[name="q"] {
        font-size: 20px !important;
        line-height: 30px !important;
        height: 30px !important;
        width: 100% !important;
        padding: 0 !important;
        margin: auto 0 !important;
        align-self: center !important;
        resize: none !important;
        color: #202124 !important;
        -webkit-text-fill-color: #202124 !important;
        caret-color: #202124 !important;
        background: transparent !important;
        white-space: nowrap !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        scrollbar-width: none !important;
      }

      textarea[name="q"]::-webkit-scrollbar {
        display: none !important;
      }

      #btn-buscar-izan {
        position: relative !important;
        z-index: 3 !important;
        height: 58px !important;
        padding: 0 24px !important;
        border-radius: 29px !important;
        border: 1px solid #dadce0 !important;
        background-color: #f8f9fa !important;
        color: #202124 !important;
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
        box-shadow: 0 1px 6px rgba(32,33,36,.08) !important;
        transition: background-color 0.15s, box-shadow 0.15s !important;
        user-select: none !important;
        box-sizing: border-box !important;
      }

      #btn-buscar-izan:hover {
        background-color: #f1f3f4 !important;
        box-shadow: 0 1px 6px rgba(32,33,36,.2) !important;
      }

      #btn-buscar-izan svg {
        width: 20px !important;
        height: 20px !important;
        fill: #4285F4 !important;
        display: block !important;
      }

      /* Reglas Responsive */
      @media (max-width: 1129px) {
        .grupo-dolares, .grupo-caritas { display: none !important; }
        #logo-izan { font-size: clamp(40px, 8.5vw, 80px) !important; }
      }
      @media (max-width: 600px) {
        #btn-buscar-izan { padding: 0 16px !important; font-size: 15px !important; height: 50px !important; }
        .RNNXgb, .emcav .RNNXgb { height: 50px !important; min-height: 50px !important; }
        .UUbT9 { top: 50px !important; }
        #logo-izan { font-size: 32px !important; }
      }
      @media (max-width: 200px) {
        .grupo-izan { display: none !important; }
        #logo-izan { font-size: 24px !important; }
        #btn-buscar-izan span { display: none !important; }
        #btn-buscar-izan { padding: 0 12px !important; }
      }
    `;

    function inyectarEstilos() {
        if (document.getElementById('estilos-izan')) return;
        const styleSheet = document.createElement("style");
        styleSheet.id = 'estilos-izan';
        styleSheet.textContent = cssStyles;
        (document.head || document.documentElement).appendChild(styleSheet);
    }

    const textoHTML = `
      <div id="logo-izan">
        <span class="grupo-dolares" style="display: inline-flex; align-items: center;">
          <span style="color: #FBBC05;">$</span><span style="display: inline-block; width: 22px;"></span><span style="color: #34A853;">$</span><span style="display: inline-block; width: 22px;"></span><span style="color: #4285F4;">$</span><span style="display: inline-block; width: 22px;"></span><span style="color: #EA4335;">$</span>
          <span style="display: inline-block; width: 44px;"></span>
        </span>
        <span class="grupo-hola" style="display: inline-flex; align-items: center;">
          <span style="color: #4285F4;">M</span><span style="color: #EA4335;">A</span><span style="color: #FBBC05;">K</span><span style="color: #4285F4;">E</span>
        </span>
        <span class="grupo-izan" style="display: inline-flex; align-items: center;">
          <span style="display: inline-block; width: 44px;"></span>
          <span style="color: #34A853;">M</span><span style="color: #EA4335;">O</span><span style="color: #FBBC05;">N</span><span style="color: #4285F4;">E</span><span style="color: #EA4335;">Y</span>
        </span>
        <span class="grupo-caritas" style="display: inline-flex; align-items: center;">
          <span style="display: inline-block; width: 44px;"></span>
          <span style="color: #34A853;">=</span><span style="color: #FBBC05;">)</span><span style="display: inline-block; width: 22px;"></span><span style="color: #4285F4;">=</span><span style="color: #EA4335;">)</span><span style="display: inline-block; width: 22px;"></span><span style="color: #34A853;">=</span><span style="color: #FBBC05;">)</span>
        </span>
      </div>
    `;

    function montarEstructura() {
        const contenedorA8 = document.querySelector('.A8SBwf');
        const barraCapsula = document.querySelector('.RNNXgb');
        const formOriginal = document.querySelector('form[action="/search"]');
        if (!contenedorA8 || !barraCapsula || !formOriginal) return;

        let contenedorTotal = document.getElementById('izan-contenedor-total');
        if (!contenedorTotal) {
            contenedorTotal = document.createElement('div');
            contenedorTotal.id = 'izan-contenedor-total';
            document.body.prepend(contenedorTotal);
        }

        if (!document.getElementById('logo-izan')) {
            const wrap = document.createElement('div');
            wrap.innerHTML = textoHTML;
            contenedorTotal.appendChild(wrap.firstElementChild);
        }

        if (!contenedorTotal.contains(formOriginal)) {
            formOriginal.style.setProperty('max-width', 'none', 'important');
            formOriginal.style.setProperty('width', '100%', 'important');
            contenedorTotal.appendChild(formOriginal);

            const ro = new ResizeObserver(() => igualarAnchoBarra());
            ro.observe(document.getElementById('logo-izan'));
        }

        if (!document.getElementById('btn-buscar-izan')) {
            const btn = document.createElement('button');
            btn.id = 'btn-buscar-izan';
            btn.type = 'submit';
            btn.innerHTML = '<span>Buscar </span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>';

            btn.addEventListener('click', () => formOriginal.submit());
            barraCapsula.insertAdjacentElement('afterend', btn);
        }

        igualarAnchoBarra();
    }

    function limpiarElementosSobrantes() {
        const formOriginal = document.querySelector('form[action="/search"]');

        // 1. Ocultar cualquier bloque hermano de la cabecera hasta <body> (elimina cualquier banner/anuncio actual o futuro)
        const barraSuperior = document.querySelector('.n1xJcf') || document.getElementById('gb');
        let nodoActual = barraSuperior;
        while (nodoActual && nodoActual !== document.body && nodoActual.parentElement) {
            Array.from(nodoActual.parentElement.children).forEach(hermano => {
                if (hermano === nodoActual) return;
                if (hermano.id === 'izan-contenedor-total') return;
                if (hermano.tagName === 'SCRIPT' || hermano.tagName === 'STYLE') return;
                if (formOriginal && (hermano === formOriginal || hermano.contains(formOriginal))) return;
                if (hermano.matches('iframe, [role="dialog"], [role="menu"], [aria-modal="true"]')) return;
                if (hermano.querySelector('iframe, [role="dialog"], [role="menu"], [aria-modal="true"], #gb, .n1xJcf')) return;

                hermano.style.setProperty('display', 'none', 'important');
            });
            nodoActual = nodoActual.parentElement;
        }

        // 2. Ocultar cualquier hijo directo del <form> que no sea la barra de búsqueda (.A8SBwf)
        if (formOriginal) {
            Array.from(formOriginal.children).forEach(hijo => {
                if (hijo.tagName === 'INPUT' && hijo.type === 'hidden') return;
                if (hijo.classList.contains('A8SBwf') || hijo.querySelector('.A8SBwf')) return;
                hijo.style.setProperty('display', 'none', 'important');
            });
        }

        document.querySelectorAll('img[alt="Google"], svg[aria-label="Google"], #hplogo, .lnXdpd, .k1zIA, .LLD4me, .vcVZ7d, #prm, .SwDSDf, .SzZmKb, .NKcBbd').forEach(el => {
            el.remove();
        });

        document.querySelectorAll('img, picture, canvas').forEach(img => {
            if (!img.closest('#gb') && !img.closest('.n1xJcf') && !img.closest('.UUbT9') && !img.closest('[role="dialog"]')) {
                img.style.setProperty('display', 'none', 'important');
                img.remove();
            }
        });

        document.querySelectorAll('.FPdoLc, .lJ9FBc, .tfB0Bf, .ijnCbb, .MG7lrf, .osc, .J9372d, [jsname="i377Ge"], [jsname="E2SX0e"], input[name="btnK"], input[name="btnI"]').forEach(el => {
            el.style.setProperty('display', 'none', 'important');
            el.style.setProperty('height', '0px', 'important');
            el.style.setProperty('margin', '0px', 'important');
            el.style.setProperty('padding', '0px', 'important');
        });

        document.querySelectorAll('form *, body > div *').forEach(el => {
            if (el.id === 'izan-contenedor-total' || el.id === 'logo-izan' || el.id === 'btn-buscar-izan') return;
            if (el.closest('#gb') || el.closest('.n1xJcf')) return;

            const txt = (el.textContent || '').trim().toLowerCase();
            if (!txt) return;

            if (
                txt === 'denunciar predicciones inadecuadas' ||
                txt === 'report inappropriate predictions' ||
                txt === 'más información' ||
                txt === 'learn more' ||
                (el.children.length === 0 && txt.includes('denunciar predicciones'))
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

        document.querySelectorAll('a').forEach(a => {
            const texto = a.textContent.trim();
            if (texto === 'Sobre Google' || texto === 'Tienda' || texto === 'About' || texto === 'Store') {
                a.style.setProperty('display', 'none', 'important');
            }
        });

        document.querySelectorAll('iframe').forEach(ifr => {
            ifr.style.setProperty('z-index', '2147483647', 'important');
            if (ifr.parentElement && ifr.parentElement !== document.body) {
                ifr.parentElement.style.setProperty('z-index', '2147483647', 'important');
            }
        });
    }

    function igualarAnchoBarra() {
        const logo = document.getElementById('logo-izan');
        const contenedorA8 = document.querySelector('.A8SBwf');
        const barraCapsula = document.querySelector('.RNNXgb');
        const btnBuscar = document.getElementById('btn-buscar-izan');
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

        contenedorA8.style.setProperty('--ancho-boton-izan', `${anchoBoton}px`);
        contenedorA8.style.setProperty('width', `${anchoFinal}px`, 'important');
        contenedorA8.style.setProperty('max-width', '95vw', 'important');

        const anchoCapsula = Math.round(barraCapsula.getBoundingClientRect().width);
        if (anchoCapsula > 0) {
            contenedorA8.style.setProperty('--ancho-capsula-izan', `${anchoCapsula}px`);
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
        montarEstructura();
        limpiarElementosSobrantes();
        protegerTamanoMinimo();
    }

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