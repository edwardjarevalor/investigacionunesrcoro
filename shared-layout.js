(function () {
  function getPrefix() {
    var currentPath = window.location.pathname.replace(/\\/g, "/");
    var currentDir = currentPath.replace(/\/[^\/]*$/, "");
    var script = document.currentScript || document.querySelector('script[src*="shared-layout.js"]');
    if (!script || !script.src) return "./";

    var scriptPath;
    try {
      scriptPath = new URL(script.src, window.location.href).pathname.replace(/\\/g, "/");
    } catch (e) {
      return "./";
    }

    var rootDir = scriptPath.replace(/\/[^\/]*$/, "");
    var currentParts = currentDir.split("/").filter(Boolean);
    var rootParts = rootDir.split("/").filter(Boolean);
    var common = 0;

    while (
      common < currentParts.length &&
      common < rootParts.length &&
      currentParts[common] === rootParts[common]
    ) {
      common += 1;
    }

    var up = currentParts.length - common;
    return up > 0 ? new Array(up + 1).join("../") : "";
  }

  function createHeader(prefix) {
    var wrapper = document.createElement("div");
    wrapper.innerHTML = [
      '<header class="top-header">',
      '  <div class="container top-header-grid">',
      '    <a class="brand-link" href="' + prefix + 'index.html">',
      '      <img class="brand-banner" src="' + prefix + 'Base/unesr-coro-banner.png" alt="Logo UNESR Núcleo Coro">',
      "    </a>",
      '    <div class="portal-title"><h1>Portal de Investigación y Producción Intelectual</h1></div>',
      "  </div>",
      "</header>",
      '<header class="main-header">',
      '  <div class="container nav-wrap">',
      '    <button class="menu-toggle" id="menuToggle" aria-label="Abrir menú">☰ Menú</button>',
      '    <nav class="main-nav" id="mainNav">',
      '      <ul class="nav-list">',
      '        <li><a href="' + prefix + 'index.html">Inicio</a></li>',
      '        <li class="has-dropdown"><button type="button" class="dropdown-toggle">Institucional</button><ul class="dropdown-menu">',
      '          <li><a href="' + prefix + 'institucional/quienes-somos/index.html">Quiénes somos</a></li>',
      '          <li><a href="' + prefix + 'institucional/resena/index.html">Reseña</a></li>',
      '          <li><a href="' + prefix + 'institucional/mision/index.html">Misión</a></li>',
      '          <li><a href="' + prefix + 'institucional/vision/index.html">Visión</a></li>',
      '          <li><a href="' + prefix + 'institucional/objetivos/index.html">Objetivos</a></li>',
      "        </ul></li>",
      '        <li class="has-dropdown"><button type="button" class="dropdown-toggle">Investigadores</button><ul class="dropdown-menu">',
      '          <li><a href="' + prefix + 'investigadores/directorio/index.html">Directorio</a></li>',
      '          <li><a href="' + prefix + 'investigadores/perfiles-academicos/index.html">Perfiles académicos</a></li>',
      '          <li><a href="' + prefix + 'investigadores/areas-especializacion/index.html">Áreas de especialización</a></li>',
      "        </ul></li>",
      '        <li class="has-dropdown"><button type="button" class="dropdown-toggle">Investigación</button><ul class="dropdown-menu">',
      '          <li><a href="' + prefix + 'investigacion/lineas-de-investigacion/index.html">Líneas de investigación</a></li>',
      '          <li><a href="' + prefix + 'investigacion/proyectos/index.html">Proyectos</a></li>',
      '          <li><a href="' + prefix + 'investigacion/grupos-de-investigacion/index.html">Grupos de investigación</a></li>',
      "        </ul></li>",
      '        <li class="has-dropdown"><button type="button" class="dropdown-toggle">Producción científica</button><ul class="dropdown-menu">',
      '          <li><a href="' + prefix + 'produccion-cientifica/articulos/index.html">Artículos</a></li>',
      '          <li><a href="' + prefix + 'produccion-cientifica/libros/index.html">Libros</a></li>',
      '          <li><a href="' + prefix + 'produccion-cientifica/capitulos/index.html">Capítulos</a></li>',
      '          <li><a href="' + prefix + 'produccion-cientifica/ponencias/index.html">Ponencias</a></li>',
      '          <li><a href="' + prefix + 'produccion-cientifica/otras-publicaciones/index.html">Otras publicaciones</a></li>',
      "        </ul></li>",
      '        <li class="has-dropdown"><button type="button" class="dropdown-toggle">Galería</button><ul class="dropdown-menu">',
      '          <li><a href="' + prefix + 'galeria/fotografias/index.html">Fotografías</a></li>',
      '          <li><a href="' + prefix + 'galeria/posteres-cientificos/index.html">Pósteres científicos</a></li>',
      '          <li><a href="' + prefix + 'galeria/actividades-academicas/index.html">Actividades académicas</a></li>',
      "        </ul></li>",
      '        <li class="has-dropdown"><button type="button" class="dropdown-toggle">Multimedia</button><ul class="dropdown-menu">',
      '          <li><a href="' + prefix + 'multimedia/entrevistas/index.html">Entrevistas</a></li>',
      '          <li><a href="' + prefix + 'multimedia/conferencias/index.html">Conferencias</a></li>',
      '          <li><a href="' + prefix + 'multimedia/seminarios-videos/index.html">Seminarios y videos</a></li>',
      "        </ul></li>",
      '        <li class="has-dropdown"><button type="button" class="dropdown-toggle">Noticias y eventos</button><ul class="dropdown-menu">',
      '          <li><a href="' + prefix + 'noticias-eventos/noticias/index.html">Noticias</a></li>',
      '          <li><a href="' + prefix + 'noticias-eventos/convocatorias/index.html">Convocatorias</a></li>',
      '          <li><a href="' + prefix + 'noticias-eventos/jornadas/index.html">Jornadas</a></li>',
      '          <li><a href="' + prefix + 'noticias-eventos/congresos/index.html">Congresos</a></li>',
      "        </ul></li>",
      '        <li class="has-dropdown"><button type="button" class="dropdown-toggle">Redes sociales</button><ul class="dropdown-menu">',
      '          <li><a href="' + prefix + 'multimedia/youtube/index.html">YouTube</a></li>',
      '          <li><a href="' + prefix + 'redes-sociales/x/index.html">X</a></li>',
      '          <li><a href="' + prefix + 'redes-sociales/linkedin/index.html">LinkedIn</a></li>',
      "        </ul></li>",
      '        <li class="has-dropdown"><button type="button" class="dropdown-toggle">Contacto</button><ul class="dropdown-menu">',
      '          <li><a href="' + prefix + 'contacto/informacion-institucional/index.html">Información institucional</a></li>',
      '          <li><a href="' + prefix + 'contacto/formulario/index.html">Formulario</a></li>',
      '          <li><a href="' + prefix + 'contacto/ubicacion/index.html">Ubicación</a></li>',
      "        </ul></li>",
      "      </ul>",
      "    </nav>",
      "  </div>",
      "</header>"
    ].join("");
    return wrapper;
  }

  function bindBannerFallback(prefix) {
    var banner = document.querySelector(".brand-banner");
    if (!banner) return;

    var candidates = [
      prefix + "Base/unesr-coro-banner.png",
      prefix + "base/unesr-coro-banner.png"
    ];

    if (window.location.protocol.indexOf("http") === 0) {
      var firstSegment = window.location.pathname.split("/").filter(Boolean)[0];
      if (firstSegment) {
        candidates.push("/" + firstSegment + "/Base/unesr-coro-banner.png");
      }
    }

    var uniqueCandidates = candidates.filter(function (value, index, self) {
      return self.indexOf(value) === index;
    });

    var currentIndex = uniqueCandidates.indexOf(banner.getAttribute("src"));
    if (currentIndex < 0) currentIndex = 0;

    banner.addEventListener("error", function () {
      currentIndex += 1;
      if (currentIndex < uniqueCandidates.length) {
        banner.setAttribute("src", uniqueCandidates[currentIndex]);
      }
    });
  }

  function createFooter(prefix) {
    var footer = document.createElement("footer");
    footer.className = "home-footer";
    footer.innerHTML =
      '<div class="container footer-inner">' +
      "<div>© 2026 Universidad Nacional Experimental Simón Rodríguez - Núcleo Coro</div>" +
      '<div><a href="mailto:xxxx@unesrcoro.edu.ve">xxxx@unesrcoro.edu.ve</a><br><span class="footer-social">' +
      '<a class="yt" href="' + prefix + 'multimedia/youtube/index.html" aria-label="YouTube">▶</a>' +
      '<a class="xx" href="' + prefix + 'redes-sociales/x/index.html" aria-label="X">x</a>' +
      '<a class="ln" href="' + prefix + 'redes-sociales/linkedin/index.html" aria-label="LinkedIn">in</a>' +
      "</span></div>" +
      "</div>";
    return footer;
  }

  function bindMenu() {
    var menuToggle = document.getElementById("menuToggle");
    var mainNav = document.getElementById("mainNav");
    var dropdownToggles = Array.prototype.slice.call(document.querySelectorAll(".dropdown-toggle"));

    if (menuToggle && mainNav) {
      menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("open");
      });
    }

    dropdownToggles.forEach(function (toggle) {
      toggle.addEventListener("click", function () {
        var parent = toggle.closest(".has-dropdown");
        var isOpen = parent.classList.contains("open");
        dropdownToggles.forEach(function (item) {
          item.closest(".has-dropdown").classList.remove("open");
        });
        if (!isOpen) parent.classList.add("open");
      });
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".has-dropdown")) {
        dropdownToggles.forEach(function (toggle) {
          toggle.closest(".has-dropdown").classList.remove("open");
        });
      }
    });
  }

  function markActiveMenu() {
    var current = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-list a[href]"));
    var best = null;
    var bestLen = -1;

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;
      var targetPath;
      try {
        targetPath = new URL(href, window.location.href).pathname.replace(/\\/g, "/").toLowerCase();
      } catch (e) {
        return;
      }
      if (current.indexOf(targetPath) !== -1 && targetPath.length > bestLen) {
        best = link;
        bestLen = targetPath.length;
      }
    });

    if (!best) return;
    best.classList.add("active");
    var dropdown = best.closest(".has-dropdown");
    if (dropdown) {
      var btn = dropdown.querySelector(".dropdown-toggle");
      if (btn) btn.classList.add("active");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var main = document.querySelector("main");
    if (!main) return;
    if (document.querySelector(".top-header") || document.querySelector(".main-header")) return;
    var prefix = getPrefix();
    var header = createHeader(prefix);
    main.parentNode.insertBefore(header, main);
    bindBannerFallback(prefix);
    main.parentNode.insertBefore(createFooter(prefix), main.nextSibling);
    bindMenu();
    markActiveMenu();
  });
})();
