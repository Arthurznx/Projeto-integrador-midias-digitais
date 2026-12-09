# Website Institucional — Frames Social Mídias

## 1. Apresentação e Objetivo do Projeto

Este projeto consiste em um **website institucional completo, responsivo e editável** desenvolvido para a agência **Frames Social Mídias**.

O objetivo é oferecer uma experiência digital moderna, editorial e funcional com navegação por subpáginas independentes e acesso direto ao atendimento pelo WhatsApp, transmitindo profissionalismo, criatividade, inovação e autoridade no mercado.

---

## 2. Descrição Geral do Website

O site utiliza arquitetura multi-página com cabeçalho fixo, identidade visual consistente (paleta exclusiva `#871abb`, `#000000`, `#fff9f1`, `#ffcf0e`, `#ffffff`), rodapé padronizado e botão flutuante do WhatsApp em todas as páginas:

- **`index.html` (Início):** apresentação geral da agência (Hero, resumo institucional, diferenciais, seção **Nossas Especialidades** em fundo branco `#ffffff`, destaques do portfólio, resultados, depoimentos e chamada para contato).
- **`paginas/sobre.html` (Sobre nós):** história da agência, quem somos, missão, visão e valores, posicionamento, diferenciais competitivos, metodologia em 5 etapas e equipe multidisciplinar.
- **`paginas/servicos.html` (Serviços):** catálogo detalhado com os 10 serviços, descrição, benefícios, objetivo estratégico, modal de entregáveis e botão direto para solicitar informações pelo WhatsApp.
- **`paginas/projetos.html` (Projetos):** quatro portfólios independentes (**Empresa**, **Guilherme**, **Arthur** e **Beatriz**), filtros isolados por categoria, carrossel de imagens nos cards e visualização detalhada em modal.
- **`paginas/contato.html` (Contato):** formulário com validação real em JavaScript, canais de atendimento, redes sociais e botão direto para WhatsApp.

---

## 3. Tecnologias Utilizadas

- **HTML5:** marcação semântica (`header`, `nav`, `main`, `section`, `article`, `footer`) e atributos de acessibilidade (`aria-label`, `aria-current`, `aria-expanded`, `aria-invalid`, `role="dialog"`).
- **CSS3:** variáveis CSS em `:root`, Flexbox, CSS Grid, media queries responsivas e animações suaves respeitando `prefers-reduced-motion`.
- **JavaScript Puro (Vanilla JS):** modularização sem frameworks externos, manipulação de DOM, `IntersectionObserver` e `fetch` preparado para integração de formulário.
- **Logotipo oficial:** `assets/logo/Logo.png` (também utilizado como favicon).
- **SVG Vetorial:** ícones e ilustrações construídos exclusivamente com a paleta oficial.

---

## 4. Estrutura de Pastas e Arquivos

```text
/
├── index.html                  # Página inicial (visão executiva e prévias)
├── README.md                   # Documentação completa do projeto
│
├── paginas/
│   ├── sobre.html              # Página institucional completa e equipe
│   ├── servicos.html           # Catálogo detalhado de serviços
│   ├── projetos.html           # Quatro portfólios independentes com filtros e carrosséis
│   └── contato.html            # Formulário comercial e canais diretos
│
├── CSS/
│   ├── reset.css               # Normalização de estilos padrão dos navegadores
│   ├── style.css               # Variáveis da paleta, tipografia e layout das seções
│   ├── components.css          # Botões, cards, especialidades, filtros, carrosséis, modal e WhatsApp
│   └── responsive.css          # Adaptação de layout para notebooks, tablets e smartphones
│
├── JS/
│   ├── data.js                 # Central de dados (menu de 5 páginas, agência, equipe, serviços, projetos)
│   ├── navigation.js           # Navegação global entre subpáginas, caminhos relativos e menu mobile
│   ├── whatsapp.js             # Configuração do telefone, mensagem padrão e botão flutuante
│   ├── portfolio.js            # Portfólios por responsável, filtros independentes e carrossel nos cards
│   ├── testimonials.js         # Carrossel responsivo de depoimentos
│   ├── animations.js           # Animações de entrada e contadores numéricos
│   ├── form.js                 # Validação de campos e estrutura de envio real do formulário
│   └── main.js                 # Inicialização geral, serviços, equipe, resultados, rodapé e modal
│
└── assets/
    ├── icons/                  # Ícones vetoriais auxiliares em SVG
    ├── images/                 # Ilustrações do hero, seção sobre, projetos e fotografias da equipe
    └── logo/                   # Logotipo oficial da agência (Logo.png)
```

---

## 5. Funcionalidades Disponíveis

- Cabeçalho sticky padronizado com identificação automática da página atual (`aria-current="page"` e `.navegacao__link--ativo`).
- Menu mobile responsivo com fechamento por tecla `Esc`, clique em link e redimensionamento de tela.
- Resolução automática de caminhos relativos (`resolverCaminho()`) entre a raiz e a subpasta `paginas/`.
- Botão flutuante circular do WhatsApp em todas as páginas (`JS/whatsapp.js`), abrindo em nova aba com mensagem automática codificada por `encodeURIComponent`.
- Modal detalhado para **Serviços**, **Projetos** e **Política de Privacidade**.
- Filtros independentes no **Portfólio** por área (**Empresa**, **Guilherme**, **Arthur**, **Beatriz**) e carrossel por card.
- Contadores numéricos animados ao entrar na tela e carrossel responsivo de **Depoimentos**.
- Validação em tempo real e no envio do **Formulário de Contato**, pronto para endpoint externo ou fallback `mailto:`.

---

## 6. Explicação de Cada Arquivo JavaScript

- **`JS/data.js`**: centraliza `MENU_NAVEGACAO` (5 páginas principais), `AGENCIA_CONFIG`, `EQUIPE_AGENCIA`, `SERVICOS_AGENCIA`, `PROJETOS_PORTFOLIO`, `INDICADORES_RESULTADOS`, `DEPOIMENTOS_CLIENTES` e `POLITICA_PRIVACIDADE`.
- **`JS/navigation.js`**: implementa `obterPrefixoRaiz()`, `resolverCaminho()` e `inicializarNavegacao()`, sincronizando o menu global de 5 itens a partir de `MENU_NAVEGACAO`, controlando o menu mobile e destacando a página ativa.
- **`JS/whatsapp.js`**: centraliza o objeto `configuracoes` (`whatsapp` e `mensagemPadrao`), implementa `gerarLinkWhatsApp()` e `inicializarWhatsApp()` para gerar links `https://wa.me/...` e injetar o botão flutuante em todas as páginas.
- **`JS/portfolio.js`**: implementa `inicializarPortfolio(aoAbrirProjeto)` para renderizar destaques na Home ou os quatro portfólios independentes com filtros isolados e carrosséis em `paginas/projetos.html`.
- **`JS/testimonials.js`**: implementa `inicializarDepoimentos()`, controlando slides visíveis (2 no desktop / 1 no mobile), setas, paginação, teclado e gestos de toque.
- **`JS/animations.js`**: implementa `observarElementosRevelacao()`, `animarContador()` e `inicializarContadores()`.
- **`JS/form.js`**: implementa `inicializarFormulario()` e `selecionarServicoNoFormulario()`, com suporte a pré-seleção via `?servico=...` na URL e envio configurável via `CONFIG_FORMULARIO.endpoint`.
- **`JS/main.js`**: orquestra a página atual no evento `DOMContentLoaded`, renderiza rodapé/contatos globais, serviços (prévia na Home ou completo em `servicos.html`), equipe, resultados e modal global (`abrirModal` / `fecharModal`).

---

## 7. Explicação dos Arquivos CSS

- **`CSS/reset.css`**: remove margens padrão, padroniza `box-sizing: border-box` e mídias responsivas.
- **`CSS/style.css`**: concentra a paleta de cores em `:root`, tipografia, layout das seções, cabeçalho interno `.cabecalho-pagina`, grade `.equipe__grid` e chamadas para subpáginas `.secao__acao-rodape`.
- **`CSS/components.css`**: define botões, cards (incluindo `.card-servico--detalhado` e `.card-equipe`), filtros, carrossel, formulário, modal, animações `.revelar` e o botão `.whatsapp-flutuante`.
- **`CSS/responsive.css`**: adapta o layout nos breakpoints `1120px`, `960px` e `680px`, incluindo o tamanho e posição do botão do WhatsApp em telas menores.

---

## 8. Como Executar o Projeto Localmente

### Opção 1 — Abrindo direto no navegador
Abra o arquivo `index.html` com um duplo clique e navegue normalmente pelas subpáginas em `paginas/`.

### Opção 2 — Servidor local via VS Code (Live Server)
Abra a pasta do projeto no VS Code, clique com o botão direito em `index.html` e selecione **"Open with Live Server"**.

### Opção 3 — Servidor local via Python
```bash
python -m http.server 8080
```
Depois acesse `http://localhost:8080` no navegador.

---

## 9. Como Modificar as Cores e a Logo

- **Cores:** edite as variáveis em `:root` no início de `CSS/style.css`:
```css
:root {
    --cor-roxo: #871abb;
    --cor-preto: #000000;
    --cor-bege: #fff9f1;
    --cor-amarelo: #ffcf0e;
    --cor-branco: #ffffff;
}
```
- **Logo:** o logotipo oficial é `assets/logo/Logo.png`. Os caminhos padrão ficam em `AGENCIA_CONFIG` dentro de `JS/data.js`.

---

## 10. Como Funciona e Como Configurar o Botão Flutuante do WhatsApp

O botão é criado automaticamente por `JS/whatsapp.js` em todas as páginas (`index.html` e `paginas/*.html`).

- **Alterar número de telefone e mensagem padrão (`JS/whatsapp.js`):**
```js
const configuracoes = {
    whatsapp: "5511999999999", // DDI + DDD + número, apenas dígitos
    mensagemPadrao:
        "Olá! Conheci a agência pelo site e gostaria de saber mais sobre os serviços oferecidos."
};
```
- **Alterar posição e tamanho do botão (`CSS/components.css` e `CSS/responsive.css`):**
Edite a classe `.whatsapp-flutuante` em `CSS/components.css` (propriedades `right`, `bottom`, `width`, `height`) e o ajuste mobile em `CSS/responsive.css` (`@media (max-width: 680px)`).

---

## 11. Como Modificar Menu, Cabeçalho, Rodapé e Adicionar Novas Subpáginas

- **Menu e links globais:** edite `MENU_NAVEGACAO` em `JS/data.js`. O arquivo `JS/navigation.js` atualiza automaticamente os links do cabeçalho e `JS/main.js` atualiza o rodapé em todas as páginas.
- **Adicionar uma nova subpágina:**
  1. Crie o arquivo dentro de `paginas/` (ex: `paginas/cases.html`), copiando a estrutura de `<header>`, `<footer id="rodape">`, `<div id="modal-global">` e os `<script src="../JS/...">` de uma subpágina existente.
  2. Defina no `<body>` os atributos `data-pagina="cases"` e `data-base=".."`.
  3. Inclua `{ id: "cases", rotulo: "Cases", caminho: "paginas/cases.html" }` em `MENU_NAVEGACAO` (`JS/data.js`).

---

## 12. Como Editar Textos, Equipe, Serviços, Projetos e Depoimentos

- **Nome, descrição institucional, contato e redes sociais:** `AGENCIA_CONFIG` em `JS/data.js`.
- **Integrantes da equipe (`paginas/sobre.html` e `paginas/projetos.html`):** array `EQUIPE_AGENCIA` em `JS/data.js` (detalhado na seção 13 abaixo).
- **Serviços (resumo, benefícios, objetivo estratégico e entregáveis):** array `SERVICOS_AGENCIA` em `JS/data.js`.
- **Projetos do portfólio (`paginas/projetos.html`):** array `PROJETOS_PORTFOLIO` em `JS/data.js` (detalhado na seção 14 abaixo).
- **Indicadores numéricos:** array `INDICADORES_RESULTADOS` em `JS/data.js`.
- **Depoimentos:** array `DEPOIMENTOS_CLIENTES` em `JS/data.js`.
- **Endpoint do formulário:** `CONFIG_FORMULARIO.endpoint` em `JS/form.js`.
- **Textos institucionais das páginas:** blocos HTML comentados com `<!-- INÍCIO: ... -->` em `index.html` e `paginas/*.html`.

### Identidade Visual da Seção "Nossas Especialidades" (`index.html`)

Na página inicial, a seção `#nossas-especialidades` utiliza exclusivamente a classe `.servicos--especialidades-home`, que aplica o fundo branco puro (`#ffffff`, também refletido em `--cor-bege-especialidades` em `CSS/style.css`), cards com borda sutil e destaque roxo inferior, números em preto/amarelo e ícones destacados em roxo (`CSS/components.css`, seção **8**, e ajuste responsivo em `CSS/responsive.css`). Essa estilização é isolada da página `paginas/servicos.html`.

---

## 13. Como Gerenciar a Seção "Nossa Equipe" (`paginas/sobre.html`)

- **Onde adicionar ou alterar integrantes e dados profissionais:** edite o array `EQUIPE_AGENCIA` em `JS/data.js`:
```js
{
    nome: "Nome do participante",
    cargo: "Cargo na empresa",
    descricao: "Breve apresentação profissional.",
    imagem: "assets/images/equipe/participante.jpg", // ou "" para exibir o espaço reservado
    linkedin: "https://linkedin.com/in/perfil",
    instagram: "https://instagram.com/perfil"
}
```
- **Onde inserir as fotografias e formato recomendado:** salve os arquivos em `assets/images/` ou `assets/images/equipe/`. Recomenda-se utilizar formato **`.jpg`** ou **`.webp`**, com proporção **quadrada (`1:1`)** ou **retrato (`4:5`)** e resolução mínima sugerida de `600x600px`. A área de imagem aplica `object-fit: cover` para evitar distorções; se `imagem` ficar vazio (`""`), o card exibe automaticamente um espaço reservado elegante com as iniciais do integrante.
- **Como modificar o layout e a centralização dos cards:**
  - Centralização e espaçamento do conjunto: `.equipe__grid` em `CSS/style.css` (`display: flex; flex-wrap: wrap; justify-content: center;`).
  - Largura, proporção da foto (`aspect-ratio: 1 / 1`), espaço reservado e redes sociais do card: classes `.card-equipe*` em `CSS/components.css`.
  - Ajustes em tablets e smartphones: media queries em `CSS/responsive.css`.

---

## 14. Como Funciona a Página de Projetos Dividida por Responsáveis (`paginas/projetos.html`)

A página `paginas/projetos.html` exibe quatro áreas independentes na seguinte ordem: **Empresa**, **Guilherme**, **Arthur** e **Beatriz**.

- **Filtros independentes, carrosséis e detalhes (`JS/portfolio.js` e `JS/main.js`):** cada seção possui seu próprio grupo `[data-filtros-responsavel]`, filtrando exclusivamente os projetos daquela área sem afetar as demais. Nos cards, cada projeto tem seu carrossel próprio; ao clicar em **"Ver detalhes"**, `abrirDetalhesProjeto()` exibe um carrossel completo exclusivo das imagens daquele projeto (setas, pontos indicadores, contador `1 / N`, teclado e toque) e o botão **"Acessar projeto"** quando `link` estiver preenchido. Quando uma grade exibe 1 ou 2 projetos, as classes `.portfolio__grid--um` e `.portfolio__grid--dois` (`CSS/style.css`) centralizam automaticamente os cards.
- **Integração automática das fotografias entre Sobre e Projetos:** as áreas de Guilherme, Arthur e Beatriz buscam automaticamente o nome, cargo e caminho da fotografia no array `EQUIPE_AGENCIA` (`JS/data.js`) por meio do campo `id` (`"guilherme"`, `"arthur"`, `"beatriz"`). Ao atualizar `imagem` em `EQUIPE_AGENCIA`, a foto é atualizada simultaneamente em `paginas/sobre.html` e `paginas/projetos.html`.

---

## Como adicionar novos projetos ao portfólio

Este manual descreve exatamente onde e como cadastrar novos projetos para que eles apareçam automaticamente nos cards, nos filtros por categoria e na janela **"Ver detalhes"** em `paginas/projetos.html` (e nos destaques da `index.html`, quando aplicável).

### 1. Localização dos dados

- **Arquivo responsável:** `JS/data.js`
- **Array onde os projetos ficam cadastrados:** `PROJETOS_PORTFOLIO` (declarado como `const PROJETOS_PORTFOLIO = [ ... ];`)
- **Onde inserir um novo projeto:** adicione um novo bloco `{ ... }` dentro dos colchetes `[ ... ]` do array `PROJETOS_PORTFOLIO`, separando cada objeto do anterior com vírgula (`,`). Para facilitar a organização, insira abaixo do comentário correspondente ao portfólio desejado (`PORTFÓLIO DA EMPRESA`, `PORTFÓLIO DE GUILHERME`, `PORTFÓLIO DE ARTHUR` ou `PORTFÓLIO DE BEATRIZ`).
- **Como identificar e exibir os responsáveis (`responsavel`):** a propriedade `responsavel` de cada objeto em `PROJETOS_PORTFOLIO` controla simultaneamente **em qual(is) portfólio(s)** o projeto será listado e **quais nomes serão exibidos** nos cards e na área **"Responsável pelo projeto"** de **"Ver detalhes"**. Utilize exclusivamente os identificadores dos portfólios existentes:
  - `"empresa"` — Portfólio da Frames Social Mídias (Área 1). Use para projetos institucionais ou coletivos; o site exibirá **"Empresa"** como responsável, sem atribuir nomes individuais indevidamente.
  - `"guilherme"` — Portfólio de Guilherme (Área 2). Exibe o nome cadastrado em `EQUIPE_AGENCIA` (`"Guilherme Pacote"`).
  - `"arthur"` — Portfólio de Arthur (Área 3). Exibe o nome cadastrado em `EQUIPE_AGENCIA` (`"Arthur Guilherme"`).
  - `"beatriz"` — Portfólio de Beatriz (Área 4). Exibe o nome cadastrado em `EQUIPE_AGENCIA` (`"Beatriz Marques"`).

- **Como indicar um único responsável:** informe o identificador como texto simples (`string`):
  - `responsavel: "beatriz"` (aparece apenas no portfólio de Beatriz e mostra `"Beatriz Marques"`).
- **Como indicar mais de um responsável:** informe uma lista (`array`) com os identificadores desejados:
  - `responsavel: ["beatriz", "guilherme"]` (associa automaticamente o projeto aos portfólios de Beatriz e Guilherme, mantendo os filtros de categoria independentes, e exibe todos os nomes nos cards e na seção **"Responsável pelo projeto"** dos detalhes).

> **Importante:** as funções `obterChavesResponsaveisProjeto()` e `obterNomesResponsaveisProjeto()` em `JS/portfolio.js` resolvem os identificadores de `responsavel` automaticamente com base em `EQUIPE_AGENCIA` (e `"Empresa"` para `"empresa"`). Evite digitar nomes fora dos identificadores oficiais (`"empresa"`, `"guilherme"`, `"arthur"`, `"beatriz"`), pois a associação com as seções `data-responsavel` de `paginas/projetos.html` depende desses valores.

### 2. Cadastro de IDs (`id`)

- **Onde inserir:** na propriedade `id` de cada objeto dentro de `PROJETOS_PORTFOLIO`.
- **Como definir um novo ID:** utilize um identificador curto em letras minúsculas separadas por hífen, sem acentos ou espaços (exemplo: `"projeto-nome-cliente"`).
- **Regras para evitar IDs duplicados:** nunca repita um `id` já existente em `PROJETOS_PORTFOLIO`. Antes de salvar um novo cadastro, verifique se nenhum outro objeto usa o mesmo texto no campo `id`.
- **Como o sistema utiliza o ID:** na renderização dos cards em `JS/portfolio.js`, a função `criarCardProjeto()` grava `data-projeto-id="${projeto.id}"` no botão **"Ver detalhes"** e vincula o clique à função `abrirDetalhesProjeto(projeto)` (definida em `JS/main.js`).

### 3. Categorias (`categoria`)

Cada área de `paginas/projetos.html` possui botões de filtro `[data-filtros-responsavel]`. O valor preenchido na propriedade `categoria` deve ser **idêntico** (inclusive com maiúsculas e acentuação) a uma das 5 categorias aceitas pelo sistema:

- `"Branding"`
- `"Identidade Visual"`
- `"Social Media"`
- `"Desenvolvimento Web"`
- `"Campanhas"`

Ao clicar em um botão de filtro, `renderizarGrade()` em `JS/portfolio.js` verifica `projeto.categoria !== categoriaSelecionada`. Caso haja erro de digitação ou variação fora dessas 5 opções, o projeto aparecerá apenas em **Todos**, mas não será exibido no filtro específico da categoria.

### 4. Imagens, vídeos e carrossel (`imagens`, `videos` e `midias`)

Qualquer projeto dos quatro portfólios (**Empresa**, **Guilherme**, **Arthur** e **Beatriz**) pode apresentar **somente imagens**, **somente vídeos** ou uma **combinação de imagens e vídeos**. O cadastro de vídeos é totalmente opcional.

#### Imagens
- **Onde salvar os arquivos de imagem:** coloque os arquivos dentro da pasta `assets/images/` (formatos aceitos: `.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`).
- **Como informar os caminhos:** sempre a partir da raiz do projeto (`"assets/images/nome-do-arquivo.png"`), sem `../` na frente, pois `resolverCaminho()` (`JS/navigation.js`) ajusta o caminho automaticamente entre `index.html` e `paginas/*.html`.

#### Vídeos (opcional)
- **Onde salvar arquivos de vídeo locais:** salve os arquivos em `assets/images/` ou `assets/videos/` (por exemplo: `"assets/images/Senac — Bahia Sabores que Encantam.mp4"` ou `"assets/videos/meu-video.mp4"`).
- **Formatos de arquivo suportados:** `.mp4`, `.m4v`, `.webm`, `.ogg`, `.ogv` e `.mov` (mantendo resolução original e `preload="metadata"` para não pesar no carregamento inicial, com controles nativos de reprodução, pausa, volume e tela cheia, sem reprodução automática com som).
- **Links de plataformas suportadas:** URLs do **YouTube** (`youtube.com/watch?v=...`, `youtu.be/...`, `youtube.com/shorts/...`, `youtube.com/live/...`), **Vimeo** (`vimeo.com/...`) e **Google Drive** (`drive.google.com/file/d/.../view`), incorporados automaticamente em **"Ver detalhes"**.
- **Como cadastrar vídeos:** adicione caminhos ou URLs no array `videos` dentro de `PROJETOS_PORTFOLIO` (`JS/data.js`). Cada item pode ser uma string simples ou um objeto `{ src: "...", poster: "...", titulo: "..." }`.

#### Como definir a ordem de imagens e vídeos
- **Imagens primeiro, vídeos depois:** preencha `imagens: [...]` e `videos: [...]` no mesmo projeto.
- **Ordem personalizada intercalando imagens e vídeos:** utilize o array opcional `midias: [...]` (em `PROJETOS_PORTFOLIO` -> `JS/data.js`), lido por `obterMidiasProjeto()` em `JS/portfolio.js`. A galeria exibirá os slides na exata ordem da lista, diferenciando visualmente os vídeos com o selo **▶ Vídeo** (e pausa automática ao trocar de slide ou fechar o modal).
- **Exibição condicional da galeria:** se `imagens: []` e `videos: []` estiverem vazios, nenhuma galeria ou caixa vazia é exibida no card nem em **"Ver detalhes"**. Se houver apenas vídeos, apenas a galeria de vídeos aparece; se houver apenas imagens, nenhum elemento de vídeo aparece.

### 5. Modelo padronizado de campos e exibição condicional (`PROJETOS_PORTFOLIO`)

Todos os projetos em `JS/data.js` seguem a mesma estrutura padronizada de campos, permanecendo os campos opcionais disponíveis para preenchimento futuro mesmo quando vazios (`""` ou `[]`):

| Campo | Obrigatoriedade | Onde aparece quando preenchido | Comportamento quando vazio (`""` ou `[]`) |
| :--- | :--- | :--- | :--- |
| `id` | **Obrigatório** | Identificador único para ligar botão **"Ver detalhes"** | Deve ser sempre preenchido e único |
| `responsavel` | **Obrigatório** | Define o(s) portfólio(s), rótulo no card e **"Responsável pelo projeto"** | Deve ser `"empresa"`, `"guilherme"`, `"arthur"` ou `"beatriz"` (ou array) |
| `nome` | **Obrigatório** | Título no card e no cabeçalho de **"Ver detalhes"** | — |
| `categoria` | **Obrigatório** | Selo de categoria no card/modal e filtro correspondente | — |
| `colaboradores` | Opcional (`[]`) | Área **"Participantes do projeto"** em **"Ver detalhes"** (`Equipe oficial` / `Colaborador externo`) | Seção oculta |
| `descricao` | Opcional (`""`) | Resumo no corpo do card e **"Descrição do projeto"** nos detalhes | Parágrafo oculto |
| `link` | Opcional (`""`) | Área **"Endereço do projeto"** com botão **"Acessar projeto"** | Área e botão ocultos |
| `imagens` | Opcional (`[]`) | Carrossel dos cards e de **"Ver detalhes"** | Sem imagens na galeria |
| `videos` | Opcional (`[]`) | Player `<video controls>` ou embed nos cards e **"Ver detalhes"** | Nenhum elemento de vídeo exibido |
| `desafio` | Opcional (`""`) | **"Contexto e desafio"** em **"Ver detalhes"** | Seção oculta |
| `solucao` | Opcional (`""`) | **"Solução estratégica"** em **"Ver detalhes"** | Seção oculta |
| `entregas` | Opcional (`[]`) | Lista **"Escopo entregue"** em **"Ver detalhes"** | Seção oculta |

**Como os responsáveis e participantes são exibidos:**
- **Nos cards (`criarCardProjeto()` em `JS/portfolio.js`):** exibe exclusivamente texto (`Responsável: ...`) quando houver responsável definido.
- **Em "Ver detalhes" (`abrirDetalhesProjeto()` em `JS/main.js`):** exibe **"Responsável pelo projeto"** e, somente quando `colaboradores` possuir participantes, exibe **"Participantes do projeto"** diferenciando **Equipe oficial** e **Colaborador externo**.

### 6. Exemplo prático baseado na estrutura padronizada de `JS/data.js`

```js
// Arquivo: JS/data.js
// <-- INÍCIO DA LISTA DE PROJETOS (não apague o nome PROJETOS_PORTFOLIO)
const PROJETOS_PORTFOLIO = [
    // ... projetos já cadastrados acima ...

    // Exemplo A — Projeto completo seguindo o modelo padronizado (imagens + vídeos + colaboradores)
    {
        id: "projeto-exemplo-completo",       // <-- Obrigatório: ID único
        responsavel: "beatriz",               // <-- Obrigatório: "empresa" | "guilherme" | "arthur" | "beatriz" (ou array)
        colaboradores: ["guilherme", "leticia"], // <-- Opcional ([] se não houver)
        nome: "Campanha Audiovisual — Marca Exemplo",
        categoria: "Social Media",            // <-- Obrigatório: Branding | Identidade Visual | Social Media | Desenvolvimento Web | Campanhas
        descricao: "Resumo curto do projeto exibido no card e nos detalhes.",
        link: "https://canva.link/seu-link",  // <-- Opcional ("" oculta o botão "Acessar projeto")
        imagens: [                            // <-- Opcional ([] se não houver imagens)
            "assets/images/capa.png"
        ],
        videos: [                             // <-- Opcional ([] se não houver vídeos)
            "assets/images/meu-video.mp4",
            "https://www.youtube.com/watch?v=SEU_CODIGO"
        ],
        desafio: "Contexto e desafio estratégico do projeto.", // <-- Opcional ("" oculta)
        solucao: "Estratégia aplicada pela equipe.",         // <-- Opcional ("" oculta)
        entregas: ["Roteiro", "Edição de Vídeo"]             // <-- Opcional ([] oculta)
    },

    // Exemplo B — Projeto mínimo (somente campos básicos; seções vazias ficam ocultas)
    {
        id: "projeto-exemplo-basico",
        responsavel: "empresa",
        colaboradores: [],
        nome: "Projeto Institucional Básico",
        categoria: "Branding",
        descricao: "Apresentação breve do projeto sem mídias ou link externo publicados.",
        link: "",
        imagens: [],
        videos: [],
        desafio: "",
        solucao: "",
        entregas: []
    } // <-- Lembre-se de colocar vírgula (,) após a chave } se houver outro projeto abaixo
];
```

---

## Membros da empresa e colaboradores dos projetos

O website separa explicitamente os **membros oficiais da equipe** (exibidos na página **Sobre Nós**) dos **colaboradores externos** e permite que **qualquer projeto** dos quatro portfólios (**Empresa**, **Guilherme**, **Arthur** e **Beatriz**) tenha participantes opcionais combinando integrantes oficiais e pessoas externas, sem duplicar cadastros.

### 1. Onde cadastrar os membros oficiais da empresa
- **Arquivo:** `JS/data.js`
- **Array:** `EQUIPE_AGENCIA`
- Cada objeto cadastrado em `EQUIPE_AGENCIA` representa um integrante oficial da agência (`"beatriz"`, `"guilherme"`, `"arthur"`), sendo exibido na seção **Nossa Equipe** (`paginas/sobre.html`) por `renderizarEquipe()` e podendo ser referenciado pelo `id` como colaborador em qualquer projeto, sem criar um segundo cadastro.

### 2. Onde cadastrar colaboradores externos
- **Arquivo:** `JS/data.js`
- **Array:** `COLABORADORES_EXTERNOS`
- Cadastre colaboradores externos uma única vez nesse array com `{ id: "identificador", nome: "Nome Completo" }` (por exemplo, `"leticia"` e `"manoel"`). Eles **não** são exibidos na página **Sobre Nós** e aparecem apenas nos projetos aos quais forem associados. Também é possível informar um nome completo diretamente como texto dentro de `colaboradores` caso seja uma participação pontual.

### 3. Como selecionar membros oficiais e colaboradores externos em um projeto
- **Arquivo:** `JS/data.js`, dentro do array `PROJETOS_PORTFOLIO`.
- Em qualquer objeto de projeto (dos portfólios `"empresa"`, `"guilherme"`, `"arthur"` ou `"beatriz"`), adicione a propriedade opcional `colaboradores`:
  - **Para reutilizar um membro oficial sem duplicar dados:** informe seu `id` de `EQUIPE_AGENCIA` (`"beatriz"`, `"guilherme"` ou `"arthur"`). O sistema identifica automaticamente o selo **Equipe oficial**.
  - **Para incluir um colaborador externo:** informe seu `id` de `COLABORADORES_EXTERNOS` (`"leticia"`, `"manoel"`) ou o nome completo em texto. O sistema identifica automaticamente o selo **Colaborador externo**.

### 4. Como adicionar vários colaboradores ou combinar tipos (exemplos reais)
Basta listar os identificadores na propriedade `colaboradores`. O exemplo abaixo combina um membro oficial da empresa e uma colaboradora externa em um único projeto sem alterar `EQUIPE_AGENCIA`:

```js
// Exemplo 1 — Combinação de membro oficial + colaboradora externa (JS/data.js -> PROJETOS_PORTFOLIO)
{
    id: "projeto-exemplo-misto",
    responsavel: "beatriz",                 // Responsável principal (mostrado em "Responsável pelo projeto")
    colaboradores: ["guilherme", "leticia"],// Guilherme Pacote (Equipe oficial) + Letícia Vitor (Colaborador externo)
    nome: "Projeto Exemplo Integrado",
    categoria: "Branding",
    descricao: "Descrição breve do projeto.",
    link: "",
    imagens: ["assets/images/projeto-01.svg"],
    desafio: "...",
    solucao: "...",
    entregas: ["..."]
}

// Exemplo 2 — Projeto real apenas com colaboradores externos (JS/data.js -> PROJETOS_PORTFOLIO)
{
    id: "projeto-black-school",
    responsavel: "beatriz",
    colaboradores: ["leticia", "manoel"],   // Referencia COLABORADORES_EXTERNOS sem duplicar dados
    nome: "Black School — Identidade e Posicionamento de Marca",
    // ... demais propriedades ...
}
```

### 5. Como deixar um projeto sem colaboradores, alterar ou remover participantes
- **Deixar sem colaboradores (opcional):** simplesmente não inclua a propriedade `colaboradores` no objeto do projeto (ou deixe `colaboradores: []`). Quando não houver participantes cadastrados, o bloco **"Participantes do projeto"** em **"Ver detalhes"** permanece oculto.
- **Alterar ou remover participantes:** edite ou remova apenas os itens do array `colaboradores` dentro do projeto específico em `PROJETOS_PORTFOLIO`. Isso nunca altera os cadastros de `EQUIPE_AGENCIA` nem de `COLABORADORES_EXTERNOS`.

### 6. Como evitar duplicação e não confundir responsável com colaboradores
- **Sem duplicação:** referencie membros oficiais por `id` de `EQUIPE_AGENCIA` e colaboradores externos por `id` de `COLABORADORES_EXTERNOS`. A função `obterColaboradoresProjeto()` em `JS/portfolio.js` também remove automaticamente entradas repetidas no mesmo projeto.
- **Responsável x Participantes:** `responsavel` define quem conduz o projeto e em qual portfólio ele aparece (exibido no card e no bloco **"Responsável pelo projeto"**); `colaboradores` lista quem participou da execução (exibido exclusivamente no bloco **"Participantes do projeto"** dentro de **"Ver detalhes"**).

### 7. Como garantir que os colaboradores externos não apareçam em "Sobre Nós"
- **No cadastro:** mantenha colaboradores externos apenas em `COLABORADORES_EXTERNOS` ou no array `colaboradores` do projeto em `PROJETOS_PORTFOLIO`, nunca em `EQUIPE_AGENCIA`.
- **No código:** `renderizarEquipe()` (`JS/main.js`) lê exclusivamente `EQUIPE_AGENCIA` (filtrando ainda registros sem `cargo` ou com `oficial: false`), assegurando que apenas os integrantes oficiais da empresa apareçam em `paginas/sobre.html`.

---

## 15. Guia Rápido de Localização de Funcionalidades

| O que deseja alterar | Arquivo responsável | Referência no código |
| :--- | :--- | :--- |
| Número e mensagem do WhatsApp | `JS/whatsapp.js` | Objeto `configuracoes` e `gerarLinkWhatsApp()` |
| Tamanho e posição do botão WhatsApp | `CSS/components.css` / `CSS/responsive.css` | Classe `.whatsapp-flutuante` |
| Itens do menu e subpáginas | `JS/data.js` / `JS/navigation.js` | `MENU_NAVEGACAO` e `inicializarNavegacao()` |
| Logotipo e identidade visual da marca | `assets/logo/` e `JS/data.js` | `Logo.png` e `AGENCIA_CONFIG` |
| Paleta de cores e tamanho da logo | `CSS/style.css` | `:root`, `.cabecalho__logo img`, `.rodape__logo img` |
| Serviços e benefícios | `JS/data.js` | `SERVICOS_AGENCIA` |
| Integrantes, fotos e cards da equipe | `JS/data.js`, `JS/main.js`, `CSS/style.css`, `CSS/components.css` | `EQUIPE_AGENCIA`, `renderizarEquipe()`, `.equipe__grid`, `.card-equipe*` |
| Portfólios por responsável, carrossel e filtros | `JS/data.js`, `JS/portfolio.js`, `paginas/projetos.html` | `PROJETOS_PORTFOLIO`, `inicializarPortfolio()`, `criarCardProjeto()` |
| Carrossel de depoimentos | `JS/data.js` / `JS/testimonials.js` | `DEPOIMENTOS_CLIENTES` e `inicializarDepoimentos()` |
| Seção Nossas Especialidades (Home) | `index.html`, `CSS/style.css`, `CSS/components.css` | `#nossas-especialidades`, `--cor-bege-especialidades`, `.servicos--especialidades-home` |
| Validação e envio do formulário | `JS/form.js` | `CONFIG_FORMULARIO` e `inicializarFormulario()` |
