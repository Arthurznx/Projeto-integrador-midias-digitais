/* ==========================================================================
   PORTFOLIO.JS - Portfólios Independentes, Integração com Equipe e Carrossel
   Finalidade:
   1. Renderizar as quatro áreas independentes em paginas/projetos.html
      (empresa, guilherme, arthur, beatriz) sem misturar projetos.
   2. Integrar automaticamente as fotografias de Guilherme, Arthur e Beatriz
      a partir de EQUIPE_AGENCIA (mesma fonte da página Sobre Nós).
   3. Controlar filtros por categoria isolados para cada responsável.
   4. Gerenciar carrosséis de múltiplas imagens independentes dentro de cada card.
   5. Preservar a prévia de destaques na página inicial (index.html).
   ========================================================================== */

/**
 * Localiza um integrante em EQUIPE_AGENCIA pelo identificador ou primeiro nome.
 * @param {string} responsavelId - "guilherme", "arthur" ou "beatriz".
 * @returns {Object|null}
 */
function buscarIntegranteEquipe(responsavelId) {
    if (typeof EQUIPE_AGENCIA === "undefined" || !Array.isArray(EQUIPE_AGENCIA)) {
        return null;
    }
    const chave = String(responsavelId || "").trim().toLowerCase();
    return (
        EQUIPE_AGENCIA.find(
            (membro) =>
                String(membro.id || "").trim().toLowerCase() === chave ||
                String(membro.nome || "")
                    .trim()
                    .toLowerCase() === chave
        ) || null
    );
}

/**
 * Localiza um colaborador externo cadastrado em COLABORADORES_EXTERNOS pelo id ou nome completo.
 * @param {string} colaboradorRef
 * @returns {Object|null}
 */
function buscarColaboradorExterno(colaboradorRef) {
    if (typeof COLABORADORES_EXTERNOS === "undefined" || !Array.isArray(COLABORADORES_EXTERNOS)) {
        return null;
    }
    const chave = String(colaboradorRef || "").trim().toLowerCase();
    if (!chave) {
        return null;
    }
    return (
        COLABORADORES_EXTERNOS.find(
            (colab) =>
                String(colab.id || "").trim().toLowerCase() === chave ||
                String(colab.nome || "")
                    .trim()
                    .toLowerCase() === chave
        ) || null
    );
}

/**
 * Normaliza a propriedade `responsavel` (string única ou array de chaves)
 * em uma lista de identificadores válidos para associação aos portfólios.
 * @param {Object} projeto
 * @returns {string[]}
 */
function obterChavesResponsaveisProjeto(projeto) {
    const origem = projeto ? projeto.responsavel : "";
    const listaBruta = Array.isArray(origem)
        ? origem
        : typeof origem === "string"
          ? origem.split(",")
          : [];

    const chaves = listaBruta
        .map((item) => String(item || "").trim().toLowerCase())
        .filter(Boolean);

    return Array.from(new Set(chaves));
}

/**
 * Converte os identificadores de `responsavel` em nomes de exibição
 * (usando "Empresa" para projetos institucionais e os nomes de EQUIPE_AGENCIA para pessoas).
 * @param {Object} projeto
 * @returns {string[]}
 */
function obterNomesResponsaveisProjeto(projeto) {
    const rotulosPadrao = {
        empresa: "Empresa",
        guilherme: "Guilherme",
        arthur: "Arthur",
        beatriz: "Beatriz"
    };

    const chaves = obterChavesResponsaveisProjeto(projeto);
    const nomes = chaves.map((chave) => {
        if (chave === "empresa") {
            return rotulosPadrao.empresa;
        }
        const integrante = buscarIntegranteEquipe(chave);
        if (integrante && integrante.nome) {
            return integrante.nome;
        }
        return rotulosPadrao[chave] || chave;
    });

    return Array.from(new Set(nomes));
}

/**
 * Obtém a lista de colaboradores participantes opcionais cadastrados em um projeto,
 * resolvendo tanto membros oficiais (EQUIPE_AGENCIA) quanto colaboradores externos
 * (COLABORADORES_EXTERNOS ou nomes informados diretamente), sem duplicar registros.
 * @param {Object} projeto
 * @returns {{ id: string, nome: string, tipo: "oficial" | "externo" }[]}
 */
function obterColaboradoresProjeto(projeto) {
    const origem = projeto ? projeto.colaboradores ?? projeto.participantes : [];
    const listaBruta = Array.isArray(origem)
        ? origem
        : typeof origem === "string"
          ? origem.split(",")
          : [];

    const vistos = new Map();

    listaBruta.forEach((item) => {
        const texto = String(item || "").trim();
        if (!texto || texto.toLowerCase() === "empresa") {
            return;
        }

        const membroOficial = buscarIntegranteEquipe(texto);
        if (membroOficial && membroOficial.nome) {
            const chaveNome = membroOficial.nome.toLowerCase();
            if (!vistos.has(chaveNome)) {
                vistos.set(chaveNome, {
                    id: membroOficial.id || texto.toLowerCase(),
                    nome: membroOficial.nome,
                    tipo: "oficial"
                });
            }
            return;
        }

        const colabExterno = buscarColaboradorExterno(texto);
        const nomeFinal = colabExterno && colabExterno.nome ? colabExterno.nome : texto;
        const chaveNome = nomeFinal.toLowerCase();
        if (!vistos.has(chaveNome)) {
            vistos.set(chaveNome, {
                id: colabExterno && colabExterno.id ? colabExterno.id : chaveNome,
                nome: nomeFinal,
                tipo: "externo"
            });
        }
    });

    return Array.from(vistos.values());
}

/**
 * Analisa uma URL ou caminho de arquivo para identificar se trata de um vídeo local
 * ou link de plataforma compatível (YouTube, Vimeo, Google Drive).
 * @param {string} src
 * @returns {{ ehVideo: boolean, modo?: "arquivo" | "embed" | "link", plataforma?: string, embedUrl?: string, thumbUrl?: string, mime?: string }}
 */
function analisarFonteVideo(src) {
    const texto = String(src || "").trim();
    if (!texto) {
        return { ehVideo: false };
    }

    const semQuery = texto.split(/[?#]/)[0].toLowerCase();
    const mapaMime = {
        ".mp4": "video/mp4",
        ".m4v": "video/mp4",
        ".webm": "video/webm",
        ".ogg": "video/ogg",
        ".ogv": "video/ogg",
        ".mov": ""
    };

    const extMatch = Object.keys(mapaMime).find((ext) => semQuery.endsWith(ext));
    if (extMatch) {
        return {
            ehVideo: true,
            modo: "arquivo",
            plataforma: "",
            mime: mapaMime[extMatch]
        };
    }

    const ytMatch = texto.match(
        /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i
    );
    if (ytMatch && ytMatch[1]) {
        const videoId = ytMatch[1];
        return {
            ehVideo: true,
            modo: "embed",
            plataforma: "YouTube",
            embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`,
            thumbUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
        };
    }

    const vimeoMatch = texto.match(
        /(?:player\.)?vimeo\.com\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/)?(\d+)/i
    );
    if (vimeoMatch && vimeoMatch[1]) {
        return {
            ehVideo: true,
            modo: "embed",
            plataforma: "Vimeo",
            embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`
        };
    }

    const driveMatch = texto.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
    if (driveMatch && driveMatch[1]) {
        return {
            ehVideo: true,
            modo: "embed",
            plataforma: "Google Drive",
            embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`
        };
    }

    return { ehVideo: false };
}

/**
 * Normaliza imagens e vídeos (opcionais) de um projeto em uma lista ordenada única.
 * Aceita `midias` (ordem mista personalizada), `imagens`/`imagem` e `videos`/`video`.
 * @param {Object} projeto
 * @returns {{ tipo: "imagem" | "video", modo: "imagem" | "arquivo" | "embed" | "link", src: string, embedUrl?: string, thumbUrl?: string, poster?: string, titulo?: string, alt?: string, plataforma?: string, mime?: string }[]}
 */
function obterMidiasProjeto(projeto) {
    if (!projeto || typeof projeto !== "object") {
        return [];
    }

    const listaNormalizada = [];
    const vistos = new Set();

    const registrarItem = (entrada, tipoSugerido) => {
        if (!entrada) {
            return;
        }

        const ehObjeto = typeof entrada === "object";
        const src = String(
            ehObjeto ? entrada.src || entrada.url || entrada.arquivo || "" : entrada
        ).trim();

        if (!src) {
            return;
        }

        const tipoExplicito = ehObjeto && entrada.tipo ? String(entrada.tipo).trim().toLowerCase() : "";
        const analise = analisarFonteVideo(src);
        const ehVideo =
            tipoExplicito === "video" ||
            tipoSugerido === "video" ||
            (tipoExplicito !== "imagem" && analise.ehVideo);

        const chaveDedup = `${ehVideo ? "video" : "imagem"}::${src}`;
        if (vistos.has(chaveDedup)) {
            return;
        }
        vistos.add(chaveDedup);

        if (ehVideo) {
            listaNormalizada.push({
                tipo: "video",
                modo: analise.ehVideo ? analise.modo : "link",
                src,
                embedUrl: analise.embedUrl || "",
                thumbUrl: analise.thumbUrl || "",
                poster: ehObjeto && entrada.poster ? String(entrada.poster).trim() : "",
                titulo: ehObjeto && entrada.titulo ? String(entrada.titulo).trim() : "",
                plataforma: analise.plataforma || "Vídeo externo",
                mime: analise.mime || ""
            });
            return;
        }

        listaNormalizada.push({
            tipo: "imagem",
            modo: "imagem",
            src,
            alt: ehObjeto && entrada.alt ? String(entrada.alt).trim() : ""
        });
    };

    if (Array.isArray(projeto.midias) && projeto.midias.length > 0) {
        projeto.midias.forEach((item) => registrarItem(item, ""));
    } else {
        const imgs = Array.isArray(projeto.imagens)
            ? projeto.imagens
            : [projeto.imagem].filter(Boolean);
        imgs.forEach((item) => registrarItem(item, "imagem"));
    }

    const vids = Array.isArray(projeto.videos)
        ? projeto.videos
        : [projeto.video].filter(Boolean);
    vids.forEach((item) => registrarItem(item, "video"));

    return listaNormalizada;
}

/**
 * Pausa vídeos HTML5 e reinicia iframes dentro de um container ao trocar slides ou fechar o modal.
 * @param {HTMLElement|Document|null} container
 */
function pausarMidiasContainer(container) {
    if (!container) {
        return;
    }

    container.querySelectorAll("video").forEach((videoEl) => {
        if (!videoEl.paused) {
            videoEl.pause();
        }
    });

    container.querySelectorAll("iframe[src]").forEach((iframeEl) => {
        const srcAtual = iframeEl.getAttribute("src");
        if (srcAtual) {
            iframeEl.setAttribute("src", srcAtual);
        }
    });
}

/**
 * Renderiza o HTML de um slide individual de imagem ou vídeo para card ou modal de detalhes.
 * @param {Object} midia
 * @param {number} idx
 * @param {number} total
 * @param {string} nomeProjeto
 * @param {Function} ajustarCaminho
 * @param {"card" | "modal"} contexto
 * @returns {string}
 */
function codificarCaminhoMidia(caminho) {
    const texto = String(caminho || "").trim();
    if (!texto || /^https?:\/\//i.test(texto) || /^data:/i.test(texto)) {
        return texto;
    }
    try {
        return encodeURI(decodeURI(texto));
    } catch (e) {
        return encodeURI(texto);
    }
}

function renderizarSlideMidiaHtml(midia, idx, total, nomeProjeto, ajustarCaminho, contexto = "card") {
    const resolver = typeof ajustarCaminho === "function" ? ajustarCaminho : (c) => c;
    const prefixo = contexto === "modal" ? "modal-carrossel" : "card-projeto";

    if (midia.tipo === "video") {
        const rotuloVideo = midia.titulo || `${nomeProjeto} — vídeo ${idx + 1} de ${total}`;
        const posterCaminho = midia.poster
            ? codificarCaminhoMidia(resolver(midia.poster))
            : midia.thumbUrl || "";
        const posterAttr = posterCaminho ? ` poster="${posterCaminho}"` : "";

        if (midia.modo === "arquivo") {
            const urlVideo = codificarCaminhoMidia(resolver(midia.src));
            const mimeAttr = midia.mime ? ` type="${midia.mime}"` : "";
            return `
                <div class="${prefixo}__slide ${prefixo}__slide--video">
                    <div class="midia-video-wrapper">
                        <span class="midia-badge-video" aria-hidden="true">&#9654; Vídeo</span>
                        <video
                            class="${prefixo}__video"
                            controls
                            playsinline
                            preload="metadata"
                            aria-label="${rotuloVideo}"${posterAttr}>
                            <source src="${urlVideo}"${mimeAttr}>
                            Seu navegador não suporta a reprodução deste vídeo.
                        </video>
                    </div>
                </div>
            `;
        }

        if (midia.modo === "embed" && contexto === "modal") {
            return `
                <div class="${prefixo}__slide ${prefixo}__slide--video">
                    <div class="midia-video-wrapper midia-video-wrapper--embed">
                        <span class="midia-badge-video" aria-hidden="true">&#9654; Vídeo${midia.plataforma ? ` • ${midia.plataforma}` : ""}</span>
                        <iframe
                            class="modal-carrossel__iframe"
                            src="${midia.embedUrl}"
                            title="${rotuloVideo}"
                            loading="lazy"
                            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                            allowfullscreen>
                        </iframe>
                    </div>
                </div>
            `;
        }

        const thumbHtml = posterCaminho
            ? `<img src="${posterCaminho}" alt="${rotuloVideo}" class="${prefixo}__imagem midia-video-preview__thumb" loading="lazy">`
            : "";

        const acaoHtml =
            contexto === "card"
                ? `
                    <button
                        type="button"
                        class="midia-video-preview__botao"
                        data-abrir-midia-indice="${idx}"
                        aria-label="Assistir vídeo: ${rotuloVideo}">
                        <span class="midia-video-preview__icone" aria-hidden="true">&#9654;</span>
                        <span>${midia.modo === "embed" ? "Assistir vídeo" : "Ver vídeo"}</span>
                    </button>
                `
                : `
                    <a
                        href="${midia.src}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="midia-video-preview__botao">
                        <span class="midia-video-preview__icone" aria-hidden="true">&#9654;</span>
                        <span>Abrir vídeo externo &#8599;</span>
                    </a>
                `;

        return `
            <div class="${prefixo}__slide ${prefixo}__slide--video">
                <div class="midia-video-wrapper">
                    <span class="midia-badge-video" aria-hidden="true">&#9654; Vídeo${midia.plataforma ? ` • ${midia.plataforma}` : ""}</span>
                    <div class="midia-video-preview">
                        ${thumbHtml}
                        <div class="midia-video-preview__overlay">
                            ${acaoHtml}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    return `
        <div class="${prefixo}__slide">
            <img
                src="${codificarCaminhoMidia(resolver(midia.src))}"
                alt="${midia.alt || `${nomeProjeto} — imagem ${idx + 1} de ${total}`}"
                class="${prefixo}__imagem"
                loading="lazy">
        </div>
    `;
}

/**
 * Inicializa todos os portfólios presentes na página atual (prévia da Home
 * ou as quatro seções independentes da página de Projetos).
 * @param {Function} aoAbrirProjeto - Callback executado ao clicar em "Ver detalhes".
 */
function inicializarPortfolio(aoAbrirProjeto) {
    if (typeof PROJETOS_PORTFOLIO === "undefined") {
        return;
    }

    const ajustarCaminho =
        typeof resolverCaminho === "function" ? resolverCaminho : (caminho) => caminho;

    /**
     * Calcula iniciais de um nome para o espaço reservado caso falte fotografia.
     * @param {string} nomeCompleto
     * @returns {string}
     */
    function gerarIniciais(nomeCompleto) {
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
     * Preenche a identificação visual do responsável no cabeçalho de cada área
     * reutilizando exatamente a fotografia cadastrada em EQUIPE_AGENCIA.
     * @param {HTMLElement} areaElemento
     * @param {string} responsavelId
     */
    function renderizarIdentificacaoResponsavel(areaElemento, responsavelId) {
        const containerIdent = areaElemento.querySelector("[data-portfolio-identificacao]");
        if (!containerIdent) {
            return;
        }

        // A área Empresa usa a identidade visual institucional, sem foto individual
        if (responsavelId === "empresa") {
            const logoEmpresa =
                typeof AGENCIA_CONFIG !== "undefined"
                    ? AGENCIA_CONFIG.logoClaro
                    : "assets/logo/Logo.png";
            const nomeEmpresa =
                typeof AGENCIA_CONFIG !== "undefined"
                    ? AGENCIA_CONFIG.nome
                    : "Frames Social Mídias";

            containerIdent.innerHTML = `
                <div class="portfolio-identificacao__moldura portfolio-identificacao__moldura--empresa">
                    <img src="${ajustarCaminho(logoEmpresa)}" alt="Identidade institucional ${nomeEmpresa}">
                </div>
                <div class="portfolio-identificacao__dados">
                    <span class="portfolio-identificacao__selo">Identidade Institucional</span>
                    <strong class="portfolio-identificacao__nome">${nomeEmpresa}</strong>
                    <span class="portfolio-identificacao__rotulo">Projetos coletivos e comerciais</span>
                    <span class="portfolio-identificacao__detalhe" aria-hidden="true"></span>
                </div>
            `;
            return;
        }

        const integrante = buscarIntegranteEquipe(responsavelId);
        if (!integrante) {
            return;
        }

        const caminhoFoto = (
            integrante.imagemPortfolio ||
            integrante.imagem ||
            integrante.avatar ||
            ""
        ).trim();
        const iniciais = gerarIniciais(integrante.nome);

        const moldura = document.createElement("div");
        moldura.className = "portfolio-identificacao__moldura";

        const inserirFallback = () => {
            moldura.innerHTML = `
                <div class="portfolio-identificacao__placeholder" role="img" aria-label="Espaço reservado para fotografia de ${integrante.nome}">
                    <span class="portfolio-identificacao__iniciais">${iniciais}</span>
                </div>
            `;
        };

        if (caminhoFoto) {
            const img = document.createElement("img");
            img.src = ajustarCaminho(caminhoFoto);
            img.alt = `Fotografia de ${integrante.nome}`;
            img.className = `portfolio-identificacao__foto portfolio-identificacao__foto--${responsavelId}`;
            img.decoding = "async";
            img.addEventListener("error", inserirFallback);
            moldura.appendChild(img);
        } else {
            inserirFallback();
        }

        const dados = document.createElement("div");
        dados.className = "portfolio-identificacao__dados";
        dados.innerHTML = `
            <span class="portfolio-identificacao__selo">Portfólio Individual</span>
            <strong class="portfolio-identificacao__nome">${integrante.nome}</strong>
            <span class="portfolio-identificacao__rotulo">${integrante.cargo}</span>
            <span class="portfolio-identificacao__detalhe" aria-hidden="true"></span>
        `;

        containerIdent.innerHTML = "";
        containerIdent.appendChild(moldura);
        containerIdent.appendChild(dados);
    }

    /**
     * Cria um card de projeto com carrossel independente de imagens e vídeos.
     * @param {Object} projeto
     * @returns {HTMLElement}
     */
    function criarCardProjeto(projeto) {
        const nomeProjeto = String(projeto.nome || projeto.titulo || "").trim();
        const descricaoProjeto = String(projeto.descricao || projeto.descricaoCurta || "").trim();
        const categoriaProjeto = String(projeto.categoria || "").trim();
        const listaMidias = obterMidiasProjeto(projeto);
        const possuiMidia = listaMidias.length > 0;
        const possuiVideo = listaMidias.some((item) => item.tipo === "video");

        const card = document.createElement("article");
        card.className = "card-projeto revelar revelar--visivel";

        const slidesHtml = listaMidias
            .map((midia, idx) =>
                renderizarSlideMidiaHtml(midia, idx, listaMidias.length, nomeProjeto, ajustarCaminho, "card")
            )
            .join("");

        const possuiMultiplas = listaMidias.length > 1;
        const setasHtml = possuiMultiplas
            ? `
                <button
                    type="button"
                    class="card-projeto__seta card-projeto__seta--anterior"
                    aria-label="Mídia anterior de ${nomeProjeto}">
                    &#8249;
                </button>
                <button
                    type="button"
                    class="card-projeto__seta card-projeto__seta--proximo"
                    aria-label="Próxima mídia de ${nomeProjeto}">
                    &#8250;
                </button>
            `
            : "";

        const pontosHtml = possuiMultiplas
            ? `
                <div class="card-projeto__pontos${possuiVideo ? " card-projeto__pontos--abaixo" : ""}" role="tablist" aria-label="Indicadores de mídias de ${nomeProjeto}">
                    ${listaMidias
                        .map(
                            (item, idx) => `
                        <button
                            type="button"
                            class="card-projeto__ponto${item.tipo === "video" ? " card-projeto__ponto--video" : ""}${idx === 0 ? " card-projeto__ponto--ativo" : ""}"
                            data-slide-indice="${idx}"
                            aria-label="Exibir ${item.tipo === "video" ? "vídeo" : "imagem"} ${idx + 1} de ${listaMidias.length}"
                            aria-current="${idx === 0 ? "true" : "false"}">
                        </button>
                    `
                        )
                        .join("")}
                </div>
            `
            : "";

        const blocoMidiaHtml = possuiMidia
            ? `
                <div class="card-projeto__midia${possuiVideo ? " card-projeto__midia--com-video" : ""}">
                    <div class="card-projeto__trilha">${slidesHtml}</div>
                    ${categoriaProjeto ? `<span class="card-projeto__categoria">${categoriaProjeto}</span>` : ""}
                    ${setasHtml}
                    ${possuiVideo ? "" : pontosHtml}
                </div>
                ${possuiVideo ? pontosHtml : ""}
            `
            : "";

        const topoSemMidiaHtml =
            !possuiMidia && categoriaProjeto
                ? `
                <div class="card-projeto__topo-sem-midia">
                    <span class="card-projeto__categoria card-projeto__categoria--inline">${categoriaProjeto}</span>
                </div>
            `
                : "";

        const nomesResponsaveis = obterNomesResponsaveisProjeto(projeto);
        const textoResponsaveis = nomesResponsaveis.join(", ");

        card.innerHTML = `
            ${blocoMidiaHtml}
            <div class="card-projeto__corpo">
                ${topoSemMidiaHtml}
                ${nomeProjeto ? `<h3 class="card-projeto__titulo">${nomeProjeto}</h3>` : ""}
                ${descricaoProjeto ? `<p class="card-projeto__descricao">${descricaoProjeto}</p>` : ""}
                ${
                    textoResponsaveis
                        ? `
                    <div class="card-projeto__responsavel" aria-label="Responsável pelo projeto: ${textoResponsaveis}">
                        <span class="card-projeto__responsavel-rotulo">Responsável:</span>
                        <span class="card-projeto__responsavel-nome">${textoResponsaveis}</span>
                    </div>
                `
                        : ""
                }
                <button
                    type="button"
                    class="botao-card"
                    data-projeto-id="${projeto.id}">
                    Ver detalhes <span aria-hidden="true">&#8594;</span>
                </button>
            </div>
        `;

        // Controle isolado do carrossel deste card específico
        if (possuiMultiplas) {
            const trilha = card.querySelector(".card-projeto__trilha");
            const btnAnt = card.querySelector(".card-projeto__seta--anterior");
            const btnProx = card.querySelector(".card-projeto__seta--proximo");
            const pontos = card.querySelectorAll(".card-projeto__ponto");
            const areaMidia = card.querySelector(".card-projeto__midia");

            let indiceAtual = 0;
            let toqueInicialX = 0;

            const irParaMidia = (novoIndice) => {
                pausarMidiasContainer(areaMidia);

                if (novoIndice < 0) {
                    indiceAtual = listaMidias.length - 1;
                } else if (novoIndice >= listaMidias.length) {
                    indiceAtual = 0;
                } else {
                    indiceAtual = novoIndice;
                }

                trilha.style.transform = `translateX(-${indiceAtual * 100}%)`;

                pontos.forEach((ponto, idx) => {
                    const ativo = idx === indiceAtual;
                    ponto.classList.toggle("card-projeto__ponto--ativo", ativo);
                    ponto.setAttribute("aria-current", String(ativo));
                });
            };

            btnAnt.addEventListener("click", (e) => {
                e.stopPropagation();
                irParaMidia(indiceAtual - 1);
            });

            btnProx.addEventListener("click", (e) => {
                e.stopPropagation();
                irParaMidia(indiceAtual + 1);
            });

            pontos.forEach((ponto) => {
                ponto.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const alvo = Number(ponto.getAttribute("data-slide-indice")) || 0;
                    irParaMidia(alvo);
                });
            });

            // Navegação por deslize (touch) em smartphones e tablets (sem conflitar com controles do vídeo)
            areaMidia.addEventListener(
                "touchstart",
                (e) => {
                    if (e.target && e.target.closest("video, button, a")) {
                        toqueInicialX = null;
                        return;
                    }
                    toqueInicialX = e.changedTouches[0].clientX;
                },
                { passive: true }
            );

            areaMidia.addEventListener(
                "touchend",
                (e) => {
                    if (toqueInicialX === null) {
                        return;
                    }
                    const deltaX = e.changedTouches[0].clientX - toqueInicialX;
                    if (Math.abs(deltaX) > 40) {
                        irParaMidia(deltaX > 0 ? indiceAtual - 1 : indiceAtual + 1);
                    }
                },
                { passive: true }
            );
        }

        const botaoDetalhes = card.querySelector("[data-projeto-id]");
        if (botaoDetalhes && typeof aoAbrirProjeto === "function") {
            botaoDetalhes.addEventListener("click", () => aoAbrirProjeto(projeto));
        }

        card.querySelectorAll("[data-abrir-midia-indice]").forEach((btnVideo) => {
            btnVideo.addEventListener("click", (e) => {
                e.stopPropagation();
                const idxVideo = Number(btnVideo.getAttribute("data-abrir-midia-indice")) || 0;
                if (typeof aoAbrirProjeto === "function") {
                    aoAbrirProjeto(projeto, idxVideo);
                }
            });
        });

        return card;
    }

    /**
     * Renderiza uma grade de projetos filtrando por responsável e categoria.
     * @param {HTMLElement} gradeElemento
     * @param {string|null} responsavelId - Null para exibir destaques gerais (Home).
     * @param {string} categoriaSelecionada
     * @param {number} limite
     */
    function renderizarGrade(gradeElemento, responsavelId, categoriaSelecionada, limite = 0) {
        const chaveArea = String(responsavelId || "").trim().toLowerCase();
        let lista = PROJETOS_PORTFOLIO.filter((projeto) => {
            if (chaveArea) {
                const responsaveisProjeto = obterChavesResponsaveisProjeto(projeto);
                if (!responsaveisProjeto.includes(chaveArea)) {
                    return false;
                }
            }
            if (categoriaSelecionada !== "Todos" && projeto.categoria !== categoriaSelecionada) {
                return false;
            }
            return true;
        });

        if (limite > 0) {
            lista = lista.slice(0, limite);
        }

        gradeElemento.innerHTML = "";
        gradeElemento.classList.toggle("portfolio__grid--um", lista.length === 1);
        gradeElemento.classList.toggle("portfolio__grid--dois", lista.length === 2);

        if (lista.length === 0) {
            const avisoVazio = document.createElement("p");
            avisoVazio.className = "portfolio__vazio";
            avisoVazio.textContent = "Nenhum projeto cadastrado nesta categoria para este portfólio.";
            gradeElemento.appendChild(avisoVazio);
            return;
        }

        lista.forEach((projeto) => {
            gradeElemento.appendChild(criarCardProjeto(projeto));
        });
    }

    // 1. Caso existam áreas divididas por responsável (paginas/projetos.html)
    const areasPortfolio = document.querySelectorAll("[data-portfolio-area]");
    if (areasPortfolio.length > 0) {
        areasPortfolio.forEach((area) => {
            const responsavelId = area.getAttribute("data-responsavel");
            const grade = area.querySelector("[data-grade-responsavel]");
            const containerFiltros = area.querySelector("[data-filtros-responsavel]");

            if (!responsavelId || !grade) {
                return;
            }

            renderizarIdentificacaoResponsavel(area, responsavelId);
            renderizarGrade(grade, responsavelId, "Todos");

            if (containerFiltros) {
                const botoesFiltro = containerFiltros.querySelectorAll(".botao-filtro");
                botoesFiltro.forEach((botao) => {
                    botao.addEventListener("click", () => {
                        const categoria = botao.getAttribute("data-categoria") || "Todos";

                        botoesFiltro.forEach((btn) => {
                            const ativo = btn === botao;
                            btn.classList.toggle("botao-filtro--ativo", ativo);
                            btn.setAttribute("aria-pressed", String(ativo));
                        });

                        // Filtra exclusivamente a grade desta área específica
                        renderizarGrade(grade, responsavelId, categoria);
                    });
                });
            }
        });
        return;
    }

    // 2. Exibição da página inicial: portfólio da Empresa + portfólios individuais da equipe
    const gradePrevia = document.getElementById("grade-projetos");
    if (gradePrevia) {
        const responsavelPrevia = gradePrevia.getAttribute("data-responsavel") || "empresa";
        const limitePrevia = Number(gradePrevia.getAttribute("data-limite")) || 0;
        renderizarGrade(gradePrevia, responsavelPrevia, "Todos", limitePrevia);
    }

    const gradeEquipeHome = document.getElementById("portfolios-equipe-home");
    if (gradeEquipeHome && typeof EQUIPE_AGENCIA !== "undefined") {
        gradeEquipeHome.innerHTML = "";

        EQUIPE_AGENCIA.forEach((membro) => {
            const projetosMembro = PROJETOS_PORTFOLIO.filter((projeto) =>
                obterChavesResponsaveisProjeto(projeto).includes(membro.id)
            );
            const previaProjetos = projetosMembro.slice(0, 3);
            /* Prioriza os arquivos originais de maior resolução (membro.imagem) com enquadramento 4:5 da equipe */
            const fotoMembro = String(membro.imagem || membro.imagemPortfolio || "").trim();
            const primeiroNome = String(membro.nome || "")
                .trim()
                .split(/\s+/)[0] || membro.nome;

            const card = document.createElement("article");
            card.className = "card-portfolio-membro revelar revelar--visivel";

            const fotoHtml = fotoMembro
                ? `<img
                        src="${codificarCaminhoMidia(ajustarCaminho(fotoMembro))}"
                        alt="Retrato de ${membro.nome}"
                        class="card-equipe__foto card-equipe__foto--${membro.id}"
                        loading="eager"
                        decoding="sync">`
                : `<span class="card-portfolio-membro__iniciais" aria-hidden="true">${gerarIniciais(membro.nome)}</span>`;

            const listaHtml =
                previaProjetos.length > 0
                    ? previaProjetos
                          .map((projeto, idxProjeto) => {
                              const midiasProjeto = obterMidiasProjeto(projeto);
                              const primeiraImagem = midiasProjeto.find((m) => m.tipo === "imagem");
                              const primeiroVideo = midiasProjeto.find((m) => m.tipo === "video");
                              const capaSrc =
                                  (primeiraImagem && primeiraImagem.src) ||
                                  (primeiroVideo && (primeiroVideo.poster || primeiroVideo.thumbUrl)) ||
                                  "";

                              const thumbHtml = capaSrc
                                  ? `<img src="${codificarCaminhoMidia(ajustarCaminho(capaSrc))}" alt="${projeto.nome}" loading="lazy" decoding="async">`
                                  : `<span class="card-portfolio-membro__thumb-badge">${primeiroVideo ? "Vídeo" : "Case"}</span>`;

                              return `
                                <button
                                    type="button"
                                    class="card-portfolio-membro__item"
                                    data-membro-projeto-idx="${idxProjeto}"
                                    aria-label="Abrir detalhes do projeto ${projeto.nome}">
                                    <span class="card-portfolio-membro__thumb">${thumbHtml}</span>
                                    <span class="card-portfolio-membro__item-texto">
                                        <span class="card-portfolio-membro__item-categoria">${projeto.categoria}</span>
                                        <span class="card-portfolio-membro__item-titulo">${projeto.nome}</span>
                                    </span>
                                </button>
                              `;
                          })
                          .join("")
                    : `<p class="card-portfolio-membro__vazio">Nenhum projeto cadastrado para este integrante no momento.</p>`;

            const rotuloQuantidade =
                projetosMembro.length === 1 ? "1 projeto cadastrado" : `${projetosMembro.length} projetos cadastrados`;

            card.innerHTML = `
                <div class="card-portfolio-membro__midia">${fotoHtml}</div>
                <div class="card-portfolio-membro__cabecalho">
                    <span class="card-portfolio-membro__cargo">${membro.cargo}</span>
                    <h4 class="card-portfolio-membro__nome">${membro.nome}</h4>
                    <span class="card-portfolio-membro__contagem">${rotuloQuantidade}</span>
                </div>
                <div class="card-portfolio-membro__lista">
                    ${listaHtml}
                </div>
                <div class="card-portfolio-membro__rodape">
                    <a
                        href="${ajustarCaminho(`paginas/projetos.html#portfolio-${membro.id}`)}"
                        class="botao botao--secundario-escuro card-portfolio-membro__cta">
                        Ver portfólio de ${primeiroNome}
                    </a>
                </div>
            `;

            card.querySelectorAll("[data-membro-projeto-idx]").forEach((botaoItem) => {
                const idx = Number(botaoItem.getAttribute("data-membro-projeto-idx"));
                const projetoAlvo = previaProjetos[idx];
                if (projetoAlvo && typeof aoAbrirProjeto === "function") {
                    botaoItem.addEventListener("click", () => aoAbrirProjeto(projetoAlvo));
                }
            });

            gradeEquipeHome.appendChild(card);
        });
    }
}
