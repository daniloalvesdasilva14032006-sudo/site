/* ==========================================================================
   ARCANJO TÊNIS — INTERATIVIDADE (FILTROS, BUSCA, TEMA E MODAL DE GUIAS 2D)
   ========================================================================== */

(() => {
  const html = document.documentElement;
  const btnTema = document.getElementById("btn-tema");
  const formBusca = document.getElementById("form-busca");
  const inputBusca = document.getElementById("input-busca");
  const btnLimparBusca = document.getElementById("btn-limpar-busca");
  const barraStatusBusca = document.getElementById("busca-status");
  const textoStatusBusca = document.getElementById("busca-status-texto");
  const btnResetBusca = document.getElementById("btn-reset-busca");

  const abas = document.querySelectorAll(".abas button[data-cat]");
  const linksCategoria = document.querySelectorAll("[data-nav-cat]");
  const cardsDestaques = document.querySelectorAll("#grade-destaques .card");
  const cardsOfertas = document.querySelectorAll("#grade-ofertas .card");
  const vazioDestaques = document.getElementById("vazio-destaques");
  const secaoOfertas = document.getElementById("ofertas");

  let categoriaAtiva = "todos";
  let termoBusca = "";

  /* ------------------------------------------------------------------------
     1. TEMA ESCURO (PADRÃO VERDE & PRETO) / CLARO
     ------------------------------------------------------------------------ */
  const temaSalvo = localStorage.getItem("arcanjo-tema");
  if (temaSalvo === "light") {
    html.setAttribute("data-theme", "light");
  }

  if (btnTema) {
    btnTema.addEventListener("click", () => {
      const atual = html.getAttribute("data-theme");
      const proximo = atual === "light" ? "dark" : "light";
      if (proximo === "light") {
        html.setAttribute("data-theme", "light");
      } else {
        html.removeAttribute("data-theme");
      }
      localStorage.setItem("arcanjo-tema", proximo);
    });
  }

  /* ------------------------------------------------------------------------
     2. NORMALIZAR TEXTO PARA BUSCA SEM ACENTOS
     ------------------------------------------------------------------------ */
  function normalizar(texto) {
    return (texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  /* ------------------------------------------------------------------------
     3. FILTROS POR CATEGORIA + BUSCA EM TEMPO REAL
     ------------------------------------------------------------------------ */
  function aplicarFiltros() {
    const q = normalizar(termoBusca);
    let visiveisDestaques = 0;
    let visiveisOfertas = 0;

    cardsDestaques.forEach((card) => {
      const cat = card.dataset.cat || "";
      const textoCard = normalizar(card.textContent);
      const passaCat = categoriaAtiva === "todos" || cat === categoriaAtiva;
      const passaBusca = !q || textoCard.includes(q);
      const mostrar = passaCat && passaBusca;
      card.hidden = !mostrar;
      if (mostrar) visiveisDestaques++;
    });

    cardsOfertas.forEach((card) => {
      const cat = card.dataset.cat || "";
      const textoCard = normalizar(card.textContent);
      const passaCat = categoriaAtiva === "todos" || cat === categoriaAtiva;
      const passaBusca = !q || textoCard.includes(q);
      const mostrar = passaCat && passaBusca;
      card.hidden = !mostrar;
      if (mostrar) visiveisOfertas++;
    });

    if (vazioDestaques) {
      vazioDestaques.classList.toggle("visivel", visiveisDestaques === 0);
    }

    if (secaoOfertas) {
      secaoOfertas.hidden = visiveisOfertas === 0 && (q !== "" || categoriaAtiva !== "todos");
    }

    if (barraStatusBusca && textoStatusBusca) {
      if (q) {
        const total = visiveisDestaques + visiveisOfertas;
        textoStatusBusca.innerHTML =
          total > 0
            ? `Encontrados <strong>${total}</strong> produtos para "<strong>${termoBusca.replace(/</g, "&lt;")}</strong>"`
            : `Nenhum produto encontrado para "<strong>${termoBusca.replace(/</g, "&lt;")}</strong>"`;
        barraStatusBusca.classList.add("ativo");
      } else {
        barraStatusBusca.classList.remove("ativo");
      }
    }

    if (btnLimparBusca) {
      btnLimparBusca.classList.toggle("visivel", termoBusca.length > 0);
    }
  }

  function selecionarCategoria(cat, rolarParaDestaques = false) {
    categoriaAtiva = cat;

    abas.forEach((btn) => {
      btn.classList.toggle("ativo", btn.dataset.cat === cat);
    });

    linksCategoria.forEach((link) => {
      link.classList.toggle("ativo", link.dataset.navCat === cat);
    });

    aplicarFiltros();

    if (rolarParaDestaques) {
      const secao = document.getElementById("destaques");
      if (secao) secao.scrollIntoView({ behavior: "smooth" });
    }
  }

  abas.forEach((btn) => {
    btn.addEventListener("click", () => {
      selecionarCategoria(btn.dataset.cat || "todos", false);
    });
  });

  linksCategoria.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      selecionarCategoria(link.dataset.navCat || "todos", true);
    });
  });

  if (inputBusca) {
    inputBusca.addEventListener("input", () => {
      termoBusca = inputBusca.value;
      aplicarFiltros();
    });
  }

  if (formBusca) {
    formBusca.addEventListener("submit", (e) => {
      e.preventDefault();
      termoBusca = inputBusca ? inputBusca.value : "";
      aplicarFiltros();
      const alvo = document.getElementById("destaques");
      if (alvo) alvo.scrollIntoView({ behavior: "smooth" });
    });
  }

  function limparBusca() {
    termoBusca = "";
    if (inputBusca) inputBusca.value = "";
    aplicarFiltros();
  }

  if (btnLimparBusca) btnLimparBusca.addEventListener("click", limparBusca);
  if (btnResetBusca) btnResetBusca.addEventListener("click", limparBusca);

  /* ------------------------------------------------------------------------
     4. MODAL DE LEITURA DOS GUIAS (PRANCHA 2D + TEXTO + GIF EM LOOPING)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("guia-modal");
  const modalTag = document.getElementById("modal-guia-tag");
  const modalTitulo = document.getElementById("modal-guia-titulo");
  const modalImgWrap = document.getElementById("modal-img-wrap");
  const modalImg = document.getElementById("modal-guia-img");
  const modalCorpo = document.getElementById("modal-guia-corpo");
  const btnFecharModal = document.getElementById("modal-fechar");

  function abrirGuia(card) {
    if (!modal) return;
    const tag = card.querySelector(".guia-tag")?.textContent || "OLHO DO COACH";
    const titulo = card.querySelector("h3")?.textContent || "";
    const img = card.querySelector(".guia-thumb img");
    const conteudo = card.querySelector(".guia-conteudo")?.innerHTML || "";
    const gifSrc = card.dataset.gif || "";
    const gifLabel = card.dataset.gifLabel || "COACH ARCANJO EM LOOPING";

    if (modalTag) modalTag.textContent = tag;
    if (modalTitulo) modalTitulo.textContent = titulo;
    if (modalImg && modalImgWrap) {
      if (img && img.getAttribute("src")) {
        modalImg.src = img.getAttribute("src");
        modalImg.alt = img.getAttribute("alt") || titulo;
        modalImgWrap.style.display = "block";
      } else {
        modalImgWrap.style.display = "none";
      }
    }
    if (modalCorpo) {
      let htmlFinal = conteudo;
      if (gifSrc) {
        htmlFinal += `
          <div class="modal-gif-box">
            <div class="modal-gif-head">
              <span>▶ ${gifLabel}</span>
              <span>GIF EM LOOPING</span>
            </div>
            <img src="${gifSrc}" alt="${gifLabel}" />
          </div>
        `;
      }
      modalCorpo.innerHTML = htmlFinal;
    }

    modal.showModal();
  }

  document.querySelectorAll(".guia-card").forEach((card) => {
    card.addEventListener("click", () => abrirGuia(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        abrirGuia(card);
      }
    });
  });

  // Clique nos cards de Animações em Looping abre o GIF ampliado (sem links de E-book)
  document.querySelectorAll(".gif-card[data-gif-view]").forEach((card) => {
    const abrirGif = () => {
      if (!modal) return;
      const tag = card.dataset.gifTag || "COACH ARCANJO 3D";
      const titulo = card.dataset.gifTitle || "";
      const desc = card.dataset.gifDesc || "";
      const gifSrc = card.dataset.gifView || "";

      if (modalTag) modalTag.textContent = tag;
      if (modalTitulo) modalTitulo.textContent = titulo;
      if (modalImgWrap) modalImgWrap.style.display = "none";
      if (modalCorpo) {
        modalCorpo.innerHTML = `
          <p>${desc}</p>
          <div class="modal-gif-box" style="margin-top:8px;">
            <div class="modal-gif-head">
              <span>▶ ${tag}</span>
              <span>GIF EM LOOPING</span>
            </div>
            <img src="${gifSrc}" alt="${titulo}" style="max-height:420px;" />
          </div>
        `;
      }
      modal.showModal();
    };
    card.addEventListener("click", abrirGif);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        abrirGif();
      }
    });
  });

  if (btnFecharModal && modal) {
    btnFecharModal.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  }
})();
