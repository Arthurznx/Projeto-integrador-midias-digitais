/* ==========================================================================
   NAVIGATION.JS - Navegação entre Subpáginas, Menu Mobile e Caminhos Relativos
   Finalidade: Gerenciar o menu padronizado em todas as páginas, resolver
   caminhos relativos entre a raiz e a pasta /paginas/, destacar a página
   atualmente acessada, controlar o menu mobile e manter o cabeçalho sticky.
   ========================================================================== */

/**
 * Retorna o prefixo relativo para voltar à raiz do projeto a partir da página atual.
 * Páginas dentro de /paginas/ utilizam data-base=".." no elemento <body>.
 * @returns {string} "../" nas subpáginas ou "" na página inicial.
 */
function obterPrefixoRaiz() {
    return document.body && document.body.dataset.base === ".." ? "../" : "";
}

/**
 * Converte um caminho da raiz (ex: "assets/logo/logo.svg" ou "paginas/sobre.html")
 * para o caminho relativo correto na página em exibição.
 * @param {string} caminhoDaRaiz
 * @returns {string}
 */
function resolverCaminho(caminhoDaRaiz) {
    if (!caminhoDaRaiz || /^(https?:|mailto:|tel:|#|\.\.\/)/i.test(caminhoDaRaiz)) {
        return caminhoDaRaiz;
    }
    return `${obterPrefixoRaiz()}${caminhoDaRaiz}`;
}

/**
 * Inicializa toda a lógica de navegação global entre subpáginas e menu responsivo.
 */
function inicializarNavegacao() {
    const cabecalho = document.getElementById("cabecalho");
    const botaoMobile = document.getElementById("botao-menu-mobile");
    const menuPrincipal = document.getElementById("menu-principal");
    const paginaAtual = document.body ? document.body.dataset.pagina : "inicio";

    if (!cabecalho || !botaoMobile || !menuPrincipal) {
        return;
    }

    // Sincroniza os links do menu principal a partir de MENU_NAVEGACAO (JS/data.js)
    // garantindo consistência global e identificação visual da página atual.
    const listaNavegacao = menuPrincipal.querySelector(".navegacao__lista");
    if (listaNavegacao && typeof MENU_NAVEGACAO !== "undefined") {
        const linksHtml = MENU_NAVEGACAO.map((item) => {
            const ativo = item.id === paginaAtual;
            const classeAtivo = ativo ? " navegacao__link--ativo" : "";
            const ariaCurrent = ativo ? ' aria-current="page"' : "";
            return `<li><a href="${resolverCaminho(item.caminho)}" class="navegacao__link${classeAtivo}"${ariaCurrent}>${item.rotulo}</a></li>`;
        }).join("");

        const ctaMobileHtml = `
            <li class="navegacao__cta-mobile">
                <a href="${resolverCaminho("paginas/contato.html")}" class="botao botao--cabecalho">Vamos conversar</a>
            </li>
        `;

        listaNavegacao.innerHTML = `${linksHtml}${ctaMobileHtml}`;
    }

    // Ajusta o destino do logotipo e do botão de destaque do cabeçalho
    const linkLogo = cabecalho.querySelector(".cabecalho__logo");
    if (linkLogo) {
        linkLogo.setAttribute("href", resolverCaminho("index.html"));
    }

    const botaoContatoCabecalho = cabecalho.querySelector(".cabecalho__acoes .botao--cabecalho");
    if (botaoContatoCabecalho) {
        botaoContatoCabecalho.setAttribute("href", resolverCaminho("paginas/contato.html"));
    }

    /**
     * Abre ou fecha a gaveta de navegação em dispositivos móveis.
     * @param {boolean} forcarFechamento - Quando verdadeiro, força o fechamento do menu.
     */
    function alternarMenuMobile(forcarFechamento = false) {
        const estaAberto = menuPrincipal.classList.contains("navegacao--aberta");
        const proximoEstado = forcarFechamento ? false : !estaAberto;

        menuPrincipal.classList.toggle("navegacao--aberta", proximoEstado);
        botaoMobile.setAttribute("aria-expanded", String(proximoEstado));
        botaoMobile.setAttribute(
            "aria-label",
            proximoEstado ? "Fechar menu de navegação" : "Abrir menu de navegação"
        );

        document.body.style.overflow = proximoEstado ? "hidden" : "";
    }

    botaoMobile.addEventListener("click", () => alternarMenuMobile(false));

    // Fecha o menu mobile ao pressionar Escape
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && menuPrincipal.classList.contains("navegacao--aberta")) {
            alternarMenuMobile(true);
            botaoMobile.focus();
        }
    });

    // Fecha automaticamente o menu mobile se a tela voltar para desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 960 && menuPrincipal.classList.contains("navegacao--aberta")) {
            alternarMenuMobile(true);
        }
    });

    // Fecha o menu mobile ao clicar em qualquer link interno de navegação
    menuPrincipal.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            if (menuPrincipal.classList.contains("navegacao--aberta")) {
                alternarMenuMobile(true);
            }
        });
    });

    // Mantém rolagem suave para âncoras internas dentro da mesma página (quando houver)
    document.querySelectorAll('a[href^="#"]').forEach((linkAncora) => {
        linkAncora.addEventListener("click", (evento) => {
            const destinoId = linkAncora.getAttribute("href");
            if (!destinoId || destinoId === "#") {
                return;
            }
            const alvo = document.querySelector(destinoId);
            if (!alvo) {
                return;
            }
            evento.preventDefault();
            alvo.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });

    // Atualiza aparência do cabeçalho sticky conforme o visitante rola a página
    function atualizarEstadoCabecalho() {
        cabecalho.classList.toggle("cabecalho--rolado", window.scrollY > 24);
    }

    window.addEventListener("scroll", atualizarEstadoCabecalho, { passive: true });
    atualizarEstadoCabecalho();
}
