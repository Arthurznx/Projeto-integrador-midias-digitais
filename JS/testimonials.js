/* ==========================================================================
   TESTIMONIALS.JS - Carrossel Responsivo de Depoimentos Demonstrativos
   Finalidade: Renderizar os depoimentos cadastrados em JS/data.js e controlar
   a navegação por setas, indicadores de página, teclado e gestos de toque.
   ========================================================================== */

/**
 * Inicializa o carrossel de depoimentos quando presente na página atual.
 */
function inicializarDepoimentos() {
    const trilha = document.getElementById("trilha-depoimentos");
    const paginacao = document.getElementById("paginacao-depoimentos");
    const btnAnterior = document.getElementById("btn-depoimento-anterior");
    const btnProximo = document.getElementById("btn-depoimento-proximo");
    const janela = document.getElementById("carrossel-depoimentos");

    if (
        !trilha ||
        !paginacao ||
        !btnAnterior ||
        !btnProximo ||
        !janela ||
        typeof DEPOIMENTOS_CLIENTES === "undefined" ||
        DEPOIMENTOS_CLIENTES.length === 0
    ) {
        return;
    }

    const ajustarCaminho =
        typeof resolverCaminho === "function" ? resolverCaminho : (caminho) => caminho;

    let indiceAtual = 0;
    let toqueInicialX = 0;

    function obterSlidesVisiveis() {
        return window.innerWidth <= 960 ? 1 : 2;
    }

    function obterIndiceMaximo() {
        return Math.max(0, DEPOIMENTOS_CLIENTES.length - obterSlidesVisiveis());
    }

    function renderizarSlides() {
        trilha.innerHTML = "";

        DEPOIMENTOS_CLIENTES.forEach((depoimento) => {
            const slide = document.createElement("div");
            slide.className = "carrossel__slide";

            slide.innerHTML = `
                <article class="card-depoimento">
                    <div>
                        <span class="card-depoimento__aspas" aria-hidden="true">&ldquo;</span>
                        <p class="card-depoimento__texto">${depoimento.texto}</p>
                    </div>
                    <div class="card-depoimento__autor">
                        <img
                            src="${ajustarCaminho(depoimento.avatar)}"
                            alt="Avatar ilustrativo de ${depoimento.nome}"
                            class="card-depoimento__avatar"
                            loading="lazy">
                        <div>
                            <p class="card-depoimento__nome">${depoimento.nome}</p>
                            <p class="card-depoimento__empresa">${depoimento.empresa}</p>
                        </div>
                    </div>
                </article>
            `;

            trilha.appendChild(slide);
        });
    }

    function renderizarPaginacao() {
        paginacao.innerHTML = "";
        const totalPosicoes = obterIndiceMaximo() + 1;

        for (let i = 0; i < totalPosicoes; i += 1) {
            const ponto = document.createElement("button");
            ponto.type = "button";
            ponto.className = "carrossel__ponto";
            ponto.setAttribute("aria-label", `Ir para depoimento ${i + 1}`);
            ponto.addEventListener("click", () => irParaSlide(i));
            paginacao.appendChild(ponto);
        }
    }

    function irParaSlide(novoIndice) {
        const maximo = obterIndiceMaximo();

        if (novoIndice < 0) {
            indiceAtual = maximo;
        } else if (novoIndice > maximo) {
            indiceAtual = 0;
        } else {
            indiceAtual = novoIndice;
        }

        const percentualPorSlide = 100 / obterSlidesVisiveis();
        trilha.style.transform = `translateX(-${indiceAtual * percentualPorSlide}%)`;

        const pontos = paginacao.querySelectorAll(".carrossel__ponto");
        pontos.forEach((ponto, idx) => {
            const ativo = idx === indiceAtual;
            ponto.classList.toggle("carrossel__ponto--ativo", ativo);
            ponto.setAttribute("aria-current", ativo ? "true" : "false");
        });
    }

    btnAnterior.addEventListener("click", () => irParaSlide(indiceAtual - 1));
    btnProximo.addEventListener("click", () => irParaSlide(indiceAtual + 1));

    janela.setAttribute("tabindex", "0");
    janela.addEventListener("keydown", (evento) => {
        if (evento.key === "ArrowLeft") {
            irParaSlide(indiceAtual - 1);
        } else if (evento.key === "ArrowRight") {
            irParaSlide(indiceAtual + 1);
        }
    });

    janela.addEventListener(
        "touchstart",
        (evento) => {
            toqueInicialX = evento.changedTouches[0].clientX;
        },
        { passive: true }
    );

    janela.addEventListener(
        "touchend",
        (evento) => {
            const diferencaX = evento.changedTouches[0].clientX - toqueInicialX;
            if (Math.abs(diferencaX) > 45) {
                irParaSlide(diferencaX > 0 ? indiceAtual - 1 : indiceAtual + 1);
            }
        },
        { passive: true }
    );

    window.addEventListener("resize", () => {
        renderizarPaginacao();
        irParaSlide(Math.min(indiceAtual, obterIndiceMaximo()));
    });

    renderizarSlides();
    renderizarPaginacao();
    irParaSlide(0);
}
