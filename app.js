(() => {
  "use strict";

  const STORAGE_KEY = "calendario_adviento_lucia_abiertas";

  // Distribución exacta 6x6 (36 celdas, 0 huecos) inspirada en el diseño del vídeo
  const LAYOUT_BENTO = [
    // Fila 1
    { dia: 7,  col: "1 / span 1", row: "1 / span 1", tema: "crema" },
    { dia: 15, col: "2 / span 1", row: "1 / span 1", tema: "burdeos" },
    { dia: 1,  col: "3 / span 2", row: "1 / span 1", tema: "rojo",    claseSpan: "span-2-col" },
    { dia: 22, col: "5 / span 1", row: "1 / span 1", tema: "crema" },
    { dia: 10, col: "6 / span 1", row: "1 / span 1", tema: "rojo" },

    // Filas 2 y 3 (con la puerta 24 grande 2x2 y la 16 vertical 1x2)
    { dia: 24, col: "1 / span 2", row: "2 / span 2", tema: "dorado",  especial: true },
    { dia: 4,  col: "3 / span 1", row: "2 / span 1", tema: "crema" },
    { dia: 16, col: "4 / span 1", row: "2 / span 2", tema: "burdeos", claseSpan: "span-2-row" },
    { dia: 9,  col: "5 / span 2", row: "2 / span 1", tema: "rojo",    claseSpan: "span-2-col" },
    { dia: 20, col: "3 / span 1", row: "3 / span 1", tema: "burdeos" },
    { dia: 18, col: "5 / span 1", row: "3 / span 1", tema: "crema" },
    { dia: 2,  col: "6 / span 1", row: "3 / span 1", tema: "burdeos" },

    // Fila 4
    { dia: 11, col: "1 / span 1", row: "4 / span 1", tema: "rojo" },
    { dia: 6,  col: "2 / span 2", row: "4 / span 1", tema: "crema",   claseSpan: "span-2-col" },
    { dia: 13, col: "4 / span 1", row: "4 / span 1", tema: "rojo" },
    { dia: 23, col: "5 / span 2", row: "4 / span 1", tema: "crema",   claseSpan: "span-2-col" },

    // Filas 5 y 6 (con la 8 y la 19 verticales 1x2)
    { dia: 8,  col: "1 / span 1", row: "5 / span 2", tema: "crema",   claseSpan: "span-2-row" },
    { dia: 14, col: "2 / span 1", row: "5 / span 1", tema: "burdeos" },
    { dia: 12, col: "3 / span 2", row: "5 / span 1", tema: "rojo",    claseSpan: "span-2-col" },
    { dia: 5,  col: "5 / span 1", row: "5 / span 1", tema: "burdeos" },
    { dia: 19, col: "6 / span 1", row: "5 / span 2", tema: "rojo",    claseSpan: "span-2-row" },
    { dia: 3,  col: "2 / span 1", row: "6 / span 1", tema: "rojo" },
    { dia: 17, col: "3 / span 1", row: "6 / span 1", tema: "crema" },
    { dia: 21, col: "4 / span 2", row: "6 / span 1", tema: "burdeos", claseSpan: "span-2-col" },
  ];

  // Referencias del DOM
  const pantallaPuerta = document.getElementById("pantalla-puerta");
  const pantallaCalendario = document.getElementById("pantalla-calendario");
  const botonPuerta = document.getElementById("boton-puerta");
  const btnVolverPuerta = document.getElementById("btn-volver-puerta");
  const gridPuertas = document.getElementById("grid-puertas");

  const modalDia = document.getElementById("modal-dia");
  const modalCerrar = document.getElementById("modal-cerrar");
  const modalNumero = document.getElementById("modal-numero");
  const modalEtiqueta = document.getElementById("modal-etiqueta");
  const modalTitulo = document.getElementById("modal-titulo");
  const modalImagenWrap = document.getElementById("modal-imagen-wrap");
  const modalImagen = document.getElementById("modal-imagen");
  const modalMensaje = document.getElementById("modal-mensaje");
  const modalVale = document.getElementById("modal-vale");
  const modalValeTexto = document.getElementById("modal-vale-texto");
  const modalEnlaceWrap = document.getElementById("modal-enlace-wrap");
  const modalEnlace = document.getElementById("modal-enlace");
  const modalFirma = document.getElementById("modal-firma");

  const toastEl = document.getElementById("toast");
  const barraPrueba = document.getElementById("barra-prueba");
  const btnTogglePrueba = document.getElementById("btn-toggle-prueba");
  const textoTogglePrueba = document.getElementById("texto-toggle-prueba");
  const btnResetAbiertas = document.getElementById("btn-reset-abiertas");

  // Mapa rápido por número de día
  const mapaDias = new Map(DIAS_CALENDARIO.map((item) => [item.dia, item]));

  // Estado
  const params = new URLSearchParams(window.location.search);
  const pruebaPorUrl = params.get("prueba") === "1" || params.get("preview") === "1";
  let modoPrueba = pruebaPorUrl;
  let toastTimeout = null;
  let transicionEnCurso = false;

  // ===================================================================
  //  INICIALIZACIÓN DE TEXTOS DESDE datos.js
  // ===================================================================
  function cargarTextos() {
    document.title = `Calendario de Adviento · ${CONFIG_CALENDARIO.destinataria}`;
    document.getElementById("puerta-etiqueta").textContent = CONFIG_CALENDARIO.etiquetaPuerta;
    document.getElementById("puerta-titulo").textContent = CONFIG_CALENDARIO.tituloPuerta;
    document.getElementById("puerta-nombre").textContent = CONFIG_CALENDARIO.destinataria;
    document.getElementById("puerta-subtexto").textContent = CONFIG_CALENDARIO.textoLlamar;

    document.getElementById("cal-etiqueta").textContent = CONFIG_CALENDARIO.etiquetaPara;
    document.getElementById("cal-nombre").textContent = CONFIG_CALENDARIO.destinataria;
    document.getElementById("cal-mensaje").textContent = CONFIG_CALENDARIO.mensajeBienvenida;
    document.getElementById("cal-firma").textContent = CONFIG_CALENDARIO.firma;
    modalFirma.textContent = CONFIG_CALENDARIO.firma;
  }

  // ===================================================================
  //  PERSISTENCIA DE PUERTAS ABIERTAS
  // ===================================================================
  function obtenerAbiertas() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function guardarAbierta(dia) {
    const abiertas = obtenerAbiertas();
    abiertas.add(dia);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...abiertas]));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  function reiniciarAbiertas() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignorar
    }
    renderizarGrid();
    mostrarToast("Puertas reiniciadas como sin abrir.");
  }

  // ===================================================================
  //  LÓGICA DE FECHAS (DICIEMBRE)
  // ===================================================================
  function estaDesbloqueada(dia) {
    if (modoPrueba) return true;

    const ahora = new Date();
    const anoActual = ahora.getFullYear();
    const mesActual = ahora.getMonth(); // 0 = enero, 11 = diciembre
    const diaActual = ahora.getDate();
    const horaActual = ahora.getHours();
    const minutoActual = ahora.getMinutes();

    // Si ya pasó el año del calendario, todas permanecen abiertas como recuerdo
    if (anoActual > CONFIG_CALENDARIO.ano) return true;

    // En diciembre del año configurado:
    // - Día 1: se abre a las 00:10 del 1 de diciembre
    // - Días 2 a 24: se abren a las 00:00 (12 de la noche) de cada día
    if (anoActual === CONFIG_CALENDARIO.ano && mesActual === 11) {
      if (dia === 1) {
        return diaActual > 1 || (diaActual === 1 && (horaActual > 0 || minutoActual >= 10));
      }
      return diaActual >= dia;
    }

    return false;
  }

  // ===================================================================
  //  TOAST INFERIOR
  // ===================================================================
  function mostrarToast(mensaje) {
    toastEl.textContent = mensaje;
    toastEl.classList.add("visible");

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 2800);
  }

  // ===================================================================
  //  RENDERIZADO DEL BENTO GRID
  // ===================================================================
  function renderizarGrid() {
    const abiertas = obtenerAbiertas();
    gridPuertas.innerHTML = "";

    LAYOUT_BENTO.forEach((celda) => {
      const desbloqueada = estaDesbloqueada(celda.dia);
      const yaAbierta = abiertas.has(celda.dia);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `puerta-card tema-${celda.tema}`;
      if (celda.claseSpan) btn.classList.add(celda.claseSpan);
      if (desbloqueada && !yaAbierta) btn.classList.add("disponible");
      if (yaAbierta) btn.classList.add("abierta");

      btn.style.gridColumn = celda.col;
      btn.style.gridRow = celda.row;
      btn.dataset.dia = String(celda.dia);
      btn.setAttribute(
        "aria-label",
        `Puerta ${celda.dia} de diciembre${desbloqueada ? " (disponible)" : " (bloqueada)"}`
      );

      // Decoración especial del Día 24
      if (celda.especial) {
        btn.innerHTML = `
          <span class="cinta-v" aria-hidden="true"></span>
          <span class="cinta-h" aria-hidden="true"></span>
          <span class="cinta-nudo" aria-hidden="true"></span>
          <span class="etiqueta-gran-dia">EL GRAN DÍA</span>
          <span class="puerta-num">24</span>
        `;
      } else {
        const numSpan = document.createElement("span");
        numSpan.className = "puerta-num";
        numSpan.textContent = String(celda.dia);
        btn.appendChild(numSpan);
      }

      if (yaAbierta) {
        const badge = document.createElement("span");
        badge.className = "puerta-badge-abierta";
        badge.textContent = "✓ Abierta";
        btn.appendChild(badge);
      }

      btn.addEventListener("click", () => manejarClickPuerta(celda.dia, btn));
      gridPuertas.appendChild(btn);
    });
  }

  // ===================================================================
  //  INTERACCIÓN AL PULSAR UNA PUERTA
  // ===================================================================
  function manejarClickPuerta(dia, botonEl) {
    if (!estaDesbloqueada(dia)) {
      botonEl.classList.remove("sacudir");
      // Forzar reflow para poder repetir la animación si pulsa dos veces seguidas
      void botonEl.offsetWidth;
      botonEl.classList.add("sacudir");

      if (dia === 1) {
        const ahora = new Date();
        const esHoyUno =
          ahora.getFullYear() === CONFIG_CALENDARIO.ano &&
          ahora.getMonth() === 11 &&
          ahora.getDate() === 1;
        mostrarToast(
          esHoyUno
            ? "Esta puerta se abre hoy a las 00:10."
            : "Esta puerta se abre el 1 de diciembre a las 00:10."
        );
      } else {
        mostrarToast(`Esta puerta se abre el ${dia} de diciembre.`);
      }
      return;
    }

    guardarAbierta(dia);
    renderizarGrid();
    abrirModalDia(dia);
  }

  function abrirModalDia(dia) {
    const datos = mapaDias.get(dia) || {
      dia,
      etiqueta: `${dia} de diciembre`,
      titulo: `Sorpresa del día ${dia}`,
      mensaje: "Aquí aparecerá tu mensaje personalizado.",
      imagen: "",
      vale: "",
      enlace: null,
    };

    modalDia.classList.toggle("es-dia-24", dia === 24);
    modalNumero.textContent = String(dia);
    modalEtiqueta.textContent = datos.etiqueta || `${dia} de diciembre`;
    modalTitulo.textContent = datos.titulo || `Día ${dia}`;
    modalMensaje.textContent = datos.mensaje || "";

    // Imagen opcional
    if (datos.imagen && datos.imagen.trim() !== "") {
      const rutaOriginal = datos.imagen.trim();
      const esUrlExterna = /^(https?:|data:|blob:)/i.test(rutaOriginal);
      modalImagen.src = esUrlExterna ? rutaOriginal : rutaOriginal.replace(/^\/+/, "");
      modalImagen.alt = datos.titulo || `Foto del día ${dia}`;
      modalImagenWrap.hidden = false;
    } else {
      modalImagen.removeAttribute("src");
      modalImagenWrap.hidden = true;
    }

    // Vale especial opcional
    if (datos.vale && datos.vale.trim() !== "") {
      modalValeTexto.textContent = datos.vale;
      modalVale.hidden = false;
    } else {
      modalVale.hidden = true;
    }

    // Enlace opcional
    if (datos.enlace && datos.enlace.url) {
      modalEnlace.href = datos.enlace.url;
      modalEnlace.textContent = datos.enlace.texto || "Abrir sorpresa";
      modalEnlaceWrap.hidden = false;
    } else {
      modalEnlaceWrap.hidden = true;
    }

    modalDia.showModal();
  }

  // Cerrar modal al pulsar la X o hacer clic fuera de la tarjeta
  modalCerrar.addEventListener("click", () => modalDia.close());
  modalDia.addEventListener("click", (event) => {
    if (event.target === modalDia) {
      modalDia.close();
    }
  });

  // ===================================================================
  //  TRANSICIÓN PANTALLA 1 (PUERTA) -> PANTALLA 2 (CALENDARIO)
  // ===================================================================
  function entrarAlCalendario() {
    if (transicionEnCurso) return;
    transicionEnCurso = true;

    botonPuerta.classList.add("abriendo");

    setTimeout(() => {
      pantallaPuerta.classList.add("oculta");
      pantallaPuerta.setAttribute("aria-hidden", "true");
      pantallaCalendario.classList.add("activa");
      pantallaCalendario.setAttribute("aria-hidden", "false");
      window.scrollTo({ top: 0, behavior: "instant" });
      transicionEnCurso = false;
    }, 900);
  }

  function volverALaPuerta() {
    if (transicionEnCurso) return;
    pantallaCalendario.classList.remove("activa");
    pantallaCalendario.setAttribute("aria-hidden", "true");
    botonPuerta.classList.remove("abriendo");
    pantallaPuerta.classList.remove("oculta");
    pantallaPuerta.setAttribute("aria-hidden", "false");
  }

  botonPuerta.addEventListener("click", entrarAlCalendario);
  btnVolverPuerta.addEventListener("click", volverALaPuerta);

  // ===================================================================
  //  MODO PRUEBA
  // ===================================================================
  function actualizarUIModoPrueba() {
    const mostrarBarra = Boolean(CONFIG_CALENDARIO.mostrarBotonPrueba || pruebaPorUrl);
    barraPrueba.hidden = !mostrarBarra;

    btnTogglePrueba.classList.toggle("activo", modoPrueba);
    btnTogglePrueba.setAttribute("aria-pressed", String(modoPrueba));
    textoTogglePrueba.textContent = modoPrueba ? "Modo prueba: ON" : "Modo prueba: OFF";
  }

  btnTogglePrueba.addEventListener("click", () => {
    modoPrueba = !modoPrueba;
    actualizarUIModoPrueba();
    renderizarGrid();
    mostrarToast(
      modoPrueba
        ? "Modo prueba activado: puedes abrir cualquier puerta."
        : "Modo prueba desactivado: bloqueo real por fecha."
    );
  });

  btnResetAbiertas.addEventListener("click", reiniciarAbiertas);

  // ===================================================================
  //  NIEVE SUAVE EN CANVAS
  // ===================================================================
  function iniciarNieve() {
    const canvas = document.getElementById("nieve");
    const ctx = canvas.getContext("2d");
    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ancho = 0;
    let alto = 0;
    let copos = [];

    function redimensionar() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ancho = window.innerWidth;
      alto = window.innerHeight;
      canvas.width = ancho * dpr;
      canvas.height = alto * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cantidad = Math.min(Math.floor((ancho * alto) / 15000), 90);
      copos = Array.from({ length: cantidad }, () => ({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        r: Math.random() * 2 + 0.7,
        vy: Math.random() * 0.55 + 0.22,
        vx: (Math.random() - 0.5) * 0.25,
        opacidad: Math.random() * 0.55 + 0.2,
        fase: Math.random() * Math.PI * 2,
      }));
    }

    function dibujar() {
      ctx.clearRect(0, 0, ancho, alto);
      for (const c of copos) {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 240, ${c.opacidad})`;
        ctx.fill();

        if (!reducirMovimiento) {
          c.fase += 0.01;
          c.y += c.vy;
          c.x += c.vx + Math.sin(c.fase) * 0.18;

          if (c.y > alto + 5) {
            c.y = -5;
            c.x = Math.random() * ancho;
          }
          if (c.x > ancho + 5) c.x = -5;
          if (c.x < -5) c.x = ancho + 5;
        }
      }

      if (!reducirMovimiento) {
        requestAnimationFrame(dibujar);
      }
    }

    redimensionar();
    dibujar();
    window.addEventListener("resize", redimensionar);
  }

  // ===================================================================
  //  ARRANQUE
  // ===================================================================
  cargarTextos();
  actualizarUIModoPrueba();
  renderizarGrid();
  iniciarNieve();
})();
