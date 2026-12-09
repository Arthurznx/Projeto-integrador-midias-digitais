/* ==========================================================================
   FORM.JS - Validação e Estrutura de Integração do Formulário de Contato
   Finalidade: Validar todos os campos do formulário na página de Contato,
   pré-selecionar serviços vindos por parâmetro de URL (?servico=...) e
   preparar o envio real para API/serviço externo sem simular entregas falsas.
   ========================================================================== */

/**
 * Configuração de integração do formulário.
 * Para conectar a um serviço real posteriormente, informe a URL do endpoint
 * (ex: "https://formspree.io/f/seu_codigo") na propriedade `endpoint`.
 */
const CONFIG_FORMULARIO = {
    endpoint: "",
    metodo: "POST"
};

/**
 * Seleciona automaticamente um serviço no campo <select> do formulário.
 * @param {string} nomeServico - Nome exato do serviço para pré-selecionar.
 */
function selecionarServicoNoFormulario(nomeServico) {
    const campoServico = document.getElementById("campo-servico");
    if (!campoServico || !nomeServico) {
        return;
    }

    const opcoes = Array.from(campoServico.options);
    const encontrada = opcoes.find((opcao) => opcao.value === nomeServico);
    if (encontrada) {
        campoServico.value = nomeServico;
    }
}

/**
 * Inicializa o preenchimento das opções de serviço e a validação do formulário.
 */
function inicializarFormulario() {
    const formulario = document.getElementById("formulario-contato");
    const campoNome = document.getElementById("campo-nome");
    const campoEmail = document.getElementById("campo-email");
    const campoEmpresa = document.getElementById("campo-empresa");
    const campoServico = document.getElementById("campo-servico");
    const campoMensagem = document.getElementById("campo-mensagem");
    const campoPrivacidade = document.getElementById("campo-privacidade");
    const caixaFeedback = document.getElementById("feedback-formulario");

    if (!formulario || !campoNome || !campoEmail || !campoEmpresa || !campoServico || !campoMensagem || !campoPrivacidade) {
        return;
    }

    // Popula o <select> de serviços dinamicamente a partir de SERVICOS_AGENCIA (JS/data.js)
    if (typeof SERVICOS_AGENCIA !== "undefined" && Array.isArray(SERVICOS_AGENCIA)) {
        SERVICOS_AGENCIA.forEach((servico) => {
            const opcao = document.createElement("option");
            opcao.value = servico.nome;
            opcao.textContent = servico.nome;
            campoServico.appendChild(opcao);
        });
    }

    // Caso o visitante tenha vindo de outra página com ?servico=..., pré-seleciona o serviço
    const parametrosUrl = new URLSearchParams(window.location.search);
    const servicoUrl = parametrosUrl.get("servico");
    if (servicoUrl) {
        selecionarServicoNoFormulario(servicoUrl);
    }

    function definirErro(controle, idErro, mensagemErro) {
        const elementoErro = document.getElementById(idErro);
        const possuiErro = Boolean(mensagemErro);

        if (controle.type !== "checkbox") {
            controle.classList.toggle("formulario__controle--erro", possuiErro);
        }
        controle.setAttribute("aria-invalid", String(possuiErro));

        if (elementoErro) {
            elementoErro.textContent = mensagemErro;
        }
    }

    function validarCampos() {
        let valido = true;

        const nome = campoNome.value.trim();
        if (nome.length < 3) {
            definirErro(campoNome, "erro-nome", "Informe seu nome completo (mínimo de 3 caracteres).");
            valido = false;
        } else {
            definirErro(campoNome, "erro-nome", "");
        }

        const email = campoEmail.value.trim();
        const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!padraoEmail.test(email)) {
            definirErro(campoEmail, "erro-email", "Informe um endereço de e-mail válido.");
            valido = false;
        } else {
            definirErro(campoEmail, "erro-email", "");
        }

        const empresa = campoEmpresa.value.trim();
        if (empresa.length < 2) {
            definirErro(campoEmpresa, "erro-empresa", "Informe o nome da sua empresa ou marca.");
            valido = false;
        } else {
            definirErro(campoEmpresa, "erro-empresa", "");
        }

        if (!campoServico.value) {
            definirErro(campoServico, "erro-servico", "Selecione o serviço desejado.");
            valido = false;
        } else {
            definirErro(campoServico, "erro-servico", "");
        }

        const mensagem = campoMensagem.value.trim();
        if (mensagem.length < 15) {
            definirErro(campoMensagem, "erro-mensagem", "Descreva seu objetivo com pelo menos 15 caracteres.");
            valido = false;
        } else {
            definirErro(campoMensagem, "erro-mensagem", "");
        }

        if (!campoPrivacidade.checked) {
            definirErro(campoPrivacidade, "erro-privacidade", "É necessário concordar com o aviso de privacidade.");
            valido = false;
        } else {
            definirErro(campoPrivacidade, "erro-privacidade", "");
        }

        return valido;
    }

    function exibirFeedback(tipo, htmlMensagem) {
        if (!caixaFeedback) {
            return;
        }
        caixaFeedback.className = `formulario__feedback formulario__feedback--visivel formulario__feedback--${tipo}`;
        caixaFeedback.innerHTML = htmlMensagem;
    }

    [campoNome, campoEmail, campoEmpresa, campoMensagem].forEach((campo) => {
        campo.addEventListener("input", () => {
            if (campo.classList.contains("formulario__controle--erro")) {
                validarCampos();
            }
        });
    });

    campoServico.addEventListener("change", () => {
        if (campoServico.classList.contains("formulario__controle--erro")) {
            validarCampos();
        }
    });

    campoPrivacidade.addEventListener("change", () => {
        if (campoPrivacidade.getAttribute("aria-invalid") === "true") {
            validarCampos();
        }
    });

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        if (!validarCampos()) {
            exibirFeedback(
                "atencao",
                "<strong>Revise os campos destacados</strong> antes de prosseguir com sua solicitação."
            );
            return;
        }

        const dadosColetados = {
            nome: campoNome.value.trim(),
            email: campoEmail.value.trim(),
            empresa: campoEmpresa.value.trim(),
            servico: campoServico.value,
            mensagem: campoMensagem.value.trim()
        };

        if (CONFIG_FORMULARIO.endpoint.trim() !== "") {
            const btnEnviar = document.getElementById("btn-enviar-formulario");
            if (btnEnviar) {
                btnEnviar.disabled = true;
                btnEnviar.textContent = "Enviando...";
            }

            try {
                const resposta = await fetch(CONFIG_FORMULARIO.endpoint, {
                    method: CONFIG_FORMULARIO.metodo,
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    body: JSON.stringify(dadosColetados)
                });

                if (!resposta.ok) {
                    throw new Error(`Erro HTTP ${resposta.status}`);
                }

                exibirFeedback(
                    "sucesso",
                    "<strong>Solicitação enviada com sucesso!</strong> Nossa equipe analisará suas informações e retornará em breve."
                );
                formulario.reset();
            } catch (erro) {
                exibirFeedback(
                    "atencao",
                    "<strong>Não foi possível concluir o envio automático.</strong> Verifique a configuração do endpoint ou fale com nossa equipe pelo WhatsApp."
                );
            } finally {
                if (btnEnviar) {
                    btnEnviar.disabled = false;
                    btnEnviar.textContent = "Enviar solicitação";
                }
            }
            return;
        }

        const emailDestino =
            typeof AGENCIA_CONFIG !== "undefined" ? AGENCIA_CONFIG.contato.email : "contato@framessocialmidias.exemplo.br";
        const assunto = encodeURIComponent(`Contato via site — ${dadosColetados.servico} (${dadosColetados.empresa})`);
        const corpo = encodeURIComponent(
            `Nome: ${dadosColetados.nome}\nE-mail: ${dadosColetados.email}\nEmpresa: ${dadosColetados.empresa}\nServiço desejado: ${dadosColetados.servico}\n\nMensagem:\n${dadosColetados.mensagem}`
        );

        exibirFeedback(
            "info",
            `<strong>Validação concluída!</strong> Nenhum servidor de envio automático foi conectado ainda (configure <code>CONFIG_FORMULARIO.endpoint</code> em <code>JS/form.js</code> para envio via API).<br><br>
            Se desejar enviar estes dados pelo seu aplicativo de e-mail agora, <a href="mailto:${emailDestino}?subject=${assunto}&body=${corpo}" style="text-decoration:underline;font-weight:700;">clique aqui para abrir o rascunho de e-mail</a>.`
        );
    });
}
