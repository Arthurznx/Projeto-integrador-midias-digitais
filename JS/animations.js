/* ==========================================================================
   ANIMATIONS.JS - Animações de Entrada e Contagem Numérica Progressiva
   Finalidade: Revelar blocos da página suavemente conforme entram na área
   visível da tela e animar os indicadores da seção Resultados.
   ========================================================================== */

/**
 * Observa elementos com a classe ".revelar" e adiciona ".revelar--visivel"
 * quando aparecem na janela do navegador.
 */
function observarElementosRevelacao() {
    const elementos = document.querySelectorAll(".revelar");
    if (elementos.length === 0) {
        return;
    }

    const prefereMovimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || prefereMovimentoReduzido) {
        elementos.forEach((el) => el.classList.add("revelar--visivel"));
        return;
    }

    const observador = new IntersectionObserver(
        (entradas, instancia) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("revelar--visivel");
                    instancia.unobserve(entrada.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    elementos.forEach((el) => observador.observe(el));
}

/**
 * Executa a animação progressiva de um número até o valor alvo.
 * @param {HTMLElement} elementoNumero - Elemento que exibe o número.
 * @param {number} valorFinal - Valor numérico final.
 * @param {string} sufixo - Texto exibido após o número (ex: "+", " anos").
 */
function animarContador(elementoNumero, valorFinal, sufixo = "") {
    const duracaoMs = 1500;
    const inicio = performance.now();

    function atualizarQuadro(agora) {
        const progresso = Math.min((agora - inicio) / duracaoMs, 1);
        // Curva suave easeOutCubic para desaceleração natural no final
        const fatorSuave = 1 - Math.pow(1 - progresso, 3);
        const valorAtual = Math.round(valorFinal * fatorSuave);

        elementoNumero.textContent = `${valorAtual}${sufixo}`;

        if (progresso < 1) {
            requestAnimationFrame(atualizarQuadro);
        }
    }

    requestAnimationFrame(atualizarQuadro);
}

/**
 * Inicializa o disparo dos contadores quando a seção de Resultados entra na tela.
 */
function inicializarContadores() {
    const secaoResultados = document.getElementById("resultados");
    const contadores = document.querySelectorAll("[data-contador-valor]");

    if (!secaoResultados || contadores.length === 0) {
        return;
    }

    const prefereMovimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const executarTodos = () => {
        contadores.forEach((contador) => {
            const valor = Number(contador.getAttribute("data-contador-valor")) || 0;
            const sufixo = contador.getAttribute("data-contador-sufixo") || "";

            if (prefereMovimentoReduzido) {
                contador.textContent = `${valor}${sufixo}`;
            } else {
                animarContador(contador, valor, sufixo);
            }
        });
    };

    if (!("IntersectionObserver" in window) || prefereMovimentoReduzido) {
        executarTodos();
        return;
    }

    let jaAnimado = false;
    const observador = new IntersectionObserver(
        (entradas, instancia) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting && !jaAnimado) {
                    jaAnimado = true;
                    executarTodos();
                    instancia.unobserve(secaoResultados);
                }
            });
        },
        { threshold: 0.25 }
    );

    observador.observe(secaoResultados);
}
