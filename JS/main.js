/* ==========================================================================
   MAIN.JS - Orquestração Multi-Página, Conteúdos Dinâmicos e Modal Global
   Finalidade: Inicializar todas as páginas (index.html e paginas/*.html),
   sincronizar rodapé/contatos globais, renderizar serviços, equipe,
   resultados, modais interativos e ativar o botão flutuante do WhatsApp.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const ajustarCaminho =
        typeof resolverCaminho === "function" ? resolverCaminho : (caminho) => caminho;

    const modal = document.getElementById("modal-global");
    const modalFechar = document.getElementById("modal-fechar");
    const modalEtiqueta = document.getElementById("modal-etiqueta");
    const modalTitulo = document.getElementById("modal-titulo");
    const modalImagem = document.getElementById("modal-imagem");
    const modalConteudo = document.getElementById("modal-conteudo");
    const modalRodape = document.getElementById("modal-rodape");

    let ultimoElementoFocado = null;
    let limparEventosModal = null;

    /**
     * Abre o modal global para serviços, projetos ou privacidade.
     * @param {Object} opcoes
     */
    function abrirModal({
        etiqueta,
        titulo,
        imagem = "",
        imagemAlt = "",
        htmlConteudo,
        htmlRodape = "",
        larguraAmpliada = false
    }) {
        if (!modal) {
            return;
        }

        if (typeof limparEventosModal === "function") {
            limparEventosModal();
            limparEventosModal = null;
        }

        ultimoElementoFocado = document.activeElement;
        modal.classList.toggle("modal--projeto", Boolean(larguraAmpliada));
        modalEtiqueta.textContent = etiqueta;
        modalTitulo.textContent = titulo;
        modalConteudo.innerHTML = htmlConteudo;
        modalRodape.innerHTML = htmlRodape;

        if (imagem) {
            modalImagem.src = ajustarCaminho(imagem);
            modalImagem.alt = imagemAlt;
            modalImagem.hidden = false;
        } else {
            modalImagem.hidden = true;
            modalImagem.src = "";
        }

        modal.classList.add("modal--aberto");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        modalFechar.focus();
    }

    function fecharModal() {
        if (!modal || !modal.classList.contains("modal--aberto")) {
            return;
        }

        if (typeof pausarMidiasContainer === "function") {
            pausarMidiasContainer(modalConteudo);
        }

        if (typeof limparEventosModal === "function") {
            limparEventosModal();
            limparEventosModal = null;
        }

        modal.classList.remove("modal--aberto", "modal--projeto");
        modal.setAttribute("aria-hidden", "true");
        modalConteudo.innerHTML = "";
        modalRodape.innerHTML = "";
        document.body.style.overflow = "";

        if (ultimoElementoFocado && typeof ultimoElementoFocado.focus === "function") {
            ultimoElementoFocado.focus();
        }
    }

    if (modal && modalFechar) {
        modalFechar.addEventListener("click", fecharModal);
        modal.addEventListener("click", (evento) => {
            if (evento.target === modal) {
                fecharModal();
            }
        });
        document.addEventListener("keydown", (evento) => {
            if (evento.key === "Escape" && modal.classList.contains("modal--aberto")) {
                fecharModal();
            }
        });
    }

    /**
     * Aplica configurações institucionais, logotipos, links de contato e rodapé
     * em qualquer página do website respeitando caminhos relativos.
     */
    function aplicarConfiguracoesGlobais() {
        if (typeof AGENCIA_CONFIG === "undefined") {
            return;
        }

        const logoCabecalho = document.getElementById("logo-cabecalho");
        const logoRodape = document.getElementById("logo-rodape");
        const heroDescricao = document.getElementById("hero-descricao-institucional");
        const rodapeLogoLink = document.getElementById("rodape-logo-link");
        const rodapeDescricao = document.getElementById("rodape-descricao");
        const rodapeDireitos = document.getElementById("rodape-direitos");

        if (logoCabecalho) {
            logoCabecalho.src = ajustarCaminho(AGENCIA_CONFIG.logoClaro);
            logoCabecalho.alt = `Logotipo ${AGENCIA_CONFIG.nome}`;
        }
        if (logoRodape) {
            logoRodape.src = ajustarCaminho(AGENCIA_CONFIG.logoClaro);
            logoRodape.alt = `Logotipo ${AGENCIA_CONFIG.nome}`;
        }
        if (rodapeLogoLink) {
            rodapeLogoLink.setAttribute("href", ajustarCaminho("index.html"));
        }
        if (heroDescricao) {
            heroDescricao.textContent = AGENCIA_CONFIG.descricaoHero;
        }
        if (rodapeDescricao) {
            rodapeDescricao.textContent = AGENCIA_CONFIG.descricaoInstitucional;
        }
        if (rodapeDireitos) {
            rodapeDireitos.innerHTML = `&copy; ${AGENCIA_CONFIG.anoDireitos} ${AGENCIA_CONFIG.nome}. Todos os direitos reservados.`;
        }

        // Links rápidos do rodapé sincronizados a partir de MENU_NAVEGACAO
        const rodapeLinksRapidos = document.getElementById("rodape-links-rapidos");
        if (rodapeLinksRapidos && typeof MENU_NAVEGACAO !== "undefined") {
            rodapeLinksRapidos.innerHTML = MENU_NAVEGACAO.map(
                (item) => `<li><a href="${ajustarCaminho(item.caminho)}" class="rodape__link">${item.rotulo}</a></li>`
            ).join("");
        }

        // Atalhos de serviços no rodapé direcionando para a subpágina de Serviços
        const rodapeServicos = document.getElementById("rodape-servicos");
        if (rodapeServicos && typeof SERVICOS_AGENCIA !== "undefined") {
            rodapeServicos.innerHTML = SERVICOS_AGENCIA.slice(0, 6)
                .map(
                    (servico) =>
                        `<li><a href="${ajustarCaminho("paginas/servicos.html")}#${servico.id}" class="rodape__link">${servico.nome}</a></li>`
                )
                .join("");
        }

        // Canais de contato na página de Contato
        const contatoCanais = document.getElementById("contato-canais");
        if (contatoCanais) {
            contatoCanais.innerHTML = `
                <a href="mailto:${AGENCIA_CONFIG.contato.email}" class="contato__canal">
                    <span class="contato__canal-icone" aria-hidden="true">&#9993;</span>
                    <div>
                        <span class="contato__canal-rotulo">E-mail institucional</span>
                        <span class="contato__canal-valor">${AGENCIA_CONFIG.contato.email}</span>
                    </div>
                </a>
                <div class="contato__canal">
                    <span class="contato__canal-icone" aria-hidden="true">&#9742;</span>
                    <div>
                        <span class="contato__canal-rotulo">WhatsApp oficial</span>
                        <span class="contato__canal-valor">${AGENCIA_CONFIG.contato.telefone}</span>
                    </div>
                </div>
                <div class="contato__canal">
                    <span class="contato__canal-icone" aria-hidden="true">&#9873;</span>
                    <div>
                        <span class="contato__canal-rotulo">Endereço &amp; Atendimento</span>
                        <span class="contato__canal-valor">${AGENCIA_CONFIG.contato.endereco}</span>
                    </div>
                </div>
            `;
        }

        // Redes sociais no Contato e no Rodapé
        const iconeWhatsAppSocialSvg = `
            <svg class="botao-social__icone" viewBox="0 0 32 32" width="17" height="17" aria-hidden="true" focusable="false">
                <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16.01c0 2.26.59 4.47 1.71 6.41L3.1 28.8l6.54-1.72a12.74 12.74 0 0 0 6.37 1.69h.01c7.06 0 12.8-5.74 12.8-12.8S23.07 3.2 16.01 3.2zm0 23.4h-.01a10.56 10.56 0 0 1-5.39-1.48l-.39-.23-3.88 1.02 1.04-3.78-.25-.39a10.58 10.58 0 0 1-1.63-5.65c0-5.85 4.76-10.61 10.61-10.61 2.83 0 5.5 1.1 7.5 3.11a10.54 10.54 0 0 1 3.1 7.5c0 5.85-4.76 10.61-10.6 10.61zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2-.13.61-.37 1.89-1.26 2.16-2.48.27-1.22.27-2.26.19-2.48-.08-.21-.29-.34-.61-.5z"/>
            </svg>
        `;

        const iconeInstagramSocialSvg = `
            <svg class="botao-social__icone" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.85A3.9 3.9 0 0 0 3.85 7.75v8.5a3.9 3.9 0 0 0 3.9 3.9h8.5a3.9 3.9 0 0 0 3.9-3.9v-8.5a3.9 3.9 0 0 0-3.9-3.9h-8.5zM12 7.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.85a3.05 3.05 0 1 0 0 6.1 3.05 3.05 0 0 0 0-6.1zm5.2-3.4a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z"/>
            </svg>
        `;

        [document.getElementById("contato-redes"), document.getElementById("rodape-redes")].forEach(
            (container) => {
                if (!container) {
                    return;
                }
                container.innerHTML = AGENCIA_CONFIG.redesSociais
                    .map((rede) => {
                        const chaveRede = String(rede.id || rede.nome || "").trim().toLowerCase();
                        const ehWhatsApp = chaveRede === "whatsapp";
                        const ehInstagram = chaveRede === "instagram";
                        const urlConfigurada = String(rede.url || "").trim();

                        if (ehWhatsApp) {
                            const hrefWhatsApp =
                                urlConfigurada ||
                                (typeof gerarLinkWhatsApp === "function" ? gerarLinkWhatsApp() : "#");
                            const atributoPadrao = urlConfigurada ? "" : " data-whatsapp-link";

                            return `
                                <a
                                    href="${hrefWhatsApp}"${atributoPadrao}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="botao-social botao-social--whatsapp"
                                    aria-label="${rede.nome} (${rede.usuario})">
                                    ${iconeWhatsAppSocialSvg}
                                    <span>${rede.nome}</span>
                                </a>
                            `;
                        }

                        if (ehInstagram) {
                            const hrefInstagram = urlConfigurada || "#";
                            const atributosExtras = urlConfigurada
                                ? 'target="_blank" rel="noopener noreferrer"'
                                : 'aria-disabled="true"';

                            return `
                                <a
                                    href="${hrefInstagram}"
                                    ${atributosExtras}
                                    class="botao-social botao-social--instagram"
                                    aria-label="${rede.nome} (${rede.usuario})">
                                    ${iconeInstagramSocialSvg}
                                    <span>${rede.nome}</span>
                                </a>
                            `;
                        }

                        return `
                            <a
                                href="${urlConfigurada || "#"}"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="botao-social"
                                aria-label="${rede.nome} (${rede.usuario})">
                                <span>${rede.nome}</span>
                            </a>
                        `;
                    })
                    .join("");
            }
        );

        // Informações de contato no rodapé
        const rodapeContato = document.getElementById("rodape-contato");
        if (rodapeContato) {
            rodapeContato.innerHTML = `
                <li><a href="mailto:${AGENCIA_CONFIG.contato.email}" class="rodape__link">${AGENCIA_CONFIG.contato.email}</a></li>
                <li><span class="rodape__link">${AGENCIA_CONFIG.contato.telefone}</span></li>
                <li><span class="rodape__link">${AGENCIA_CONFIG.contato.endereco}</span></li>
                <li><span class="rodape__link">${AGENCIA_CONFIG.contato.horario}</span></li>
            `;
        }
    }

    /**
     * Renderiza os serviços em modo prévia (Home) ou completo (paginas/servicos.html).
     */
    function renderizarServicos() {
        const gradeServicos = document.getElementById("lista-servicos");
        if (!gradeServicos || typeof SERVICOS_AGENCIA === "undefined") {
            return;
        }

        const limite = Number(gradeServicos.getAttribute("data-limite")) || 0;
        const modoDetalhado = gradeServicos.getAttribute("data-modo") === "detalhado";
        const lista = limite > 0 ? SERVICOS_AGENCIA.slice(0, limite) : SERVICOS_AGENCIA;

        gradeServicos.innerHTML = "";

        lista.forEach((servico) => {
            const card = document.createElement("article");
            card.id = servico.id;
            card.className = modoDetalhado
                ? "card-servico card-servico--detalhado revelar"
                : "card-servico revelar";

            if (modoDetalhado) {
                const beneficiosHtml = servico.beneficios.map((b) => `<li>${b}</li>`).join("");
                const mensagemWhatsApp = `Olá! Tenho interesse no serviço "${servico.nome}" e gostaria de solicitar mais informações.`;
                const urlWhatsApp =
                    typeof gerarLinkWhatsApp === "function"
                        ? gerarLinkWhatsApp(mensagemWhatsApp)
                        : "#";

                card.innerHTML = `
                    <div class="card-servico__topo">
                        <div class="card-servico__icone" aria-hidden="true">${servico.iconeSvg}</div>
                        <span class="card-servico__numero">${servico.numero}</span>
                    </div>
                    <h3 class="card-servico__titulo">${servico.nome}</h3>
                    <p class="card-servico__descricao">${servico.resumo}</p>

                    <div class="card-servico__bloco">
                        <span class="card-servico__subtitulo">Benefícios principais</span>
                        <ul class="card-servico__beneficios">${beneficiosHtml}</ul>
                    </div>

                    <div>
                        <span class="card-servico__subtitulo">Objetivo estratégico</span>
                        <p class="card-servico__objetivo">${servico.objetivoEstrategico}</p>
                    </div>

                    <div class="card-servico__rodape">
                        <a
                            href="${urlWhatsApp}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="botao botao--whatsapp-card"
                            aria-label="Solicitar informações sobre ${servico.nome} pelo WhatsApp">
                            Solicitar via WhatsApp
                        </a>
                        <button type="button" class="botao-card" data-servico-id="${servico.id}">
                            Ver entregáveis <span aria-hidden="true">&#8594;</span>
                        </button>
                    </div>
                `;
            } else {
                card.innerHTML = `
                    <div class="card-servico__topo">
                        <div class="card-servico__icone" aria-hidden="true">${servico.iconeSvg}</div>
                        <span class="card-servico__numero">${servico.numero}</span>
                    </div>
                    <h3 class="card-servico__titulo">${servico.nome}</h3>
                    <p class="card-servico__descricao">${servico.resumo}</p>
                    <button type="button" class="botao-card" data-servico-id="${servico.id}">
                        Saiba mais <span aria-hidden="true">&#8594;</span>
                    </button>
                `;
            }

            const btnDetalhes = card.querySelector("[data-servico-id]");
            if (btnDetalhes) {
                btnDetalhes.addEventListener("click", () => abrirDetalhesServico(servico));
            }

            gradeServicos.appendChild(card);
        });
    }

    function abrirDetalhesServico(servico) {
        const itensLista = servico.entregaveis.map((item) => `<li>${item}</li>`).join("");
        const urlContatoServico = `${ajustarCaminho("paginas/contato.html")}?servico=${encodeURIComponent(servico.nome)}`;
        const urlWhatsApp =
            typeof gerarLinkWhatsApp === "function"
                ? gerarLinkWhatsApp(`Olá! Gostaria de saber mais sobre o serviço "${servico.nome}".`)
                : "#";

        abrirModal({
            etiqueta: `Serviço ${servico.numero}`,
            titulo: servico.nome,
            htmlConteudo: `
                <p>${servico.resumo}</p>
                <p><strong>Objetivo estratégico:</strong> ${servico.objetivoEstrategico}</p>
                <p><strong>Indicado para:</strong> ${servico.publicoIdeal}</p>
                <div>
                    <strong>Principais entregas incluídas:</strong>
                    <ul class="modal__lista" style="margin-top:0.65rem;">${itensLista}</ul>
                </div>
            `,
            htmlRodape: `
                <a href="${urlContatoServico}" class="botao botao--primario">
                    Solicitar orçamento
                </a>
                <a href="${urlWhatsApp}" target="_blank" rel="noopener noreferrer" class="botao botao--secundario-escuro">
                    Falar no WhatsApp
                </a>
            `
        });
    }

    /**
     * Abre a janela de detalhes de um projeto com carrossel próprio de imagens e vídeos
     * e área exclusiva para o link externo ("Acessar projeto").
     * @param {Object} projeto
     * @param {number} [indiceInicial=0]
     */
    function abrirDetalhesProjeto(projeto, indiceInicial = 0) {
        if (typeof pausarMidiasContainer === "function") {
            pausarMidiasContainer(document);
        }

        const listaEntregas = (Array.isArray(projeto.entregas) ? projeto.entregas : [])
            .map((entrega) => String(entrega || "").trim())
            .filter(Boolean);
        const entregasHtml = listaEntregas.map((entrega) => `<li>${entrega}</li>`).join("");
        const urlContato = ajustarCaminho("paginas/contato.html");
        const nomeProjeto = String(projeto.nome || projeto.titulo || "").trim();
        const descricaoTexto = String(projeto.descricao || projeto.descricaoCurta || "").trim();
        const desafioTexto = String(projeto.desafio || "").trim();
        const solucaoTexto = String(projeto.solucao || "").trim();
        const listaMidias =
            typeof obterMidiasProjeto === "function"
                ? obterMidiasProjeto(projeto)
                : (Array.isArray(projeto.imagens) && projeto.imagens.length > 0
                      ? projeto.imagens
                      : [projeto.imagem].filter(Boolean)
                  ).map((src) => ({ tipo: "imagem", modo: "imagem", src }));

        const possuiVideos = listaMidias.some((item) => item.tipo === "video");
        const possuiImagens = listaMidias.some((item) => item.tipo === "imagem");
        const tituloGaleriaAria =
            possuiVideos && possuiImagens
                ? `Galeria de imagens e vídeos de ${nomeProjeto}`
                : possuiVideos
                  ? `Galeria de vídeos de ${nomeProjeto}`
                  : `Galeria de imagens de ${nomeProjeto}`;

        const slideInicial =
            listaMidias.length > 0
                ? Math.max(0, Math.min(Number(indiceInicial) || 0, listaMidias.length - 1))
                : 0;
        const linkProjeto = String(projeto.link || projeto.url || "").trim();

        // Monta os slides do carrossel exclusivo (imagens e vídeos) do projeto selecionado
        const slidesHtml = listaMidias
            .map((midia, idx) =>
                typeof renderizarSlideMidiaHtml === "function"
                    ? renderizarSlideMidiaHtml(midia, idx, listaMidias.length, nomeProjeto, ajustarCaminho, "modal")
                    : `
                        <div class="modal-carrossel__slide">
                            <img
                                src="${ajustarCaminho(midia.src)}"
                                alt="${nomeProjeto} — imagem ${idx + 1} de ${listaMidias.length}"
                                class="modal-carrossel__imagem"
                                loading="lazy">
                        </div>
                    `
            )
            .join("");

        const possuiMultiplas = listaMidias.length > 1;
        const controlesCarrosselHtml = possuiMultiplas
            ? `
                <button
                    type="button"
                    class="modal-carrossel__seta modal-carrossel__seta--anterior"
                    id="modal-carrossel-anterior"
                    aria-label="Mídia anterior de ${nomeProjeto}">
                    &#8249;
                </button>
                <button
                    type="button"
                    class="modal-carrossel__seta modal-carrossel__seta--proximo"
                    id="modal-carrossel-proximo"
                    aria-label="Próxima mídia de ${nomeProjeto}">
                    &#8250;
                </button>
            `
            : "";

        const obterRotuloContadorModal = (idx) => {
            const itemAtual = listaMidias[idx];
            const sufixoTipo = itemAtual && itemAtual.tipo === "video" ? " • Vídeo" : "";
            return `${idx + 1} / ${listaMidias.length}${sufixoTipo}`;
        };

        const barraIndicadoresHtml = possuiMultiplas
            ? `
                <div class="modal-carrossel__barra">
                    <div class="modal-carrossel__pontos" id="modal-carrossel-pontos" role="tablist" aria-label="Selecionar mídia de ${nomeProjeto}">
                        ${listaMidias
                            .map(
                                (item, idx) => `
                            <button
                                type="button"
                                class="modal-carrossel__ponto${item.tipo === "video" ? " modal-carrossel__ponto--video" : ""}${idx === slideInicial ? " modal-carrossel__ponto--ativo" : ""}"
                                data-modal-slide="${idx}"
                                aria-label="Exibir ${item.tipo === "video" ? "vídeo" : "imagem"} ${idx + 1} de ${listaMidias.length}"
                                aria-current="${idx === slideInicial ? "true" : "false"}">
                            </button>
                        `
                            )
                            .join("")}
                    </div>
                    <span class="modal-carrossel__contador" id="modal-carrossel-contador" aria-live="polite">
                        ${obterRotuloContadorModal(slideInicial)}
                    </span>
                </div>
            `
            : "";

        const carrosselHtml =
            listaMidias.length > 0
                ? `
                <div class="modal-carrossel" id="modal-carrossel" role="region" aria-roledescription="carrossel" aria-label="${tituloGaleriaAria}">
                    <div class="modal-carrossel__janela" id="modal-carrossel-janela">
                        <div class="modal-carrossel__trilha" id="modal-carrossel-trilha">
                            ${slidesHtml}
                        </div>
                        ${controlesCarrosselHtml}
                    </div>
                    ${barraIndicadoresHtml}
                </div>
            `
                : "";

        // Área dedicada para acesso ao link externo individual do projeto (somente se houver link)
        const areaAcessoHtml = linkProjeto
            ? `
                <div class="modal-projeto-acesso">
                    <div class="modal-projeto-acesso__info">
                        <span class="modal-projeto-acesso__rotulo">Endereço do projeto</span>
                        <p class="modal-projeto-acesso__texto">Acesse a versão publicada deste trabalho em uma nova aba.</p>
                    </div>
                    <a
                        href="${linkProjeto}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="botao botao--primario modal-projeto-acesso__botao">
                        Acessar projeto <span aria-hidden="true">&#8599;</span>
                    </a>
                </div>
            `
            : "";

        const listaResponsaveis =
            typeof obterNomesResponsaveisProjeto === "function"
                ? obterNomesResponsaveisProjeto(projeto)
                : [String(projeto.responsavel || "")].filter(Boolean);

        const responsaveisTagsHtml = listaResponsaveis
            .map(
                (nomeResp) =>
                    `<span class="modal-projeto-responsavel__tag">${nomeResp}</span>`
            )
            .join("");

        const areaResponsavelHtml =
            listaResponsaveis.length > 0
                ? `
                <div class="modal-projeto-responsavel" aria-label="Responsável pelo projeto">
                    <span class="modal-projeto-responsavel__rotulo">Responsável pelo projeto</span>
                    <div class="modal-projeto-responsavel__lista">
                        ${responsaveisTagsHtml}
                    </div>
                </div>
            `
                : "";

        const listaColaboradores =
            typeof obterColaboradoresProjeto === "function"
                ? obterColaboradoresProjeto(projeto)
                : Array.isArray(projeto.colaboradores)
                  ? projeto.colaboradores
                        .filter(Boolean)
                        .map((nome) => ({ nome: String(nome).trim(), tipo: "externo" }))
                  : [];

        const areaParticipantesHtml =
            listaColaboradores.length > 0
                ? `
                <div class="modal-projeto-participantes" aria-label="Participantes do projeto">
                    <span class="modal-projeto-participantes__rotulo">Participantes do projeto</span>
                    <div class="modal-projeto-participantes__lista">
                        ${listaColaboradores
                            .map((participante) => {
                                const ehOficial = participante.tipo === "oficial";
                                const classeTipo = ehOficial
                                    ? "modal-projeto-participantes__tag--oficial"
                                    : "modal-projeto-participantes__tag--externo";
                                const rotuloTipo = ehOficial
                                    ? "Equipe oficial"
                                    : "Colaborador externo";

                                return `
                            <span class="modal-projeto-participantes__tag ${classeTipo}">
                                <span class="modal-projeto-participantes__nome">${participante.nome}</span>
                                <span class="modal-projeto-participantes__papel">${rotuloTipo}</span>
                            </span>
                        `;
                            })
                            .join("")}
                    </div>
                </div>
            `
                : "";

        const descricaoHtml = descricaoTexto
            ? `<p><strong>Descrição do projeto:</strong> ${descricaoTexto}</p>`
            : "";
        const desafioHtml = desafioTexto
            ? `<p><strong>Contexto e desafio:</strong> ${desafioTexto}</p>`
            : "";
        const solucaoHtml = solucaoTexto
            ? `<p><strong>Solução estratégica:</strong> ${solucaoTexto}</p>`
            : "";
        const entregasBlocoHtml =
            listaEntregas.length > 0
                ? `
                <div>
                    <strong>Escopo entregue:</strong>
                    <ul class="modal__lista" style="margin-top:0.65rem;">${entregasHtml}</ul>
                </div>
            `
                : "";

        abrirModal({
            etiqueta: `${projeto.categoria} • Detalhes do Projeto`,
            titulo: nomeProjeto,
            larguraAmpliada: true,
            htmlConteudo: `
                ${carrosselHtml}
                ${areaResponsavelHtml}
                ${areaParticipantesHtml}
                ${areaAcessoHtml}
                ${descricaoHtml}
                ${desafioHtml}
                ${solucaoHtml}
                ${entregasBlocoHtml}
            `,
            htmlRodape: `
                <a href="${urlContato}" class="botao botao--primario">
                    Quero um projeto similar
                </a>
                <button type="button" class="botao botao--secundario-escuro" id="modal-fechar-projeto">
                    Fechar
                </button>
            `
        });

        // Inicializa a navegação independente do carrossel dentro dos detalhes do projeto
        if (possuiMultiplas) {
            const trilhaModal = document.getElementById("modal-carrossel-trilha");
            const janelaModal = document.getElementById("modal-carrossel-janela");
            const btnAntModal = document.getElementById("modal-carrossel-anterior");
            const btnProxModal = document.getElementById("modal-carrossel-proximo");
            const contadorModal = document.getElementById("modal-carrossel-contador");
            const pontosModal = document.querySelectorAll("[data-modal-slide]");

            let indiceSlideModal = slideInicial;
            let toqueInicialX = 0;

            if (trilhaModal && slideInicial > 0) {
                trilhaModal.style.transform = `translateX(-${slideInicial * 100}%)`;
            }

            const irParaSlideModal = (novoIndice) => {
                if (typeof pausarMidiasContainer === "function") {
                    pausarMidiasContainer(janelaModal);
                }

                if (novoIndice < 0) {
                    indiceSlideModal = listaMidias.length - 1;
                } else if (novoIndice >= listaMidias.length) {
                    indiceSlideModal = 0;
                } else {
                    indiceSlideModal = novoIndice;
                }

                if (trilhaModal) {
                    trilhaModal.style.transform = `translateX(-${indiceSlideModal * 100}%)`;
                }
                if (contadorModal) {
                    contadorModal.textContent = obterRotuloContadorModal(indiceSlideModal);
                }

                pontosModal.forEach((ponto, idx) => {
                    const ativo = idx === indiceSlideModal;
                    ponto.classList.toggle("modal-carrossel__ponto--ativo", ativo);
                    ponto.setAttribute("aria-current", String(ativo));
                });
            };

            if (btnAntModal) {
                btnAntModal.addEventListener("click", () => irParaSlideModal(indiceSlideModal - 1));
            }
            if (btnProxModal) {
                btnProxModal.addEventListener("click", () => irParaSlideModal(indiceSlideModal + 1));
            }

            pontosModal.forEach((ponto) => {
                ponto.addEventListener("click", () => {
                    const alvo = Number(ponto.getAttribute("data-modal-slide")) || 0;
                    irParaSlideModal(alvo);
                });
            });

            if (janelaModal) {
                janelaModal.addEventListener(
                    "touchstart",
                    (e) => {
                        if (e.target && e.target.closest("video, iframe, button, a")) {
                            toqueInicialX = null;
                            return;
                        }
                        toqueInicialX = e.changedTouches[0].clientX;
                    },
                    { passive: true }
                );

                janelaModal.addEventListener(
                    "touchend",
                    (e) => {
                        if (toqueInicialX === null) {
                            return;
                        }
                        const deltaX = e.changedTouches[0].clientX - toqueInicialX;
                        if (Math.abs(deltaX) > 40) {
                            irParaSlideModal(deltaX > 0 ? indiceSlideModal - 1 : indiceSlideModal + 1);
                        }
                    },
                    { passive: true }
                );
            }

            // Navegação por setas do teclado enquanto o modal do projeto estiver aberto
            const aoPressionarSeta = (evento) => {
                if (evento.key === "ArrowLeft") {
                    irParaSlideModal(indiceSlideModal - 1);
                } else if (evento.key === "ArrowRight") {
                    irParaSlideModal(indiceSlideModal + 1);
                }
            };

            document.addEventListener("keydown", aoPressionarSeta);
            limparEventosModal = () => {
                document.removeEventListener("keydown", aoPressionarSeta);
            };
        }

        const btnFecharProjeto = document.getElementById("modal-fechar-projeto");
        if (btnFecharProjeto) {
            btnFecharProjeto.addEventListener("click", fecharModal);
        }
    }

    /**
     * Gera as iniciais do nome do integrante para o espaço reservado de fotografia.
     * @param {string} nomeCompleto
     * @returns {string}
     */
    function obterIniciais(nomeCompleto) {
        const partes = String(nomeCompleto || "")
            .trim()
            .split(/\s+/)
            .filter(Boolean);
        if (partes.length === 0) {
            return "FS";
        }
        if (partes.length === 1) {
            return partes[0].slice(0, 2).toUpperCase();
        }
        return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
    }

    /**
     * Renderiza a seção "Nossa Equipe" na página Sobre Nós (paginas/sobre.html),
     * com área de fotografia em destaque, espaço reservado elegante e redes sociais.
     */
    function renderizarEquipe() {
        const gradeEquipe = document.getElementById("grade-equipe");
        if (!gradeEquipe || typeof EQUIPE_AGENCIA === "undefined") {
            return;
        }

        gradeEquipe.innerHTML = "";

        EQUIPE_AGENCIA.filter(
            (membro) => membro && membro.oficial !== false && Boolean(membro.cargo)
        ).forEach((membro) => {
            const caminhoFoto = (membro.imagem || membro.avatar || "").trim();
            const descricaoTexto = membro.descricao || membro.bio || "";
            const iniciais = obterIniciais(membro.nome);

            const card = document.createElement("article");
            card.className = "card-equipe revelar";

            // Área superior exclusiva para fotografia (ou espaço reservado se não houver imagem)
            const areaMidia = document.createElement("div");
            areaMidia.className = "card-equipe__midia";

            const criarPlaceholder = () => {
                areaMidia.innerHTML = `
                    <div class="card-equipe__placeholder" role="img" aria-label="Espaço reservado para fotografia de ${membro.nome}">
                        <span class="card-equipe__iniciais">${iniciais}</span>
                        <span class="card-equipe__legenda-foto">Espaço para fotografia</span>
                    </div>
                `;
            };

            if (caminhoFoto) {
                const img = document.createElement("img");
                img.src = ajustarCaminho(caminhoFoto);
                img.alt = `Fotografia profissional de ${membro.nome}`;
                img.className = `card-equipe__foto card-equipe__foto--${membro.id}`;
                img.decoding = "async";
                img.addEventListener("error", criarPlaceholder);
                areaMidia.appendChild(img);
            } else {
                criarPlaceholder();
            }

            // Bloco textual abaixo da fotografia
            const corpo = document.createElement("div");
            corpo.className = "card-equipe__corpo";
            corpo.innerHTML = `
                <span class="card-equipe__cargo">${membro.cargo}</span>
                <h3 class="card-equipe__nome">${membro.nome}</h3>
                <p class="card-equipe__bio">${descricaoTexto}</p>
            `;

            // Monta links de redes sociais profissionais apenas quando informados
            const linksRedes = [];
            if (membro.linkedin && membro.linkedin.trim() !== "") {
                linksRedes.push(`
                    <a
                        href="${membro.linkedin.trim()}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="card-equipe__rede-link"
                        aria-label="LinkedIn de ${membro.nome}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                        <span>LinkedIn</span>
                    </a>
                `);
            }
            if (membro.instagram && membro.instagram.trim() !== "") {
                linksRedes.push(`
                    <a
                        href="${membro.instagram.trim()}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="card-equipe__rede-link"
                        aria-label="Instagram de ${membro.nome}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                        <span>Instagram</span>
                    </a>
                `);
            }

            if (linksRedes.length > 0) {
                const containerRedes = document.createElement("div");
                containerRedes.className = "card-equipe__redes";
                containerRedes.innerHTML = linksRedes.join("");
                corpo.appendChild(containerRedes);
            }

            card.appendChild(areaMidia);
            card.appendChild(corpo);
            gradeEquipe.appendChild(card);
        });
    }

    function renderizarResultados() {
        const gradeResultados = document.getElementById("grade-resultados");
        if (!gradeResultados || typeof INDICADORES_RESULTADOS === "undefined") {
            return;
        }

        gradeResultados.innerHTML = INDICADORES_RESULTADOS.map(
            (indicador) => `
            <article class="card-resultado revelar">
                <p
                    class="card-resultado__valor"
                    data-contador-valor="${indicador.valor}"
                    data-contador-sufixo="${indicador.sufixo}">
                    0${indicador.sufixo}
                </p>
                <h3 class="card-resultado__titulo">${indicador.titulo}</h3>
            </article>
        `
        ).join("");
    }

    // Modal de Política de Privacidade no rodapé de todas as páginas
    const btnPrivacidade = document.getElementById("btn-politica-privacidade");
    if (btnPrivacidade && typeof POLITICA_PRIVACIDADE !== "undefined") {
        btnPrivacidade.addEventListener("click", () => {
            const conteudoHtml = POLITICA_PRIVACIDADE.paragrafos.map((p) => `<p>${p}</p>`).join("");
            abrirModal({
                etiqueta: POLITICA_PRIVACIDADE.etiqueta,
                titulo: POLITICA_PRIVACIDADE.titulo,
                htmlConteudo: conteudoHtml,
                htmlRodape: `
                    <button type="button" class="botao botao--primario" id="modal-fechar-privacidade">
                        Entendi
                    </button>
                `
            });

            const btnEntendi = document.getElementById("modal-fechar-privacidade");
            if (btnEntendi) {
                btnEntendi.addEventListener("click", fecharModal);
            }
        });
    }

    // Inicialização ordenada dos módulos disponíveis na página atual
    if (typeof inicializarNavegacao === "function") {
        inicializarNavegacao();
    }
    aplicarConfiguracoesGlobais();
    renderizarServicos();
    renderizarEquipe();
    renderizarResultados();

    if (typeof inicializarPortfolio === "function") {
        inicializarPortfolio(abrirDetalhesProjeto);
    }
    if (typeof inicializarDepoimentos === "function") {
        inicializarDepoimentos();
    }
    if (typeof inicializarFormulario === "function") {
        inicializarFormulario();
    }
    if (typeof inicializarWhatsApp === "function") {
        inicializarWhatsApp();
    }
    if (typeof observarElementosRevelacao === "function") {
        observarElementosRevelacao();
    }
    if (typeof inicializarContadores === "function") {
        inicializarContadores();
    }
});
