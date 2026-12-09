/* ==========================================================================
   DATA.JS - Central de Conteúdos, Configurações e Dados da Agência
   ==========================================================================
   ESTE É O PRINCIPAL ARQUIVO PARA EDIÇÃO DE CONTEÚDO.
   Aqui você pode alterar rapidamente:
   - Links globais do menu de navegação (MENU_NAVEGACAO)
   - Nome da agência, logotipos e descrição institucional (AGENCIA_CONFIG)
   - Links de redes sociais e informações de contato
   - Equipe multidisciplinar da página Sobre Nós (EQUIPE_AGENCIA)
   - Lista completa de serviços com benefícios e objetivo (SERVICOS_AGENCIA)
   - Projetos do portfólio (PROJETOS_PORTFOLIO)
   - Indicadores numéricos demonstrativos (INDICADORES_RESULTADOS)
   - Depoimentos demonstrativos de clientes (DEPOIMENTOS_CLIENTES)
   ========================================================================== */

/**
 * Links globais do menu principal (5 páginas).
 * Todos os caminhos partem da raiz do projeto; a navegação converte
 * automaticamente para "../" quando o usuário está dentro da pasta /paginas/.
 */
const MENU_NAVEGACAO = [
    { id: "inicio", rotulo: "Início", caminho: "index.html" },
    { id: "sobre", rotulo: "Sobre nós", caminho: "paginas/sobre.html" },
    { id: "servicos", rotulo: "Serviços", caminho: "paginas/servicos.html" },
    { id: "projetos", rotulo: "Projetos", caminho: "paginas/projetos.html" },
    { id: "contato", rotulo: "Contato", caminho: "paginas/contato.html" }
];

/**
 * Configurações gerais da agência: identidade, contato e redes sociais.
 * Altere os valores abaixo para personalizar o site para a sua empresa.
 */
const AGENCIA_CONFIG = {
    nome: "Frames Social Mídias",
    slogan: "Estratégia, Criatividade e Tecnologia para Marcas.",
    descricaoInstitucional:
        "Agência estratégica de marketing digital, branding e social media dedicada a transformar marcas em referências do seu segmento.",
    descricaoHero:
        "Unimos posicionamento de marca, direção criativa e tecnologia orientada a dados para construir presenças digitais sólidas, memoráveis e preparadas para gerar crescimento real.",
    logoClaro: "assets/logo/Logo.png",
    logoEscuro: "assets/logo/Logo.png",
    anoDireitos: 2026,
    contato: {
        email: "framessocialmidias@gmail.com",
        telefone: "(83) 9 9853-7712",
        endereco: "Rua Embaixador Sérgio Vieira de Melo, 553 — Gramame, João Pessoa - PB, CEP 58068-050",
        horario: "Segunda a sexta, das 9h às 18h"
    },
    redesSociais: [
        {
            id: "instagram",
            nome: "Instagram",
            /* Informe a URL oficial do perfil quando desejar alterá-la (ex: "https://instagram.com/seu_perfil") */
            url: "https://www.instagram.com/framessocialmidia/",
            usuario: "@framessocialmidia"
        },
        {
            id: "whatsapp",
            nome: "WhatsApp",
            /* Link direto configurado para atendimento oficial da agência no WhatsApp */
            url: "https://wa.me/5583998537712",
            usuario: "(83) 9 9853-7712"
        }
    ]
};

/**
 * Membros oficiais da equipe exibidos na seção "Nossa Equipe" (paginas/sobre.html)
 * e vinculados aos respectivos portfólios individuais em paginas/projetos.html.
 *
 * IMPORTANTE:
 * - Cadastre aqui APENAS integrantes oficiais/fixos da empresa.
 * - Colaboradores externos ou participantes pontuais de projetos NÃO devem entrar
 *   neste array; cadastre-os na propriedade `colaboradores` do respectivo projeto
 *   em PROJETOS_PORTFOLIO.
 *
 * COMO ADICIONAR OU EDITAR INTEGRANTES OFICIAIS:
 * 1. Insira ou edite os objetos dentro do array EQUIPE_AGENCIA abaixo.
 * 2. Salve a fotografia em "assets/images/" ou "assets/images/equipe/"
 *    (recomendado: JPG ou WebP, proporção quadrada 1:1 ou retrato 4:5).
 * 3. Informe o caminho em `imagem` (ex: "assets/images/equipe/nome.jpg").
 *    Se deixar `imagem: ""`, o card exibirá automaticamente um espaço reservado elegante.
 * 4. Preencha `linkedin` e `instagram` com as URLs completas quando disponíveis,
 *    ou deixe "" para ocultar o respectivo botão de rede social.
 */
const EQUIPE_AGENCIA = [
    {
        id: "beatriz",
        nome: "Beatriz Marques",
        cargo: "Direção de Estratégia & Branding",
        descricao: "Conduz diagnósticos de mercado, posicionamento de marca e alinhamento entre objetivos comerciais e comunicação.",
        imagem: "assets/images/FOTO_BEATRIZ.JPG",
        imagemPortfolio: "assets/images/FOTO_BEATRIZ_PORTFOLIO.jpg"
    },
    {
        id: "guilherme",
        nome: "Guilherme Pacote",
        cargo: "Direção Criativa & Identidade Visual",
        descricao: "Lidera a criação de sistemas visuais, interfaces digitais e diretrizes estéticas consistentes para cada cliente.",
        imagem: "assets/images/FOTO_PACOTE_SOBRE.jpg",
        imagemPortfolio: "assets/images/FOTO_PACOTE_PORTFOLIO.jpg"
    },
    {
        id: "arthur",
        nome: "Arthur Guilherme",
        cargo: "Tecnologia Web & SEO Técnico",
        descricao: "Responsável pela arquitetura de sites responsivos, velocidade de carregamento, acessibilidade e base orgânica.",
        imagem: "assets/images/FOTO_ARTHUR_SOBRE.jpg",
        imagemPortfolio: "assets/images/FOTO_ARTHUR_PORTFOLIO.jpg"
    }
];

/**
 * Colaboradores externos que participam apenas de projetos específicos.
 * NÃO são exibidos na página "Sobre Nós" (paginas/sobre.html).
 * Para associar a qualquer projeto em PROJETOS_PORTFOLIO, informe o `id`
 * (ou o nome completo em texto) no array opcional `colaboradores` do projeto.
 */
const COLABORADORES_EXTERNOS = [
    {
        id: "leticia",
        nome: "Letícia Vitor"
    },
    {
        id: "manoel",
        nome: "Manoel Barbosa"
    },
    {
        id: "bruna",
        nome: "Bruna Vitória"
    },
    {
        id: "lauriane",
        nome: "Lauriane Noemia"
    }
];

/**
 * Lista completa de serviços oferecidos pela agência.
 * Cada objeto gera cards resumidos na página inicial, cards detalhados em
 * paginas/servicos.html, opções no formulário de contato e modal de entregáveis.
 */
const SERVICOS_AGENCIA = [
    {
        id: "branding",
        numero: "01",
        nome: "Branding e posicionamento de marca",
        resumo: "Construção estratégica de propósito, proposta de valor, tom de voz e diferenciação competitiva para tornar sua marca memorável.",
        objetivoEstrategico: "Consolidar percepção de valor superior, clareza de mercado e reconhecimento duradouro diante da concorrência.",
        beneficios: [
            "Diferenciação clara frente aos concorrentes",
            "Discurso unificado entre marketing e vendas",
            "Maior confiança e autoridade na negociação"
        ],
        publicoIdeal: "Empresas em expansão ou reposicionamento que precisam ganhar autoridade e clareza de mercado.",
        entregaveis: [
            "Pesquisa de mercado e diagnóstico de percepção",
            "Definição de propósito, arquétipo e pilares de marca",
            "Plataforma de posicionamento e tom de voz verbal",
            "Guia estratégico (Brandbook) para orientar toda a comunicação"
        ],
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`
    },
    {
        id: "identidade-visual",
        numero: "02",
        nome: "Identidade visual",
        resumo: "Sistema gráfico autoral completo com logotipo, paleta cromática, tipografia e aplicações consistentes em pontos físicos e digitais.",
        objetivoEstrategico: "Traduzir a essência da marca em elementos visuais profissionais, replicáveis e imediatamente reconhecíveis.",
        beneficios: [
            "Padronização estética em todos os canais",
            "Materiais prontos para uso digital e impresso",
            "Primeira impressão sólida e contemporânea"
        ],
        publicoIdeal: "Negócios novos ou marcas que precisam modernizar sua imagem para transmitir mais profissionalismo.",
        entregaveis: [
            "Desenvolvimento de logotipo principal e variações responsivas",
            "Definição de paleta de cores, tipografia e grafismos",
            "Manual completo de aplicação da identidade visual",
            "Templates iniciais para apresentações, papelaria e redes"
        ],
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"></path><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="m2 2 7.586 7.586"></path></svg>`
    },
    {
        id: "gestao-redes-sociais",
        numero: "03",
        nome: "Gestão de redes sociais",
        resumo: "Planejamento editorial, calendário estratégico, design de peças e análise de engajamento para construir comunidade ativa.",
        objetivoEstrategico: "Manter presença constante e relevante nos canais sociais, fortalecendo relacionamento e lembrança de marca.",
        beneficios: [
            "Calendário mensal alinhado às metas do negócio",
            "Identidade visual coerente em cada publicação",
            "Leitura contínua de métricas de engajamento"
        ],
        publicoIdeal: "Marcas que desejam constância, estética alinhada e relacionamento próximo com seu público.",
        entregaveis: [
            "Calendário editorial mensal orientado a objetivos",
            "Direção de arte para feed, carrosséis e vídeos curtos",
            "Copywriting estratégico e gestão de interações",
            "Relatório mensal de alcance, engajamento e aprendizados"
        ],
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`
    },
    {
        id: "producao-conteudo",
        numero: "04",
        nome: "Produção de conteúdo",
        resumo: "Criação de artigos, roteiros, e-books e materiais ricos pensados para educar o mercado e fortalecer a autoridade da empresa.",
        objetivoEstrategico: "Atrair e educar potenciais clientes por meio de conteúdos úteis que respondem às dúvidas reais da jornada de compra.",
        beneficios: [
            "Construção de autoridade no segmento de atuação",
            "Apoio direto ao time comercial com materiais ricos",
            "Base sólida para ranqueamento orgânico e nutrição"
        ],
        publicoIdeal: "Empresas B2B e B2C que buscam atrair clientes qualificados por meio de informação relevante.",
        entregaveis: [
            "Artigos otimizados para blog e SEO",
            "Roteiros para vídeos institucionais e educativos",
            "Materiais ricos (e-books, checklists e guias)",
            "Textos persuasivos para páginas e e-mail marketing"
        ],
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`
    },
    {
        id: "trafego-pago",
        numero: "05",
        nome: "Tráfego pago e campanhas publicitárias",
        resumo: "Planejamento, segmentação e otimização de anúncios em Google Ads, Meta Ads e LinkedIn Ads com foco em geração de demanda.",
        objetivoEstrategico: "Acelerar a aquisição de oportunidades comerciais qualificadas com controle preciso de verba e retorno sobre investimento.",
        beneficios: [
            "Segmentação direcionada ao perfil de cliente ideal",
            "Acompanhamento de conversões e custo por lead",
            "Otimização constante de criativos e públicos"
        ],
        publicoIdeal: "Negócios que precisam acelerar a aquisição de leads, agendamentos ou vendas com controle de investimento.",
        entregaveis: [
            "Estruturação de campanhas por etapa do funil",
            "Configuração de pixels, conversões e rastreamento",
            "Testes A/B contínuos de criativos e segmentações",
            "Otimização semanal de custo por oportunidade e ROI"
        ],
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>`
    },
    {
        id: "desenvolvimento-web",
        numero: "06",
        nome: "Desenvolvimento de sites e landing pages",
        resumo: "Sites institucionais e páginas de alta conversão com design responsivo, velocidade, acessibilidade e código limpo.",
        objetivoEstrategico: "Transformar o site em um ativo proprietário rápido, confiável e orientado à geração de contatos comerciais.",
        beneficios: [
            "Experiência fluida em celulares, tablets e desktops",
            "Código semântico preparado para SEO e velocidade",
            "Estrutura pensada para conversão de visitantes"
        ],
        publicoIdeal: "Empresas que precisam transformar visitantes em contatos comerciais com uma vitrine digital profissional.",
        entregaveis: [
            "Arquitetura de informação e design de interface (UI/UX)",
            "Desenvolvimento responsivo para desktop, tablet e mobile",
            "Otimização técnica de carregamento e SEO inicial",
            "Integração com formulários, WhatsApp e ferramentas de análise"
        ],
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`
    },
    {
        id: "seo-organico",
        numero: "07",
        nome: "SEO e posicionamento orgânico",
        resumo: "Auditoria técnica, pesquisa de palavras-chave e otimização estrutural para conquistar posições relevantes no Google.",
        objetivoEstrategico: "Construir tráfego orgânico qualificado e recorrente, reduzindo a dependência exclusiva de anúncios pagos.",
        beneficios: [
            "Visibilidade para buscas com alta intenção de compra",
            "Correção de gargalos técnicos de indexação",
            "Crescimento sustentável de acessos ao longo do tempo"
        ],
        publicoIdeal: "Marcas que desejam construir tráfego recorrente e reduzir a dependência exclusiva de mídia paga.",
        entregaveis: [
            "Auditoria técnica de velocidade, indexação e estrutura HTML",
            "Mapeamento de palavras-chave por intenção de busca",
            "Otimização On-Page de títulos, headings e semântica",
            "Acompanhamento de evolução orgânica e páginas prioritárias"
        ],
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`
    },
    {
        id: "inbound-marketing",
        numero: "08",
        nome: "Inbound marketing",
        resumo: "Jornadas automatizadas de atração, nutrição e qualificação de leads para conduzir potenciais clientes até o momento de compra.",
        objetivoEstrategico: "Criar um funil previsível que atrai visitantes, captura contatos e entrega leads preparados ao time comercial.",
        beneficios: [
            "Relacionamento automatizado e personalizado",
            "Melhor aproveitamento da base de contatos",
            "Qualificação prévia antes da abordagem de vendas"
        ],
        publicoIdeal: "Empresas com ciclo de decisão consultivo que precisam educar e nutrir contatos antes da abordagem comercial.",
        entregaveis: [
            "Desenho da jornada do comprador e pontos de conversão",
            "Landing pages de captura integradas a fluxos de automação",
            "Réguas de relacionamento e nutrição por e-mail",
            "Critérios de qualificação de leads (Lead Scoring)"
        ],
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>`
    },
    {
        id: "estrategias-comerciais",
        numero: "09",
        nome: "Estratégias comerciais e vendas",
        resumo: "Integração entre marketing e time comercial (Smarketing), organização de funil, playbooks de abordagem e metas de conversão.",
        objetivoEstrategico: "Alinhar discurso, atendimento e CRM para transformar os leads gerados pelo marketing em receita efetiva.",
        beneficios: [
            "Redução de perdas entre clique e proposta",
            "Processos comerciais mais ágeis e mensuráveis",
            "Feedback contínuo para melhorar campanhas"
        ],
        publicoIdeal: "Operações que geram contatos digitais mas precisam estruturar o processo de atendimento e fechamento.",
        entregaveis: [
            "Diagnóstico do funil comercial e gargalos de conversão",
            "Definição de etapas de CRM e rotinas de follow-up",
            "Alinhamento de discurso entre anúncios e vendas",
            "Indicadores compartilhados de marketing e vendas"
        ],
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V10"></path><path d="M18 20V4"></path><path d="M6 20v-4"></path></svg>`
    },
    {
        id: "consultoria-digital",
        numero: "10",
        nome: "Consultoria e planejamento digital",
        resumo: "Acompanhamento estratégico próximo para orientar lideranças e equipes internas na tomada de decisões digitais assertivas.",
        objetivoEstrategico: "Dar direção clara, priorizar investimentos e capacitar a equipe interna para executar com autonomia e método.",
        beneficios: [
            "Visão externa especializada sem ruídos operacionais",
            "Priorização trimestral orientada a impacto",
            "Acompanhamento executivo de metas e fornecedores"
        ],
        publicoIdeal: "Gestores e equipes internas que já executam ações, mas precisam de direção estratégica e revisão especializada.",
        entregaveis: [
            "Reuniões periódicas de direcionamento e revisão de metas",
            "Plano trimestral de prioridades e alocação de recursos",
            "Avaliação de fornecedores, ferramentas e campanhas",
            "Capacitação prática do time interno sobre boas práticas"
        ],
        iconeSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>`
    }
];

/**
 * Projetos exibidos na página inicial (destaques) e divididos por responsável
 * em paginas/projetos.html.
 *
 * MODELO PADRONIZADO DE CADA PROJETO EM PROJETOS_PORTFOLIO:
 * Campos principais:
 * - id: identificador único em minúsculas com hífens
 * - responsavel: "empresa" | "guilherme" | "arthur" | "beatriz" (ou array ["beatriz", "guilherme"])
 * - nome: título do projeto
 * - categoria: "Branding" | "Identidade Visual" | "Social Media" | "Desenvolvimento Web" | "Campanhas"
 *
 * Campos opcionais (mantenha no cadastro; se ficarem vazios "" ou [], a seção fica oculta no site):
 * - colaboradores: [] (IDs de EQUIPE_AGENCIA, IDs de COLABORADORES_EXTERNOS ou nomes completos)
 * - descricao: resumo breve do projeto
 * - link: URL externa publicada ("https://...") ou ""
 * - imagens: [] (caminhos em assets/images/)
 * - videos: [] (arquivos .mp4/.webm/.ogg/.mov em assets/ ou links YouTube, Vimeo, Google Drive)
 * - midias: opcional para intercalar imagens e vídeos em ordem personalizada
 * - desafio: contexto e desafio do projeto ou ""
 * - solucao: solução aplicada ou ""
 * - entregas: [] (lista de entregáveis)
 */
const PROJETOS_PORTFOLIO = [
    /* --- PORTFÓLIO DA EMPRESA (projetos institucionais e coletivos) --- */
    {
        id: "portfolio-educacional-senac-zona-sul-2026",
        responsavel: "empresa",
        colaboradores: ["arthur", "beatriz", "guilherme"],
        nome: "Senac Zona Sul — Portfólio Educacional 2026",
        categoria: "Identidade Visual",
        descricao: "Desenvolvimento de um portfólio institucional para apresentar as ações educacionais realizadas pelo Senac Zona Sul ao longo de 2026. O material reúne registros de cursos, capacitações, projetos integradores e vivências práticas em diferentes áreas profissionais, destacando a atuação da instituição na formação e qualificação de estudantes para o mercado de trabalho.",
        link: "https://canva.link/x33jjtx8ufcfn0i",
        imagens: [
            "assets/images/portfolio_senac_2026 (1).png",
            "assets/images/portfolio_senac_2026 (2).png",
            "assets/images/portfolio_senac_2026 (3).png",
            "assets/images/portfolio_senac_2026 (4).png",
            "assets/images/portfolio_senac_2026 (5).png",
            "assets/images/portfolio_senac_2026 (6).png",
            "assets/images/portfolio_senac_2026 (7).png",
            "assets/images/portfolio_senac_2026 (8).png",
            "assets/images/portfolio_senac_2026 (9).png",
            "assets/images/portfolio_senac_2026 (10).png",
            "assets/images/portfolio_senac_2026 (11).png",
            "assets/images/portfolio_senac_2026 (12).png",
            "assets/images/portfolio_senac_2026 (13).png",
            "assets/images/portfolio_senac_2026 (14).png",
            "assets/images/portfolio_senac_2026 (15).png",
            "assets/images/portfolio_senac_2026 (16).png",
            "assets/images/portfolio_senac_2026 (17).png",
            "assets/images/portfolio_senac_2026 (18).png",
            "assets/images/portfolio_senac_2026 (19).png",
            "assets/images/portfolio_senac_2026 (20).png",
            "assets/images/portfolio_senac_2026 (21).png",
            "assets/images/portfolio_senac_2026 (22).png",
            "assets/images/portfolio_senac_2026 (23).png",
            "assets/images/portfolio_senac_2026 (24).png",
            "assets/images/portfolio_senac_2026 (25).png",
            "assets/images/portfolio_senac_2026 (26).png",
            "assets/images/portfolio_senac_2026 (27).png",
            "assets/images/portfolio_senac_2026 (28).png",
            "assets/images/portfolio_senac_2026 (29).png",
            "assets/images/portfolio_senac_2026 (30).png",
            "assets/images/portfolio_senac_2026 (31).png",
            "assets/images/portfolio_senac_2026 (32).png",
            "assets/images/portfolio_senac_2026 (33).png",
            "assets/images/portfolio_senac_2026 (34).png",
            "assets/images/portfolio_senac_2026 (35).png"

        ],
        videos: [],
        desafio: "Organizar e apresentar um conjunto diversificado de ações educacionais em um único material institucional, valorizando as experiências dos alunos, a variedade de cursos oferecidos e a integração entre conhecimento teórico e prática profissional.",
        solucao: "Elaboração de uma apresentação editorial dividida por áreas de formação, com organização visual das atividades, títulos, fotografias e informações institucionais. O portfólio reúne experiências dos setores de Gastronomia, Tecnologia e Inovação, Moda e Design, Beleza e Estética, Oficinas e Ações e Gestão e Negócios.",
        entregas: [
            "Planejamento e organização do portfólio institucional",
            "Estruturação do sumário e das seções temáticas",
            "Apresentação das ações educacionais de 2026",
            "Registro das atividades do eixo de Gastronomia",
            "Apresentação de aulas criativas e desafios técnicos",
            "Registro de simulações de serviços de hotelaria e coquetelaria",
            "Apresentação de projetos integradores de confeitaria e outras turmas",
            "Registro da parceria educacional com a Seara",
            "Apresentação das ações de Tecnologia e Inovação",
            "Registro de cursos de Desenvolvimento Web e Assistente de Mídias Digitais",
            "Apresentação das atividades de Moda e Design",
            "Registro das capacitações de Beleza e Estética",
            "Apresentação das oficinas e ações desenvolvidas",
            "Registro das atividades do eixo de Gestão e Negócios",
            "Diagramação e organização visual do documento institucional"
        ]
    },
    
    /* --- PORTFÓLIO DE GUILHERME (Direção Criativa & Identidade Visual) --- */
    {
        id: "portfolio-fotografico-guilherme-pacote",
        responsavel: "guilherme",
        colaboradores: [],
        nome: "Portfólio Fotográfico — Guilherme Pacote",
        categoria: "Social Media",
        descricao: "Portfólio profissional de Guilherme Pacote, apresentando seu trabalho como fotógrafo e sua abordagem voltada a registros orgânicos e espontâneos. Seu estilo valoriza a fotografia ao ar livre, a luz natural, a organização de cores e a captura de momentos. Também demonstra sua habilidade em edição e aprimoramento de imagens.",
        link: "https://canva.link/d8ijk166l9nt541",
        imagens: [
            "assets/images/portifolio_pacote 01.png",
            "assets/images/portifolio_pacote 02.png",
            "assets/images/portifolio_pacote 03.png",
            "assets/images/portifolio_pacote 04.png",
            "assets/images/portifolio_pacote 05.png",
        ],
        videos: [],
        desafio: "Registrar momentos e ambientes de maneira espontânea, valorizando a iluminação natural, a composição visual e os detalhes de cada cena, mantendo uma identidade fotográfica consistente.",
        solucao: "Desenvolvimento de uma abordagem fotográfica que combina registros ao ar livre, exploração da luz natural, atenção às cores e estilos e edição das imagens para aprimorar sua qualidade e destacar os elementos de cada fotografia.",
        entregas: [
            "Fotografias de ambientes externos e paisagens",
            "Registros espontâneos de pessoas e eventos",
            "Fotografia com iluminação natural",
            "Composição e organização visual das imagens",
            "Edição e aprimoramento de fotografias",
            "Portfólio visual para apresentação dos trabalhos"
        ]
    },
    {
        id: "projeto-evolve-gestao-digital",
        responsavel: "guilherme",
        colaboradores: ["leticia"],
        nome: "Evolve — Gestão de Instagram e Produção Audiovisual",
        categoria: "Social Media",
        descricao: "Projeto de estratégia e gerenciamento de redes sociais para a academia Evolve, com o objetivo de fortalecer sua presença digital, atrair novos alunos e aumentar o engajamento com a comunidade. A proposta reúne produção de conteúdo visual, fotografia, vídeos e planejamento estratégico para o Instagram.",
        link: "https://canva.link/wvo8rz6ai94wgz2",
        imagens: [
            "assets/images/Proposta_comercial_evolve (1).png",
            "assets/images/Proposta_comercial_evolve (2).png",
            "assets/images/Proposta_comercial_evolve (3).png"
        ],
        videos: [],
        desafio: "Transformar o Instagram da Evolve em um canal estratégico de atração de novos alunos, destacando a energia do ambiente, a qualidade dos equipamentos, o profissionalismo dos professores e as atividades oferecidas pela academia, em um mercado fitness altamente visual e competitivo.",
        solucao: "Desenvolvimento de uma estratégia completa de presença digital, dividida entre produção de conteúdo visual e gerenciamento do Instagram. A proposta inclui registros fotográficos e audiovisuais das modalidades da academia, criação de artes para o Feed, carrosséis educativos, frases motivacionais, Reels, Stories e acompanhamento mensal dos resultados.",
        entregas: [
            "Gestão estratégica do Instagram (Feed e Stories)",
            "Planejamento e calendário mensal de postagens",
            "10 publicações mensais no Feed",
            "10 Reels mensais",
            "Roteirização e acompanhamento de Stories",
            "Produção de fotos e vídeos na academia",
            "10 visitas mensais para captação de conteúdo",
            "Registros das aulas de Spinning, Dança, Muay Thai, Cross Training e Musculação",
            "Criação de artes e carrosséis educativos",
            "Edição de conteúdos audiovisuais",
            "Relatórios mensais de desempenho, alcance e engajamento"
        ]
    },
    {
        id: "campanha-imperium-motor",
        responsavel: "guilherme",
        colaboradores: ["arthur"],
        nome: "Imperium Motor — A Sensação do Luxo Antes da Partida",
        categoria: "Campanhas",
        descricao: "Desenvolvimento de uma peça publicitária para a Imperium Motor, marca voltada ao segmento automotivo de luxo. A comunicação destaca uma experiência automotiva 360°, valorizando o design, o acabamento e os detalhes dos veículos, com o objetivo de despertar o interesse de um público de alto poder aquisitivo.",
        link: "https://canva.link/e16k4b8e7jrr55h",
        imagens: [
            "assets/images/Instagram Post Marketing Social Media.png",
        ],
        videos: [],
        desafio: "Fortalecer o posicionamento da Imperium Motor no mercado automotivo de luxo, transmitindo exclusividade, sofisticação e uma experiência diferenciada para potenciais clientes.",
        solucao: "Criação de uma comunicação visual elegante e sofisticada, utilizando uma composição predominantemente escura, detalhes em dourado e a imagem de um veículo de luxo. A peça apresenta o conceito de experiência automotiva 360° e utiliza a chamada 'A sensação do luxo antes da partida' para despertar o interesse do público e incentivar o agendamento de uma experiência.",
        entregas: [
            "Criação de peça publicitária para redes sociais",
            "Desenvolvimento do conceito de comunicação da campanha",
            "Direção visual com estética premium",
            "Composição de elementos gráficos e fotografia automotiva",
            "Aplicação da identidade visual da Imperium Motor",
            "Desenvolvimento de chamada publicitária para conversão",
            "Planejamento de divulgação digital"
        ]
    },
    {
        id: "projeto-jampa-tour",
        responsavel: "guilherme",
        colaboradores: ["arthur", "bruna"],
        nome: "Jampa Tour — Identidade e Plataforma de Turismo",
        categoria: "Campanhas",
        descricao: "Projeto de desenvolvimento e posicionamento digital da Jampa Tour, uma agência de turismo voltada à valorização das belezas naturais, culturais e históricas da Paraíba. A proposta combina uma identidade visual tropical e acolhedora com uma plataforma profissional para divulgação e agendamento de experiências turísticas.",
        link: "https://canva.link/bmwd47guwppzrcs",
        imagens: [
            "assets/images/mapa_mental_jampa.png"
        ],
        videos: [],
        desafio: "Desenvolver uma marca e uma presença digital capazes de transmitir a diversidade turística da Paraíba, destacando suas praias, patrimônios históricos e experiências culturais, além de oferecer uma maneira prática de apresentar e agendar passeios.",
        solucao: "Criação de uma identidade visual inspirada nas cores tropicais, nas praias paraibanas e no patrimônio histórico. A comunicação utiliza linguagem moderna, casual e acolhedora, com uma voz de marca cativante e simbólica. A proposta inclui um site profissional com funcionalidades informativas e publicitárias, divulgação de passeios turísticos litorâneos e históricos e agendamento de experiências.",
        entregas: [
            "Desenvolvimento do conceito e posicionamento da marca",
            "Definição da identidade visual e paleta de cores tropicais",
            "Criação de elementos gráficos inspirados na cultura paraibana",
            "Definição do tom de voz e linguagem da marca",
            "Planejamento de site profissional para a agência",
            "Estruturação de funcionalidades informativas e publicitárias",
            "Apresentação de passeios turísticos litorâneos",
            "Apresentação de passeios turísticos históricos",
            "Planejamento de pacotes de fotografias e imagens aéreas com drones",
            "Proposta de guias turísticos com treinamento diferenciado",
            "Funcionalidade de agendamento de passeios turísticos"
        ]
    },
    {
        id: "projeto-jampa-tour-portifolio",
        responsavel: "guilherme",
        colaboradores: ["arthur", "bruna"],
        nome: "Jampa Tour — Branding e Experiência Turística",
        categoria: "Branding",
        descricao: "Desenvolvimento do conceito e posicionamento da Jampa Tour, uma agência de turismo voltada à conexão de pessoas com as belezas naturais, a história e a cultura da Paraíba. O projeto apresenta uma marca acolhedora e contemporânea, que valoriza as experiências litorâneas, históricas e culturais do estado, além de propor uma presença digital profissional para divulgação e agendamento de passeios.",
        link: "https://canva.link/cxwgf1lsq947kzf",
        imagens: [
            "assets/images/Paraíba Tourism Portfolio (1).png",
            "assets/images/Paraíba Tourism Portfolio (2).png",
            "assets/images/Paraíba Tourism Portfolio (3).png",
            "assets/images/Paraíba Tourism Portfolio (4).png",
            "assets/images/Paraíba Tourism Portfolio (5).png",
            "assets/images/Paraíba Tourism Portfolio (6).png",
            "assets/images/Paraíba Tourism Portfolio (7).png",
            "assets/images/Paraíba Tourism Portfolio (8).png",
            "assets/images/Paraíba Tourism Portfolio (9).png"
        ],
        videos: [],
        desafio: "Construir uma marca capaz de representar a diversidade turística da Paraíba, transmitir confiança e acolhimento e destacar os diferenciais da agência em um mercado que exige comunicação atrativa e facilidade na contratação de experiências.",
        solucao: "Desenvolvimento de uma identidade visual inspirada nas paisagens e na cultura paraibana, utilizando azul oceano, verde tropical, amarelo dourado, areia e terracota. A proposta também contempla uma linguagem moderna e acolhedora, apresentação dos serviços turísticos, valorização dos guias, divulgação de experiências litorâneas e históricas e planejamento de uma plataforma digital para consulta e agendamento.",
        entregas: [
            "Desenvolvimento do conceito e posicionamento da marca",
            "Criação da identidade visual",
            "Definição da paleta de cores e tipografia",
            "Criação de elementos gráficos inspirados na Paraíba",
            "Definição do tom de voz e da comunicação da marca",
            "Planejamento de comunicação e presença digital",
            "Apresentação de experiências turísticas litorâneas",
            "Apresentação de roteiros históricos e culturais",
            "Estruturação dos serviços turísticos",
            "Planejamento de divulgação de fotografias e imagens aéreas com drones",
            "Proposta de site profissional para consulta e agendamento",
            "Desenvolvimento de materiais de apresentação institucional"
        ]
    },
    {
        id: "projeto-decores-loja-virtual",
        responsavel: "guilherme",
        colaboradores: ["lauriane"],
        nome: "DECORES — Loja Virtual de Decoração e Design de Interiores",
        categoria: "Desenvolvimento Web",
        descricao: "Desenvolvimento de uma plataforma digital para a DECORES, uma loja virtual especializada em móveis, objetos decorativos e soluções para ambientes. O projeto busca oferecer uma experiência de compra intuitiva, conectando produtos de qualidade à personalidade dos clientes, com foco em sofisticação, funcionalidade e sustentabilidade.",
        link: "https://canva.link/swq5xh4sy31tjwi",
        imagens: [
            "assets/images/decores site (1).png",
            "assets/images/decores site (2).png",
            "assets/images/decores site (3).png",
            "assets/images/decores site (4).png",
            "assets/images/decores site (5).png",
            "assets/images/decores site (6).png",
            "assets/images/decores site (7).png",
            "assets/images/decores site (8).png",
            "assets/images/decores site (9).png",
            "assets/images/decores site (10).png",
            "assets/images/decores site (11).png"
        ],
        videos: [],
        desafio: "Criar uma presença digital que apresentasse os produtos de decoração de maneira organizada e atrativa, facilitasse a experiência de compra e transmitisse os valores da marca, destacando a personalização dos ambientes e a conexão entre design, conforto e sustentabilidade.",
        solucao: "Desenvolvimento de um site com identidade visual própria, catálogo de produtos organizado por ambientes, apresentação de coleções e serviços complementares. A plataforma também contempla avaliações de clientes, área de apresentação institucional, formulário de acesso à conta e exposição das formas de pagamento disponíveis.",
        entregas: [
            "Desenvolvimento do site da DECORES",
            "Criação da interface da loja virtual",
            "Organização do catálogo por ambientes",
            "Exposição de produtos com imagens e preços",
            "Apresentação de coleções de decoração",
            "Seção de consultoria personalizada em decoração",
            "Apresentação de serviços de arquitetos e decoradores",
            "Divulgação de serviços de decoração de eventos",
            "Área de avaliações e depoimentos de clientes",
            "Página institucional com missão, visão e valores",
            "Formulário de acesso e identificação de clientes",
            "Apresentação das formas de pagamento: PIX, cartão e boleto",
            "Seção de contato e informações da empresa"
        ]
    },
    {
        id: "projeto-bastidores-confeitaria",
        responsavel: "guilherme",
        colaboradores: [],
        nome: "Bastidores da Confeitaria — Senac",
        categoria: "Social Media",
        descricao: "Produção audiovisual que apresenta os bastidores de atividades práticas de confeitaria realizadas no Senac. O vídeo destaca o processo de preparação de receitas, a produção de doces e a decoração de bolos, valorizando o aprendizado prático, a criatividade e as técnicas desenvolvidas no ambiente profissional.",
        link: "https://canva.link/7df78qq5iqz52od",
        imagens: [],
        videos: [
            "assets/videos/Bastidores da Confeitaria.mp4"
        ],
        desafio: "Registrar e apresentar de maneira atrativa as etapas de produção na confeitaria, valorizando o trabalho manual, as técnicas utilizadas e os resultados alcançados durante as atividades práticas.",
        solucao: "Produção de um vídeo com registros dos bastidores da cozinha, mostrando a preparação de ingredientes, o manuseio de massas, a modelagem de doces e a decoração de bolos. A sequência audiovisual permite acompanhar diferentes etapas do trabalho e conhecer um pouco da experiência prática no Senac.",
        entregas: [
            "Registro audiovisual das atividades de confeitaria",
            "Captação dos bastidores da cozinha profissional",
            "Registro da preparação e manipulação de massas",
            "Demonstração da modelagem e finalização de doces",
            "Apresentação de brigadeiros e outras produções",
            "Registro da decoração de bolos temáticos",
            "Organização de cenas para apresentação da experiência",
            "Conteúdo audiovisual relacionado à formação em confeitaria"
        ]
    },
    {
        id: "portfolio-colecao-fotografica-guilherme",
        responsavel: "guilherme",
        colaboradores: [],
        nome: "Coleção de Fotos Profissionais — Guilherme Pacote",
        categoria: "Social Media",
        descricao: "Portfólio fotográfico de Guilherme Pacote, reunindo registros realizados em diferentes contextos e ambientes. A coleção demonstra sua versatilidade na fotografia, explorando gastronomia, paisagens naturais, praias, turismo, eventos, esportes e experiências culturais, com atenção à composição, iluminação e captura de momentos.",
        link: "https://canva.link/1s2q73jk5ydx9qo",
        imagens: [
            "assets/images/colecaodefotos_pacote (1).png",
            "assets/images/colecaodefotos_pacote (2).png",
            "assets/images/colecaodefotos_pacote (3).png"
        ],
        videos: [],
        desafio: "Reunir e apresentar diferentes trabalhos fotográficos em uma composição visual organizada, demonstrando versatilidade, domínio de enquadramento e capacidade de registrar diferentes ambientes, pessoas e experiências.",
        solucao: "Organização de uma coleção fotográfica dividida em composições visuais que destacam diferentes áreas de atuação. O material reúne fotografias gastronômicas, registros de atividades profissionais, paisagens, ambientes turísticos, eventos, práticas esportivas e momentos culturais, valorizando a diversidade dos trabalhos realizados.",
        entregas: [
            "Produção de fotografias gastronômicas e culinárias",
            "Registros de preparações, doces e sobremesas",
            "Fotografias de atividades em ambientes profissionais",
            "Registros de praias e paisagens naturais",
            "Fotografia de ambientes turísticos e culturais",
            "Cobertura fotográfica de eventos",
            "Registros de atividades esportivas",
            "Fotografias de ambientes externos e paisagens rurais",
            "Exploração de diferentes enquadramentos e perspectivas",
            "Organização e composição visual do portfólio fotográfico"
        ]
    },

    /* --- PORTFÓLIO DE ARTHUR (Tecnologia Web & SEO Técnico) --- */
    {
        id: "portfolio-estudantil-arthur-guilherme",
        responsavel: "arthur",
        colaboradores: [],
        nome: "Portfólio Estudantil — Arthur Guilherme",
        categoria: "Identidade Visual",
        descricao: "Desenvolvimento de um portfólio estudantil para apresentar a trajetória acadêmica, as competências e os conhecimentos de Arthur Guilherme, estudante de Análise e Desenvolvimento de Sistemas no UNIPÊ — Centro Universitário de João Pessoa. O material destaca sua formação em Desenvolvimento Web e seus conhecimentos em HTML, CSS, Python, Git, GitHub, Banco de Dados e Excel.",
        link: "https://canva.link/r65rtfm6bsh1hzs",
        imagens: [
            "assets/images/portfolio-arthur (1).png",
            "assets/images/portfolio-arthur (2).png",
            "assets/images/portfolio-arthur (3).png",
            "assets/images/portfolio-arthur (4).png"
            
        ],
        videos: [],
        desafio: "Organizar e apresentar informações acadêmicas e profissionais de maneira clara e visualmente atrativa, destacando as competências desenvolvidas durante a formação e facilitando o contato com possíveis oportunidades acadêmicas e profissionais.",
        solucao: "Criação de um portfólio em formato A4, com identidade visual predominantemente azul e branca, elementos gráficos geométricos e ilustrações relacionadas à tecnologia. O documento foi dividido em seções de apresentação pessoal, competências e contatos, proporcionando uma leitura organizada e uma apresentação profissional.",
        entregas: [
            "Planejamento da estrutura do portfólio",
            "Desenvolvimento da identidade visual do documento",
            "Definição da paleta de cores e elementos gráficos",
            "Apresentação da trajetória acadêmica",
            "Organização das competências técnicas e profissionais",
            "Destaque para conhecimentos em HTML, CSS e Python",
            "Apresentação de conhecimentos em Git, GitHub e Banco de Dados",
            "Inclusão de habilidades de comunicação e trabalho em equipe",
            "Organização das informações de contato",
            "Diagramação e composição do documento em formato A4"
        ]
    },
    {
        id: "projeto-jampa-tour-portifolio",
        responsavel: "arthur",
        colaboradores: ["guilherme", "bruna"],
        nome: "Jampa Tour — Branding e Experiência Turística",
        categoria: "Branding",
        descricao: "Desenvolvimento do conceito e posicionamento da Jampa Tour, uma agência de turismo voltada à conexão de pessoas com as belezas naturais, a história e a cultura da Paraíba. O projeto apresenta uma marca acolhedora e contemporânea, que valoriza as experiências litorâneas, históricas e culturais do estado, além de propor uma presença digital profissional para divulgação e agendamento de passeios.",
        link: "https://canva.link/cxwgf1lsq947kzf",
        imagens: [
            "assets/images/Paraíba Tourism Portfolio (1).png",
            "assets/images/Paraíba Tourism Portfolio (2).png",
            "assets/images/Paraíba Tourism Portfolio (3).png",
            "assets/images/Paraíba Tourism Portfolio (4).png",
            "assets/images/Paraíba Tourism Portfolio (5).png",
            "assets/images/Paraíba Tourism Portfolio (6).png",
            "assets/images/Paraíba Tourism Portfolio (7).png",
            "assets/images/Paraíba Tourism Portfolio (8).png",
            "assets/images/Paraíba Tourism Portfolio (9).png"
        ],
        videos: [],
        desafio: "Construir uma marca capaz de representar a diversidade turística da Paraíba, transmitir confiança e acolhimento e destacar os diferenciais da agência em um mercado que exige comunicação atrativa e facilidade na contratação de experiências.",
        solucao: "Desenvolvimento de uma identidade visual inspirada nas paisagens e na cultura paraibana, utilizando azul oceano, verde tropical, amarelo dourado, areia e terracota. A proposta também contempla uma linguagem moderna e acolhedora, apresentação dos serviços turísticos, valorização dos guias, divulgação de experiências litorâneas e históricas e planejamento de uma plataforma digital para consulta e agendamento.",
        entregas: [
            "Desenvolvimento do conceito e posicionamento da marca",
            "Criação da identidade visual",
            "Definição da paleta de cores e tipografia",
            "Criação de elementos gráficos inspirados na Paraíba",
            "Definição do tom de voz e da comunicação da marca",
            "Planejamento de comunicação e presença digital",
            "Apresentação de experiências turísticas litorâneas",
            "Apresentação de roteiros históricos e culturais",
            "Estruturação dos serviços turísticos",
            "Planejamento de divulgação de fotografias e imagens aéreas com drones",
            "Proposta de site profissional para consulta e agendamento",
            "Desenvolvimento de materiais de apresentação institucional"
        ]
    },
    {
        id: "projeto-jampa-tour",
        responsavel: "arthur",
        colaboradores: ["guilherme", "bruna"],
        nome: "Jampa Tour — Identidade e Plataforma de Turismo",
        categoria: "Campanhas",
        descricao: "Projeto de desenvolvimento e posicionamento digital da Jampa Tour, uma agência de turismo voltada à valorização das belezas naturais, culturais e históricas da Paraíba. A proposta combina uma identidade visual tropical e acolhedora com uma plataforma profissional para divulgação e agendamento de experiências turísticas.",
        link: "https://canva.link/bmwd47guwppzrcs",
        imagens: [
            "assets/images/mapa_mental_jampa.png"
        ],
        videos: [],
        desafio: "Desenvolver uma marca e uma presença digital capazes de transmitir a diversidade turística da Paraíba, destacando suas praias, patrimônios históricos e experiências culturais, além de oferecer uma maneira prática de apresentar e agendar passeios.",
        solucao: "Criação de uma identidade visual inspirada nas cores tropicais, nas praias paraibanas e no patrimônio histórico. A comunicação utiliza linguagem moderna, casual e acolhedora, com uma voz de marca cativante e simbólica. A proposta inclui um site profissional com funcionalidades informativas e publicitárias, divulgação de passeios turísticos litorâneos e históricos e agendamento de experiências.",
        entregas: [
            "Desenvolvimento do conceito e posicionamento da marca",
            "Definição da identidade visual e paleta de cores tropicais",
            "Criação de elementos gráficos inspirados na cultura paraibana",
            "Definição do tom de voz e linguagem da marca",
            "Planejamento de site profissional para a agência",
            "Estruturação de funcionalidades informativas e publicitárias",
            "Apresentação de passeios turísticos litorâneos",
            "Apresentação de passeios turísticos históricos",
            "Planejamento de pacotes de fotografias e imagens aéreas com drones",
            "Proposta de guias turísticos com treinamento diferenciado",
            "Funcionalidade de agendamento de passeios turísticos"
        ]
    },
    {
        id: "campanha-imperium-motor",
        responsavel: "arthur",
        colaboradores: ["guilherme"],
        nome: "Imperium Motor — A Sensação do Luxo Antes da Partida",
        categoria: "Campanhas",
        descricao: "Desenvolvimento de uma peça publicitária para a Imperium Motor, marca voltada ao segmento automotivo de luxo. A comunicação destaca uma experiência automotiva 360°, valorizando o design, o acabamento e os detalhes dos veículos, com o objetivo de despertar o interesse de um público de alto poder aquisitivo.",
        link: "https://canva.link/e16k4b8e7jrr55h",
        imagens: [
            "assets/images/Instagram Post Marketing Social Media.png",
        ],
        videos: [],
        desafio: "Fortalecer o posicionamento da Imperium Motor no mercado automotivo de luxo, transmitindo exclusividade, sofisticação e uma experiência diferenciada para potenciais clientes.",
        solucao: "Criação de uma comunicação visual elegante e sofisticada, utilizando uma composição predominantemente escura, detalhes em dourado e a imagem de um veículo de luxo. A peça apresenta o conceito de experiência automotiva 360° e utiliza a chamada 'A sensação do luxo antes da partida' para despertar o interesse do público e incentivar o agendamento de uma experiência.",
        entregas: [
            "Criação de peça publicitária para redes sociais",
            "Desenvolvimento do conceito de comunicação da campanha",
            "Direção visual com estética premium",
            "Composição de elementos gráficos e fotografia automotiva",
            "Aplicação da identidade visual da Imperium Motor",
            "Desenvolvimento de chamada publicitária para conversão",
            "Planejamento de divulgação digital"
        ]
    },
    {
        id: "projeto-skate-um-estilo-de-vida",
        responsavel: "arthur",
        colaboradores: [],
        nome: "Skate — Um Estilo de Vida",
        categoria: "Social Media",
        descricao: "Desenvolvimento de conteúdo visual para redes sociais com o tema 'Skate — Um Estilo de Vida'. A publicação apresenta aspectos da cultura do skate, destacando a rotina de treinamento da atleta Rayssa Leal e referências importantes do esporte, como Letícia Bufoni, Tony Hawk, Felipe Gustavo e Ivan Monteiro.",
        link: "https://canva.link/odfzmnv98agjc1t",
        imagens: [
            "assets/images/post_skate_estilo_de_vida (1).png",
            "assets/images/post_skate_estilo_de_vida (2).png",
            "assets/images/post_skate_estilo_de_vida (3).png"
        ],
        videos: [],
        desafio: "Apresentar o skate como mais do que uma modalidade esportiva, destacando sua cultura, dedicação, preparação e referências, por meio de uma comunicação visual atrativa e alinhada à identidade urbana do esporte.",
        solucao: "Criação de uma publicação com identidade visual inspirada na cultura urbana do skate, utilizando cores vibrantes, elementos gráficos de grafite, tipografia expressiva e fotografias de atletas. O conteúdo foi organizado em seções que apresentam a rotina de treinamento de Rayssa Leal, incluindo preparação física, prática na pista, cuidado emocional e inspirações no esporte.",
        entregas: [
            "Criação de conteúdo visual para Instagram",
            "Desenvolvimento do conceito 'Skate — Um Estilo de Vida'",
            "Criação de identidade visual com referências à cultura urbana",
            "Definição de paleta de cores vibrantes e contrastantes",
            "Seleção e composição de fotografias de skate",
            "Apresentação da rotina de treinamento de Rayssa Leal",
            "Abordagem sobre preparação física e cuidado emocional",
            "Apresentação de referências do skate mundial",
            "Composição gráfica com elementos de grafite e tipografia urbana",
            "Organização das informações em páginas de conteúdo"
        ]
    },
    {
        id: "projeto-dulcor-e-afeto",
        responsavel: "arthur",
        colaboradores: ["bruna"],
        nome: "Dulçor e Afeto — Cafeteria e Adoção Responsável",
        categoria: "Desenvolvimento Web",
        descricao: "Desenvolvimento de um site para a Dulçor e Afeto, uma cafeteria temática que combina gastronomia, convivência entre pessoas e animais de estimação e incentivo à adoção responsável de cães e gatos. A plataforma apresenta a identidade do estabelecimento, seu cardápio diversificado, orientações para visitantes e informações sobre o processo de adoção.",
        link: "https://canva.link/0c3u2prkxx9glvd",
        imagens: [
            "assets/images/dulcoreafeto_site (1).png",
            "assets/images/dulcoreafeto_site (2).png",
            "assets/images/dulcoreafeto_site (3).png",
            "assets/images/dulcoreafeto_site (4).png",
            "assets/images/dulcoreafeto_site (5).png",
            "assets/images/dulcoreafeto_site (6).png",
            "assets/images/dulcoreafeto_site (7).png",
            "assets/images/dulcoreafeto_site (8).png",
            "assets/images/dulcoreafeto_site (9).png",
            "assets/images/dulcoreafeto_site (10).png",
            "assets/images/dulcoreafeto_site (11).png"
            
        ],
        videos: [],
        desafio: "Criar uma presença digital capaz de transmitir a proposta acolhedora da cafeteria, apresentar seus produtos e serviços e comunicar de maneira clara as orientações para convivência com animais e as etapas do processo de adoção responsável.",
        solucao: "Desenvolvimento de um site com identidade temática e navegação organizada em seções de apresentação, cardápio, adoção e agendamento. A plataforma apresenta opções gastronômicas para humanos e pets, orientações para uma visita segura, informações sobre os animais disponíveis para adoção e um formulário para agendamento de visitas.",
        entregas: [
            "Desenvolvimento do site institucional da cafeteria",
            "Criação da apresentação visual da marca",
            "Seção institucional sobre a Dulçor e Afeto",
            "Cardápio de alimentos e bebidas para humanos",
            "Cardápio de produtos específicos para pets",
            "Apresentação de combos e opções gastronômicas",
            "Seção com orientações para visitas seguras",
            "Apresentação da política de adoção responsável",
            "Divulgação dos animais disponíveis para adoção",
            "Explicação das etapas do processo de adoção",
            "Formulário para agendamento de visitas",
            "Apresentação dos horários de funcionamento",
            "Seção de contato e localização do estabelecimento"
        ]
    },
    {
        id: "projeto-um-dia-laboratorio-confeitaria",
        responsavel: "arthur",
        colaboradores: [],
        nome: "Um Dia no Laboratório de Confeitaria — Senac",
        categoria: "Social Media",
        descricao: "Produção audiovisual que registra uma experiência prática no laboratório de confeitaria do Senac Zona Sul. O vídeo apresenta a rotina dos participantes durante as atividades, destacando a preparação de ingredientes, o desenvolvimento de massas, a utilização de equipamentos profissionais e o aprendizado em um ambiente de formação gastronômica.",
        link: "https://canva.link/bub2i5kav7b156v",
        imagens: [],
        videos: [
            "assets/videos/um_dia_no_laboratorio_de_confeitaria.mp4"
        ],
        desafio: "Registrar e apresentar de maneira atrativa a experiência prática no laboratório de confeitaria, valorizando o processo de aprendizagem, as técnicas utilizadas e a participação dos alunos nas atividades.",
        solucao: "Produção de um vídeo com registros dos bastidores da aula, incluindo a apresentação do laboratório, a organização dos ingredientes, o preparo e a mistura de massas, a utilização de batedeira profissional e a orientação durante as atividades práticas. A edição reúne diferentes momentos da experiência para transmitir a dinâmica do aprendizado em confeitaria.",
        entregas: [
            "Produção de vídeo sobre a experiência no laboratório de confeitaria",
            "Registro audiovisual do ambiente do Senac Zona Sul",
            "Captação dos bastidores da aula prática",
            "Registro da organização e preparação dos ingredientes",
            "Demonstração do preparo e mistura de massas",
            "Registro da utilização de equipamentos de confeitaria",
            "Captação da orientação e acompanhamento das atividades",
            "Edição e organização das cenas em sequência audiovisual"
        ]
    },
    {
        id: "campanha-opusmultipla",
        responsavel: "arthur",
        colaboradores: ["beatriz"],
        nome: "OpusMúltipla — Campanhas Institucionais e Branding",
        categoria: "Campanhas",
        descricao: "Planejamento estratégico de campanhas de mídia digital para fortalecer o reconhecimento e a presença de marca da OpusMúltipla, utilizando plataformas digitais para ampliar sua visibilidade e consolidar sua imagem institucional.",
        link: "https://canva.link/07g04beafnxgdca",
        imagens: [
            "assets/images/Modelo de Proposta Comercial 01.png",
            "assets/images/Modelo de Proposta Comercial 02.png",
            "assets/images/Modelo de Proposta Comercial 03.png",
            "assets/images/Modelo de Proposta Comercial 04.png"
        ],
        videos: [],
        desafio: "Melhorar o desempenho das campanhas digitais, garantindo planejamento eficiente, controle dos investimentos, cumprimento de prazos e acompanhamento dos resultados, alinhando as estratégias aos objetivos da marca.",
        solucao: "Desenvolvimento de uma estratégia de campanhas institucionais e de Branding, utilizando Instagram, TikTok Ads e Meta Ads para fortalecer o reconhecimento, a imagem e a reputação da marca, priorizando o posicionamento institucional em vez da venda direta de produtos.",
        entregas: [
            "Planejamento Estratégico de Campanhas",
            "Campanhas Institucionais e de Branding",
            "Estratégia de Mídia Digital",
            "Monitoramento e Análise de Resultados"
        ]
    },

    
    /* --- PORTFÓLIO DE BEATRIZ (Direção de Estratégia, Branding & Social Media) --- */
    {
        id: "portfolio-studio-beatriz",
        responsavel: "beatriz",
        colaboradores: [],
        nome: "Portfólio Profissional — Studio Beatriz",
        categoria: "Social Media",
        descricao: "Apresentação profissional de serviços de maquiagem, com identidade visual feminina, portfólio de produções e canais de contato para divulgação e agendamento.",
        link: "https://canva.link/6y9lnni1m4w3rxd",
        imagens: [
            "assets/images/Portifolio Beatriz 01.png",
            "assets/images/Portifolio Beatriz 02.png",
            "assets/images/Portifolio Beatriz 03.png",
            "assets/images/Portifolio Beatriz 04.png",
            "assets/images/Portifolio Beatriz 05.png"
        ],
        videos: [],
        desafio: "Apresentar os serviços de maquiagem de forma profissional e atrativa, fortalecendo a identidade da maquiadora, divulgando suas especialidades e facilitando o contato com potenciais clientes.",
        solucao: "Desenvolvimento de um portfólio visual com identidade própria, apresentação profissional, categorias de atuação, demonstração de trabalhos realizados e canais de comunicação para agendamentos.",
        entregas: [
            "Identidade Visual e Apresentação Profissional",
            "Portfólio de Maquiagens",
            "Divulgação de Serviços e Especialidades",
            "Estruturação de Contato e Agendamentos"
        ]
    },
    {
        id: "campanha-boca-rosa",
        responsavel: "beatriz",
        colaboradores: [],
        nome: "Boca Rosa — Sua Pele, Seu Tom, Sua Escolha",
        categoria: "Campanhas",
        descricao: "Desenvolvimento de uma campanha publicitária para divulgação da linha de produtos Boca Rosa, destacando a diversidade de tons de pele, a variedade de tonalidades da base e a valorização da beleza individual.",
        link: "https://canva.link/oj1qasg7x7199nt",
        imagens: [
            "assets/images/post_beatriz_01.png",
            "assets/images/post_beatriz_02.png",
            "assets/images/post_beatriz_03.png",
            "assets/images/post_beatriz_04.png",
            "assets/images/post_beatriz_05.png",
            "assets/images/post_beatriz_06.png",
            "assets/images/post_beatriz_07.png"
        ],
        videos: [],
        desafio: "Apresentar os produtos de maquiagem de maneira atrativa e inclusiva, demonstrando a variedade de tonalidades disponíveis e alcançando diferentes públicos por meio de uma comunicação visual representativa.",
        solucao: "Criação de uma campanha visual com identidade estética sofisticada, apresentação dos produtos, demonstração de diferentes tons de base em modelos e conteúdos informativos sobre acabamento, cobertura e características do produto.",
        entregas: [
            "Conceito Criativo e Slogan da Campanha",
            "Direção de Arte Publicitária",
            "Conteúdo Visual para Divulgação",
            "Apresentação de Produtos e Tons de Pele"
        ]
    },
    {
        id: "campanha-opusmultipla",
        responsavel: "beatriz",
        colaboradores: ["arthur"],
        nome: "OpusMúltipla — Campanhas Institucionais e Branding",
        categoria: "Campanhas",
        descricao: "Planejamento estratégico de campanhas de mídia digital para fortalecer o reconhecimento e a presença de marca da OpusMúltipla, utilizando plataformas digitais para ampliar sua visibilidade e consolidar sua imagem institucional.",
        link: "https://canva.link/07g04beafnxgdca",
        imagens: [
            "assets/images/Modelo de Proposta Comercial 01.png",
            "assets/images/Modelo de Proposta Comercial 02.png",
            "assets/images/Modelo de Proposta Comercial 03.png",
            "assets/images/Modelo de Proposta Comercial 04.png"
        ],
        videos: [],
        desafio: "Melhorar o desempenho das campanhas digitais, garantindo planejamento eficiente, controle dos investimentos, cumprimento de prazos e acompanhamento dos resultados, alinhando as estratégias aos objetivos da marca.",
        solucao: "Desenvolvimento de uma estratégia de campanhas institucionais e de Branding, utilizando Instagram, TikTok Ads e Meta Ads para fortalecer o reconhecimento, a imagem e a reputação da marca, priorizando o posicionamento institucional em vez da venda direta de produtos.",
        entregas: [
            "Planejamento Estratégico de Campanhas",
            "Campanhas Institucionais e de Branding",
            "Estratégia de Mídia Digital",
            "Monitoramento e Análise de Resultados"
        ]
    },
    {
        id: "projeto-black-school",
        responsavel: "beatriz",
        colaboradores: ["leticia", "manoel"],
        nome: "Black School — Identidade e Posicionamento de Marca",
        categoria: "Branding",
        descricao: "Desenvolvimento conceitual de uma marca para uma escola de inglês voltada ao público afro-americano, valorizando a representatividade, a cultura e uma proposta de ensino moderna e acolhedora.",
        link: "https://canva.link/9pod4w9afbzt771",
        imagens: [
            "assets/images/Blue and White Simple Mind Map Brainstorm.png"
        ],
        videos: [],
        desafio: "Construir uma identidade que represente o público negro, valorize a cultura afro-americana e apresente uma escola de inglês com personalidade jovem, moderna e culturalmente conectada.",
        solucao: "Definição de um conceito de marca baseado em representatividade e inclusão, com identidade visual em tons de azul, cinza e preto, tipografia jovem e referências culturais. A proposta também contempla uma comunicação dinâmica e uma experiência de ensino individualizada.",
        entregas: [
            "Conceito e Posicionamento de Marca",
            "Direção de Identidade Visual",
            "Definição de Linguagem e Tom de Comunicação",
            "Estratégia de Diferenciação e Representatividade"
        ]
    },
    {
        id: "projeto-senac-sabores-da-bahia",
        responsavel: "beatriz",
        colaboradores: [],
        nome: "Senac — Bahia: Sabores que Encantam",
        categoria: "Social Media",
        descricao: "Registro audiovisual de uma experiência prática de gastronomia no Senac, destacando atividades realizadas em uma cozinha profissional e o preparo de diferentes alimentos, com foco na valorização da culinária e dos sabores da Bahia.",
        link: "https://canva.link/qe30oj8oldantgo",
        imagens: [],
        videos: [
            "assets/videos/Senac — Bahia Sabores que Encantam.mp4"
        ],
        desafio: "Apresentar visualmente a experiência gastronômica, destacando o ambiente profissional, o preparo dos alimentos e a participação dos alunos.",
        solucao: "Produção de um vídeo com cenas da atividade prática, mostrando etapas do preparo dos alimentos e momentos dos participantes durante a experiência. A edição utiliza a identificação do Senac e a mensagem 'Bahia, sabores que encantam!' para reforçar a temática gastronômica.",
        entregas: [
            "Conteúdo audiovisual sobre experiência gastronômica",
            "Registro das atividades práticas na cozinha",
            "Apresentação do preparo dos alimentos",
            "Edição e organização das cenas",
            "Comunicação visual com temática da culinária baiana"
        ]
    },
    {
        id: "projeto-pretty-girls",
        responsavel: "beatriz",
        colaboradores: ["leticia"],
        nome: "Pretty Girls — Loja Virtual de Moda Feminina",
        categoria: "Desenvolvimento Web",
        descricao: "Desenvolvimento de um site para a Pretty Girls, uma loja virtual de moda feminina criada por Letícia e Beatriz. A plataforma apresenta a identidade da marca, suas coleções e produtos, proporcionando aos clientes uma experiência de navegação e compra intuitiva.",
        link: "https://canva.link/hdgm7b8mm7kn1bx",
        imagens: [
            "assets/images/pretty girls 01.png",
            "assets/images/pretty girls 02.png",
            "assets/images/pretty girls 03.png",
            "assets/images/pretty girls 04.png",
            "assets/images/pretty girls 05.png",
            "assets/images/pretty girls 06.png",
            "assets/images/pretty girls 07.png",
            "assets/images/pretty girls 08.png",
            "assets/images/pretty girls 09.png"
        ],
        videos: [],
        desafio: "Criar uma presença digital para a loja que apresentasse seus produtos de maneira organizada, transmitisse a personalidade da marca e facilitasse o contato com as clientes e a realização de pedidos.",
        solucao: "Desenvolvimento de uma página com apresentação da marca, seção sobre as proprietárias, exposição de coleções, catálogo de produtos com valores, formulário para solicitação de pedidos e integração do atendimento pelo WhatsApp. Também foi incluída uma área para avaliações e opiniões das clientes.",
        entregas: [
             "Desenvolvimento do site institucional e comercial",
             "Apresentação da identidade visual da Pretty Girls",
             "Catálogo de produtos com imagens e preços",
             "Formulário para realização de pedidos",
             "Integração do contato pelo WhatsApp",
             "Seção de avaliações e feedback dos clientes"
        ]
    }
];

/**
 * Indicadores numéricos demonstrativos da seção Resultados.
 * IMPORTANTE: São valores demonstrativos de exemplo, editáveis aqui.
 */
const INDICADORES_RESULTADOS = [
    {
        valor: 140,
        sufixo: "+",
        titulo: "Projetos desenvolvidos",
    },
    {
        valor: 65,
        sufixo: "+",
        titulo: "Marcas atendidas",
    },
    {
        valor: 320,
        sufixo: "+",
        titulo: "Campanhas realizadas",
    },
    {
        valor: 8,
        sufixo: " anos",
        titulo: "Experiência de mercado",
    }
];

/**
 * Depoimentos demonstrativos exibidos no carrossel.
 * Substitua pelos relatos reais dos clientes da sua agência quando disponíveis.
 */
const DEPOIMENTOS_CLIENTES = [
    {
        nome: "Camila Ferreira",
        empresa: "Diretora Comercial — Clínica Vida Plena (Exemplo)",
        texto: "A clareza do diagnóstico inicial fez toda a diferença. Pela primeira vez tivemos identidade visual, site e campanhas conversando com o mesmo objetivo comercial.",
        avatar: "assets/images/avatar-01.svg"
    },
    {
        nome: "Rafael Monteiro",
        empresa: "Fundador — Monteiro Engenharia (Exemplo)",
        texto: "O novo posicionamento e a página institucional elevaram a percepção da nossa marca em reuniões B2B. O atendimento próximo e transparente trouxe muita segurança.",
        avatar: "assets/images/avatar-01.svg"
    },
    {
        nome: "Juliana Azevedo (Exemplo Demonstrativo)",
        empresa: "Gerente de Marketing — Rede Sabor & Origem (Exemplo)",
        texto: "Sair de postagens aleatórias para um calendário editorial estruturado transformou nosso relacionamento com o público e deu consistência à nossa comunicação.",
        avatar: "assets/images/avatar-01.svg"
    },
    {
        nome: "Henrique Duarte (Exemplo Demonstrativo)",
        empresa: "Sócio — Duarte Consultoria Empresarial (Exemplo)",
        texto: "A integração entre tráfego pago, conteúdo educativo e orientação ao nosso time comercial organizou todo o funil de aquisição da empresa.",
        avatar: "assets/images/avatar-01.svg"
    }
];

/**
 * Texto exibido no modal de Política de Privacidade no rodapé.
 */
const POLITICA_PRIVACIDADE = {
    etiqueta: "Transparência e LGPD",
    titulo: "Política de Privacidade (Modelo Institucional)",
    paragrafos: [
        "A Frames Social Mídias valoriza a privacidade e a segurança das informações compartilhadas pelos visitantes deste website.",
        "Os dados eventualmente informados no formulário de contato (nome, e-mail corporativo, empresa, serviço de interesse e mensagem) têm como única finalidade possibilitar o retorno comercial solicitado pelo usuário.",
        "Este projeto-modelo não realiza coleta automática em servidores externos nem compartilha dados com terceiros sem integração configurada explicitamente pelo responsável pelo site.",
        "Para solicitações relacionadas a dados pessoais ou dúvidas sobre esta política demonstrativa, entre em contato pelo e-mail institucional informado na página de Contato."
    ]
};
