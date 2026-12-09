/* ==========================================================================
   WHATSAPP.JS - Configuração Centralizada e Botão Flutuante do WhatsApp
   Finalidade: Centralizar o número oficial da agência e a mensagem inicial,
   gerar links válidos da API oficial wa.me com encodeURIComponent e injetar
   o botão flutuante acessível em todas as páginas do website.
   ========================================================================== */

/**
 * CONFIGURAÇÃO CENTRALIZADA DO WHATSAPP
 * Substitua "55SEUNUMERO" pelo número oficial da agência com DDI (55) e DDD,
 * sem espaços, parênteses ou traços. Exemplo: "5511999999999".
 */
const configuracoes = {
    whatsapp: "5583998537712",
    mensagemPadrao:
        "Olá! Conheci a agência pelo site e gostaria de saber mais sobre os serviços oferecidos."
};

/**
 * Gera a URL oficial do WhatsApp (https://wa.me/...) com a mensagem codificada.
 * @param {string} [mensagemPersonalizada] - Mensagem opcional para contextos específicos (ex: nome do serviço).
 * @returns {string} URL completa pronta para abertura em nova aba.
 */
function gerarLinkWhatsApp(mensagemPersonalizada) {
    const mensagem = mensagemPersonalizada || configuracoes.mensagemPadrao;
    const numeroBruto = String(configuracoes.whatsapp || "").trim();

    // Preserva o identificador demonstrativo "55SEUNUMERO" caso ainda não tenha sido substituído,
    // ou remove caracteres não numéricos quando um telefone real for informado.
    const numeroLimpo =
        numeroBruto === "55SEUNUMERO" ? numeroBruto : numeroBruto.replace(/\D/g, "");

    return `https://wa.me/${numeroLimpo}?text=${encodeURIComponent(mensagem)}`;
}

/**
 * Cria e insere o botão flutuante do WhatsApp no final do <body> e atualiza
 * qualquer botão/link com o atributo [data-whatsapp-link] na página atual.
 */
function inicializarWhatsApp() {
    // Atualiza links de WhatsApp presentes dentro das seções (Contato, Serviços, etc.)
    const botoesContextuais = document.querySelectorAll("[data-whatsapp-link]");
    botoesContextuais.forEach((botao) => {
        const mensagemCustomizada = botao.getAttribute("data-whatsapp-mensagem");
        botao.setAttribute("href", gerarLinkWhatsApp(mensagemCustomizada || undefined));
        botao.setAttribute("target", "_blank");
        botao.setAttribute("rel", "noopener noreferrer");
    });

    // Evita duplicar o botão flutuante caso a função seja chamada mais de uma vez
    if (document.getElementById("botao-whatsapp-flutuante")) {
        return;
    }

    const botaoFlutuante = document.createElement("a");
    botaoFlutuante.id = "botao-whatsapp-flutuante";
    botaoFlutuante.className = "whatsapp-flutuante";
    botaoFlutuante.href = gerarLinkWhatsApp();
    botaoFlutuante.target = "_blank";
    botaoFlutuante.rel = "noopener noreferrer";
    botaoFlutuante.setAttribute(
        "aria-label",
        "Conversar com a agência pelo WhatsApp (abre em nova aba)"
    );
    botaoFlutuante.title = "Fale conosco pelo WhatsApp";

    // Ícone oficial do WhatsApp em SVG vetorial usando currentColor (respeita a paleta)
    botaoFlutuante.innerHTML = `
        <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.348.613 4.642 1.78 6.662L2.56 29.556l7.064-1.852a13.28 13.28 0 0 0 6.38 1.635h.006c7.363 0 13.337-5.974 13.337-13.335 0-3.562-1.387-6.912-3.908-9.431A13.246 13.246 0 0 0 16.004 2.667zm7.768 18.887c-.328.922-1.916 1.763-2.648 1.874-.673.1-1.525.144-2.46-.155-.567-.18-1.294-.42-2.226-.823-3.917-1.692-6.476-5.643-6.672-5.904-.195-.261-1.594-2.12-1.594-4.043 0-1.923 1.007-2.868 1.365-3.26.357-.39.78-.489 1.04-.489.26 0 .52.002.748.013.24.012.561-.091.878.67.325.782 1.106 2.699 1.203 2.895.098.195.163.423.033.684-.13.261-.195.423-.39.651-.195.228-.411.509-.586.684-.195.195-.398.406-.171.797.228.39 1.012 1.67 2.173 2.705 1.493 1.331 2.752 1.744 3.142 1.939.39.195.618.163.846-.098.228-.261.976-1.139 1.236-1.53.261-.391.521-.326.879-.195.358.13 2.278 1.074 2.668 1.27.39.195.65.293.748.456.098.163.098.944-.23 1.866z"/>
        </svg>
    `;

    document.body.appendChild(botaoFlutuante);
}
