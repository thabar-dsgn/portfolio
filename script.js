/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const dict = {
  pt: {
    nav_about: "Sobre",
    nav_projects: "Projetos",
    nav_contact: "Contato",
    hero_tagline: "Descubro o que está travando e desenho a solução até o último detalhe.",
    hero_scroll: "role para ver o trabalho",
    hero_pill: "Fintech · Saúde · Educação · IA",
    hero_cycle_prefix: "Produtos pra",
    hero_cycle_words: ["fintechs", "saúde", "educação", "IA"],
    hero_cta: "Ver projetos",
    hero_cta2: "Falar comigo",
    hero_role: "Staff Product Designer",
    projects_kicker: "Trabalho selecionado",
    career_kicker: "Trajetória",
    career_title: "Onde estive",
    career_sub: "Do banco ao infoproduto: produtos digitais end-to-end em fintech, saúde e educação.",
    about_stat4_n: "03",
    about_stat4_l: "setores: fintech, saúde e educação",
    about_side_title: "Fora das telas",
    about_side_text: "Também sou professora de yoga e já fui mentora de design na ADPList. As fotos são de palestras, meetups, times com quem trabalhei e aulas ao ar livre.",
    logos_label: "Já passei por",
    projects_title: "Projetos",
    projects_sub: "Uma seleção de trabalhos end-to-end em fintech, saúde e educação.",
    cursor_label: "Ver projeto",
    locked_label: "restrito",
    locked_hint: "acesso sob senha",
    about_kicker: "Sobre",
    about_bio: "Sou Thaís Santos, Staff Product Designer com mais de 13 anos desenhando produtos digitais end-to-end para fintechs, saúde e educação. Mais recentemente liderei o design do Tutor, o assistente de IA do Hotmart Club. Uso Claude e Figma Make no dia a dia e já fui mentora na ADPList.",
    about_stat1_n: "13+",
    about_stat1_l: "anos de experiência",
    about_stat2_n: "06",
    about_stat2_l: "empresas, do banco ao infoproduto",
    about_stat3_n: "01",
    about_stat3_l: "assistente de IA redesenhado de ponta a ponta",
    contact_kicker: "Contato",
    contact_title: "Vamos conversar?",
    contact_sub: "Aberta a novos projetos, mentorias e boas conversas sobre produto.",
    contact_email_l: "e-mail",
    contact_phone_l: "whatsapp",
    contact_linkedin_l: "linkedin",
    footer_rights: "Feito à mão, linha por linha.",
    gate_title: "Este case é protegido",
    gate_subtitle: "Peça a senha diretamente pra Thaís para ver o conteúdo completo.",
    gate_placeholder: "Senha",
    gate_submit: "Entrar",
    gate_error: "Senha incorreta — tente de novo.",
    back_label: "Voltar",
    proto_open: "Navegar no protótipo",
    d_best: "Feita para",
    d_asks: "Em troca, pede",
    d_recommended: "Recomendada",
    proto_all: "Ver os protótipos",
    proto_recommended: "Recomendada",
    proto_note: "Abre numa nova aba. Funciona melhor no computador.",
    meta_year: "Ano",
    meta_industry: "Indústria",
    meta_service: "Serviço",
    meta_solution: "Solução",
    more_projects: "Mais projetos",
    project_cta_title: "Vamos conversar?",
    project_cta_sub: "Aberta a novos projetos, mentorias e boas conversas sobre produto.",
  },
  en: {
    nav_about: "About",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_tagline: "I find out what's getting in the way and design the solution down to the last detail.",
    hero_scroll: "scroll to see the work",
    hero_pill: "Fintech · Health · Education · AI",
    hero_cycle_prefix: "Products for",
    hero_cycle_words: ["fintech", "health", "education", "AI"],
    hero_cta: "See projects",
    hero_cta2: "Get in touch",
    hero_role: "Staff Product Designer",
    projects_kicker: "Selected work",
    career_kicker: "Career",
    career_title: "Where I've been",
    career_sub: "From banks to info-products: end-to-end digital products across fintech, health and education.",
    about_stat4_n: "03",
    about_stat4_l: "industries: fintech, health and education",
    about_side_title: "Off screen",
    about_side_text: "I'm also a yoga teacher and a former design mentor on ADPList. The photos are from talks, meetups, teams I've worked with and outdoor classes.",
    logos_label: "Previously at",
    projects_title: "Projects",
    projects_sub: "A selection of end-to-end work across fintech, health and education.",
    cursor_label: "View project",
    locked_label: "restricted",
    locked_hint: "password protected",
    about_kicker: "About",
    about_bio: "I'm Thaís Santos, a Staff Product Designer with 13+ years designing end-to-end digital products for fintechs, health and education. Most recently I led design for Tutor, Hotmart Club's AI assistant. I use Claude and Figma Make daily and have mentored designers on ADPList.",
    about_stat1_n: "13+",
    about_stat1_l: "years of experience",
    about_stat2_n: "06",
    about_stat2_l: "companies, from banks to info-products",
    about_stat3_n: "01",
    about_stat3_l: "AI assistant redesigned end to end",
    contact_kicker: "Contact",
    contact_title: "Let's talk?",
    contact_sub: "Open to new projects, mentoring and good conversations about product.",
    contact_email_l: "email",
    contact_phone_l: "whatsapp",
    contact_linkedin_l: "linkedin",
    footer_rights: "Built by hand, line by line.",
    gate_title: "This case is password-protected",
    gate_subtitle: "Ask Thaís directly for the password to see the full content.",
    gate_placeholder: "Password",
    gate_submit: "Enter",
    gate_error: "Wrong password — try again.",
    back_label: "Back",
    proto_open: "Open the prototype",
    d_best: "Built for",
    d_asks: "In return, it needs",
    d_recommended: "Recommended",
    proto_all: "See the prototypes",
    proto_recommended: "Recommended",
    proto_note: "Opens in a new tab. Works best on desktop.",
    meta_year: "Year",
    meta_industry: "Industry",
    meta_service: "Service",
    meta_solution: "Solution",
    more_projects: "More projects",
    project_cta_title: "Let's talk?",
    project_cta_sub: "Open to new projects, mentoring and good conversations about product.",
  },
};

const TUTOR_COVER_IMAGE = "tutor-capa-mockup-v2.jpg";

const IMG1 = "tutor-antes.jpg";
const IMG2 = "tutor-onboarding.jpg";
const IMG3 = "img-04.webp";
const IMG4 = "tutor-proativo.jpg";
const IMG5 = "img-06.jpg";
const IMG6 = "tutor-config-antiga.jpg";
const IMG7 = "tutor-comportamento.jpg";
const IMG8 = "img-09.jpg";
const CASE_IMAGES = [IMG1, IMG2, IMG3, IMG4, IMG5, IMG6, IMG7, IMG8];
const TUTOR_THUMB = "tutor-thumb.jpg";
const HOMEPAGE_COVER_IMAGE = "img-11.jpg";
const HOMEPAGE_THUMB = "img-12.jpg";
const HOMEPAGE_HEATMAP_IMG = "img-13.png";
CASE_IMAGES.push(HOMEPAGE_HEATMAP_IMG);
const HOMEPAGE_DEMO_VIDEO = "homepage-demo.mp4";
const PARTNER_JOURNEY_IMG = "img-14.jpg";
CASE_IMAGES.push(PARTNER_JOURNEY_IMG);
const PORTAL_DEMO_VIDEO = "portal-demo.mp4";
const PORTAL_SCREENS = {
  estados: "portal-estados.jpg",
  acompanhamento: "portal-acompanhamento-v2.jpg", documentos: "portal-documentos-v2.jpg", lista: "portal-listagem.jpg", kanban: "portal-kanban.jpg",
};
const NAVSAUDE_COVER_IMAGE = "nav-capa.jpg";
const NAVSAUDE_THUMB = "nav-capa-thumb.jpg";
const NAVSAUDE_SCREENS = { vacinas: "nav-tela-vacinas.jpg", unidade: "nav-tela-unidade.jpg", confirmacao: "nav-tela-confirmacao.jpg" };
CASE_IMAGES.push(...Object.values(NAVSAUDE_SCREENS));
CASE_IMAGES.push(...Object.values(PORTAL_SCREENS));
const PARTNER2_COVER_IMAGE = "portal-miniatura.jpg";
const PARTNER2_THUMB = "portal-miniatura.jpg";
const PORTAL_DASHBOARD_VIDEO = "portal-capa.mp4";
const PORTAL_DASHBOARD_POSTER = "portal-capa.jpg";
const UI_KIT_IMGS = { fundamentos: "portal-ds-fundamentos.jpg", componentes: "portal-ds-componentes.jpg", padroes: "portal-ds-padroes.jpg" };
CASE_IMAGES.push(...Object.values(UI_KIT_IMGS));
const AURELIA_IMGS = ["img-34.jpg", "img-35.jpg", "img-36.jpg", "img-37.jpg", "img-38.jpg", "img-39.jpg", "img-40.jpg"];
const AURELIA_PROTOS = [
  "https://claude.ai/artifact/Rx9vG6ALmkCjXjfSBjMypv",
  "https://claude.ai/artifact/K2p3MqQziYc2sBa164o2it",
  "https://claude.ai/artifact/MtsYZVqa81DFyFqZFuPhWH",
];
const protoUrl = (i) => (typeof i === "string" ? i : AURELIA_PROTOS[i] + (lang === "en" ? "#play-MainEN" : "#play-Main"));
const co = (p) => (typeof p.company === "string" ? p.company : p.company[lang]);
const HOMEAPP_CASE_URL = "https://claude.ai/artifact/5mFk93f59sK72GiEoYbCzH";
const HOMEAPP_IMGS = { cover: "img-41.jpg", thumb: "img-42.jpg", atual: "img-43.jpg", a: "img-44.jpg", b: "img-45.jpg", c: "img-46.jpg" };
const AURELIA_COVER_IMAGE = "img-38.jpg";
const AURELIA_THUMB = "img-36.jpg";
const ABOUT_GALLERY_IMAGES = ["img-25.jpg", "img-26.jpg", "img-27.jpg", "img-28.jpg", "img-29.jpg", "img-30.jpg", "img-31.jpg", "img-32.jpg", "img-33.jpg"];
const projects = [
  { id: "tutor", big: { v: "+118%", l: { pt: "de conversão no Tutor", en: "conversion in the Tutor" } }, file: "tutor.app", company: "Hotmart", year: "2026", isProtected: false, gated: false, coverImage: TUTOR_COVER_IMAGE, coverImageMobile: "tutor-capa-mockup-mobile-v2.jpg", coverMobileTall: true, homeImage: "tutor-home.jpg", coverPos: "50% 20%", thumb: TUTOR_THUMB,
    title: { pt: "Tutor IA", en: "Tutor AI" },
    desc: { pt: "O engajamento era baixo. Descobri que o aluno se perdia antes de chegar ao Tutor, e mudamos o convite.", en: "Engagement was low. I found that students got lost before reaching the Tutor, and we changed the invitation." },
    cs: {
      eyebrow: { pt: "Case de Product Design · Hotmart Club · 2026", en: "Product Design Case · Hotmart Club · 2026" },
      title: { pt: "Tutor IA", en: "Tutor AI" },
      subtitle: { pt: "De chatbot de dúvidas a concierge do aluno.", en: "From a Q&A chatbot to the student's concierge." },
      meta: [
        { l: { pt: "Papel", en: "Role" }, v: { pt: "Staff Product Designer", en: "Staff Product Designer" } },
        { l: { pt: "Duração", en: "Timeline" }, v: { pt: "Janeiro a junho de 2026", en: "January to June 2026" } },
        { l: { pt: "Escopo", en: "Scope" }, v: { pt: "Experiência do aluno (buyer) e experiência de configuração do creator", en: "Student (buyer) experience and creator configuration experience" } },
        { l: { pt: "Plataforma", en: "Platform" }, v: { pt: "Web, na experiência de curso do Hotmart Club", en: "Web, in Hotmart Club's course experience" } },
      ],
      sections: [
        {
          num: "01",
          title: { pt: "O desafio", en: "The challenge" },
          body: { pt: ["O Tutor é o guia com IA do Hotmart Club. O engajamento era baixo, e a primeira leitura era que a feature não engajava. Entrei no time para descobrir o motivo."], en: ["The Tutor is Hotmart Club's AI guide. Engagement was low, and the first read was that the feature wasn't engaging. I joined the team to find out why."] },
          role: { mine: [{ pt: "Conduzi a pesquisa, com sessões moderadas e não moderadas no Maze.", en: "I ran the research, with moderated and unmoderated sessions on Maze." }, { pt: "Defini a tese de design e desenhei as intervenções, para o aluno e para o creator.", en: "I defined the design thesis and designed the interventions, for students and creators." }], team: [{ pt: "Dados e produto: o experimento de março e o acompanhamento dos resultados.", en: "Data and product: the March experiment and tracking the results." }] },
        },
        { isImage: true, src: IMG1, caption: { pt: "Como era o fluxo do Tutor: uma ferramenta reativa, que respondia dúvidas sobre um curso específico.", en: "How the Tutor flow used to be: a reactive tool that answered questions about a specific course." } },
        {
          num: "02",
          title: { pt: "O que eu descobri", en: "What I found" },
          body: { pt: ["O aluno se perdia na jornada antes de perceber o valor do produto. Em março de 2026, testamos uma jornada guiada com cerca de 517 mil usuários por grupo, durante 5 dias, com análise ITT."], en: ["Students were getting lost in the journey before they noticed the product's value. In March 2026, we tested a guided journey with about 517k users per group, over 5 days, with ITT analysis."] },
          findings: [
            { title: { pt: "A jornada ativa, mas não retém", en: "The journey activates but doesn't retain" }, desc: { pt: "O engajamento orgânico subiu entre novos usuários. A recorrência em D1, D3 e D7 quase não mudou.", en: "Organic engagement rose among new users. D1, D3, and D7 recurrence barely changed." }, verdict: { pt: "+4,6 p.p. de engajamento", en: "+4.6 p.p. engagement" } },
            { title: { pt: "O gargalo vem antes da experiência", en: "The bottleneck comes before the experience" }, desc: { pt: "A maior perda acontecia antes de o aluno ver qualquer tela.", en: "The biggest loss happened before students saw any screen." }, verdict: { pt: "87,3% nunca clicam", en: "87.3% never click" } },
            { title: { pt: "O sinal mais forte veio do creator", en: "The strongest signal came from the creator" }, desc: { pt: "Quando ele divulgava o Tutor, muito mais gente usava.", en: "When creators promoted the Tutor, far more people used it." }, verdict: { pt: "4x com o creator", en: "4x with the creator" } },
          ],
        },
        { isImage: true, src: IMG2, caption: { pt: "O Tutor depois da entrega do onboarding e da anamnese.", en: "The Tutor after the onboarding and intake release." } },
        {
          num: "03",
          title: { pt: "As decisões", en: "The decisions" },
          body: { pt: [], en: [] },
          decisions: [
            { title: { pt: "Resolver o convite antes da experiência", en: "Fix the invitation before the experience" }, why: { pt: "87,3% dos alunos aptos nunca clicavam na jornada. Melhorar as telas de dentro não chegaria até eles.", en: "87.3% of eligible students never clicked into the journey. Improving the screens inside wouldn't reach them." }, cost: { pt: "Paramos de otimizar a experiência dentro do Tutor.", en: "We stopped optimizing the experience inside the Tutor." } },
            { title: { pt: "Deixar a taxa de abertura cair", en: "Let the open rate drop" }, why: { pt: "Colocamos fricção de propósito no onboarding e na anamnese. O que importava era o que a pessoa fazia depois de abrir.", en: "We added friction on purpose to the onboarding and intake. What mattered was what people did after opening." }, cost: { pt: "Precisei convencer a diretoria de produto a aceitar esse número descendo. Meu argumento foi que a entrega que tínhamos não provava valor para o aluno.", en: "I had to convince product leadership to accept that number going down. My argument was that what we had delivered didn't prove value to students." } },
            { title: { pt: "Desenhar também para o creator", en: "Design for the creator too" }, why: { pt: "O creator só recomenda aquilo em que confia, e sem ele pouca gente chega ao Tutor.", en: "Creators only recommend what they trust, and without them few people reach the Tutor." }, cost: { pt: "O escopo cresceu: redesenhamos toda a configuração, do nome da IA às regras do que ela pode dizer.", en: "The scope grew: we redesigned the whole setup, from the AI's name to the rules on what it can say." } },
          ],
        },
        {
          num: "04",
          title: { pt: "A solução", en: "The solution" },
          body: { pt: ["O Tutor deixou de esperar a pergunta e passou a aparecer conforme o momento do aluno."], en: ["The Tutor stopped waiting for the question and started showing up according to what the student is doing."] },
          items: [
            { title: { pt: "Nudges contextuais", en: "Contextual nudges" }, desc: { pt: "O Tutor se expande sozinho, por exemplo quando o aluno pausa o vídeo.", en: "The Tutor expands on its own, for example when the student pauses the video." } },
            { title: { pt: "Botão flutuante", en: "Floating button" }, desc: { pt: "Substitui o item estático da navbar, que era fácil de ignorar.", en: "Replaces the static navbar item, which was easy to ignore." } },
            { title: { pt: "Tour guiado", en: "Guided tour" }, desc: { pt: "Troca a tela de marketing por tooltips sobre o player.", en: "Replaces the marketing screen with tooltips on the player." } },
            { title: { pt: "Controle do creator", en: "Creator control" }, desc: { pt: "Ele dá nome à IA, define o papel dela e impede que antecipe módulos futuros.", en: "Creators name the AI, define its role, and stop it from revealing future modules." } },
          ],
          case: { pt: "A creator Dúnnia batizou sua IA de \"Tutor Lip\" e chegou a 54% de engajamento, mais de 6x a meta oficial do trimestre.", en: "Creator Dúnnia named her AI \"Tutor Lip\" and reached 54% engagement, more than 6x the quarter's official target." },
        },
        { isVideo: true, src: "tutor-pausa.mp4", poster: "tutor-pausa-capa.jpg", centered: true, width: 1280, loop: true, caption: { pt: "Nudge contextual: o aluno pausa o vídeo e o Tutor aparece. Animação feita a partir das telas do produto.", en: "Contextual nudge: the student pauses the video and the Tutor shows up. Animation made from the product screens." } },
        { isGallery: true, images: [IMG3, IMG4, IMG5], caption: { pt: "Tutor proativo, presente em todo o Hotmart Club e não só dentro de um curso. Ele aparece de acordo com o momento do aluno.", en: "Proactive Tutor, present across all of Hotmart Club and not only inside a course. It shows up according to what the student is doing." } },
        { isSlider: true, images: [IMG6, IMG7, IMG8] },
        {
          num: "05",
          title: { pt: "O que aconteceu depois", en: "What happened next" },
          body: { pt: ["Entre janeiro e abril de 2026, menos alunos abriram o Tutor, e uma parte maior de quem abriu usou de verdade."], en: ["Between January and April 2026, fewer students opened the Tutor, and a larger share of those who did put it to use."] },
          stats: [
            { v: "+118%", l: { pt: "de conversão entre quem abre o Tutor", en: "conversion among people who open the Tutor" }, d: { pt: "De 12,7% para 27,7%", en: "From 12.7% to 27.7%" } },
            { v: { pt: "−12,6 p.p.", en: "−12.6 p.p." }, l: { pt: "na taxa de abertura, a queda que já esperávamos", en: "in open rate, the drop we expected" }, d: { pt: "De 28,2% para 15,6%", en: "From 28.2% to 15.6%" } },
            { v: { pt: "+0,2", en: "+0.2" }, l: { pt: "pergunta por aluno", en: "questions per student" }, d: { pt: "De 5,0 para 5,2", en: "From 5.0 to 5.2" } },
            { v: { pt: "69,5%", en: "69.5%" }, l: { pt: "dos usuários voltam depois do primeiro contato", en: "of users come back after first contact" }, d: { pt: "Medido em abril de 2026", en: "Measured in April 2026" } },
          ],
          items: [
            { title: { pt: "Aprendizado", en: "What I learned" }, desc: { pt: "Volume e qualidade contam histórias diferentes. Hoje combino com o time qual métrica guia a decisão antes de agir.", en: "Volume and quality tell different stories. I now agree with the team on which metric guides the decision before acting." } },
            { title: { pt: "O que ficou desenhado", en: "Designed, not shipped" }, desc: { pt: "Também desenhamos uma régua de comunicação para chamar o aluno ao Tutor, mas não chegamos a colocá-la em prática.", en: "We also designed a messaging plan to bring students to the Tutor, but didn't get to put it into practice." } },
            { title: { pt: "Limite", en: "Limit" }, desc: { pt: "A comparação de janeiro a abril é de antes e depois, sem grupo de controle. Outros fatores podem ter influenciado.", en: "The January to April comparison is before and after, without a control group. Other factors may have played a part." } },
          ],
        },
      ],
    },
  },
  { id: "aurelia", file: "aurelia.app", company: "Product design", year: "2026", isProtected: false, gated: false, coverContained: true, coverImage: AURELIA_COVER_IMAGE, thumb: AURELIA_THUMB,
    title: { pt: "Aurelia", en: "Aurelia" },
    desc: { pt: "Três direções de produto para um concierge de hotel de luxo que supervisiona agentes de IA.", en: "Three product directions for a luxury-hotel concierge who oversees AI agents." },
    cs: {
      eyebrow: { pt: "Desafio de product design · dezembro de 2026", en: "Product design home task · December 2026" },
      title: { pt: "Aurelia", en: "Aurelia" },
      subtitle: { pt: "Desenhando o momento humano num produto nativo de IA.", en: "Designing the human moment in an AI-native product." },
      meta: [
        { l: { pt: "Papel", en: "Role" }, v: { pt: "Product Designer (desafio individual)", en: "Product Designer (individual task)" } },
        { l: { pt: "Contexto", en: "Context" }, v: { pt: "Desafio de product design", en: "Product design home task" } },
        { l: { pt: "Entrega", en: "Deliverables" }, v: { pt: "3 direções de produto e protótipos navegáveis", en: "3 product directions and clickable prototypes" } },
        { l: { pt: "Plataforma", en: "Platform" }, v: { pt: "Web desktop, modos claro e escuro", en: "Desktop web, light and dark mode" } },
      ],
      sections: [
        {
          num: "01",
          title: { pt: "O desafio", en: "The brief" },
          body: {
            pt: [
              "A Aurelia é uma plataforma de concierge com IA para hotéis exclusivos. Os agentes de IA fazem reservas e falam com fornecedores. O concierge acompanha cerca de 40 hóspedes, entra quando é preciso julgamento humano e devolve o trabalho para a IA.",
              "No cenário do briefing, um casal VIP pede um passeio privado de barco no domingo, de preferência abaixo de €1.000. O barco está indisponível, e a IA encontra duas alternativas. O que ela não sabe, e o concierge lembra, é que o casal faz 10 anos de casamento nesse dia.",
            ],
            en: [
              "Aurelia is an AI-powered concierge platform for exclusive hotels. Its AI agents make bookings and coordinate with providers. The concierge looks after around 40 guests, steps in when human judgment is needed and hands the work back to the AI.",
              "In the brief's scenario, a VIP couple asks for a private boat trip on Sunday, ideally under €1,000. The boat is unavailable, and the AI finds two alternatives. What it doesn't know, and the concierge remembers, is that it's the couple's 10th wedding anniversary.",
            ],
          },
          items: [
            { title: { pt: "Opção A · passeio compartilhado · €700", en: "Option A · shared cruise · €700" }, desc: { pt: "Dentro do orçamento, mas não é privado.", en: "Within budget, but not private." } },
            { title: { pt: "Opção B · iate privado · €1.400", en: "Option B · private yacht · €1,400" }, desc: { pt: "É o que o casal prefere, mas fica €400 acima do teto.", en: "It's what the couple prefers, but €400 over budget." } },
          ],
        },
        {
          num: "02",
          title: { pt: "Três direções, as mesmas regras", en: "Three directions, the same rules" },
          body: {
            pt: ["Desenhei três direções de produto. Cada uma ganha dinheiro de um jeito: produtividade, consistência ou reservas premium. Antes de começar, fixei as regras que valem para todas."],
            en: ["I designed three product directions. Each one makes money in its own way: productivity, consistency or premium bookings. Before starting, I fixed the rules that hold for all of them."],
          },
          items: [
            { title: { pt: "Só o concierge envia", en: "Only the concierge sends" }, desc: { pt: "A Aurelia rascunha a mensagem, uma pessoa aprova e ainda tem 10 segundos para desfazer.", en: "Aurelia drafts the message, a person approves it and still has 10 seconds to undo." } },
            { title: { pt: "O hóspede decide", en: "The guest decides" }, desc: { pt: "Acima do orçamento, só com autorização explícita. A IA nunca usa verba do hotel.", en: "Anything over budget needs explicit authorisation. The AI never uses hotel funds." } },
          ],
        },
        {
          isDirection: true, anchor: "prototypes", num: "03", proto: 0, video: "aurelia-c1.mp4", poster: "aurelia-c1.jpg",
          title: { pt: "Direção 01 · Espaço de trabalho", en: "Direction 01 · Workspace" },
          line: { pt: "Veja todos os hóspedes e decida cada caso sem sair da tela.", en: "See every guest and decide each case without leaving the screen." },
          caption: { pt: "No vídeo: o concierge abre o barco, conta à Aurelia sobre o aniversário, revisa o rascunho e passa para o próximo hóspede.", en: "In the video: the concierge opens the boat, tells Aurelia about the anniversary, reviews the draft and moves to the next guest." },
          concept: {
            pt: "A fila de triagem fica ao lado do caso completo do hóspede. O concierge compara as opções, orienta a IA e envia a mensagem na mesma tela.",
            en: "The triage queue sits beside the guest's full case. The concierge compares options, briefs the AI and sends the message on the same screen.",
          },
          bestFor: { pt: "Equipes experientes de concierge, com alto volume, trabalhando numa mesa.", en: "Experienced, high-volume concierge teams working at a desk." },
          asks: { pt: ["Tela grande e equipe experiente.", "Conforto com informação densa."], en: ["A large screen and a seasoned team.", "Comfort with dense information."] },
        },
        {
          isDirection: true, num: "04", proto: 1, video: "aurelia-c2.mp4", poster: "aurelia-c2.jpg",
          title: { pt: "Direção 02 · Fluxo guiado", en: "Direction 02 · Guided flow" },
          line: { pt: "Concierges novos seguem os mesmos passos do seu melhor concierge, desde o primeiro dia.", en: "New concierges follow the same steps as your best one, from day one." },
          caption: { pt: "No vídeo: a fila do dia, a escolha do iate, a ocasião contada à Aurelia, o tom da mensagem e o envio com desfazer.", en: "In the video: the day's queue, choosing the yacht, telling Aurelia about the occasion, the message tone and sending with undo." },
          concept: {
            pt: "O dia abre numa fila curta de decisões, em ordem de prazo. Cada caso tem uma pergunta por tela, e as regras do hotel já estão nos passos.",
            en: "The day opens as a short queue of decisions, ordered by deadline. Each case has one question per screen, and the hotel's rules are built into the steps.",
          },
          bestFor: { pt: "Hotéis integrando equipe nova, com alta rotatividade ou decisões de alto risco.", en: "Hotels onboarding new staff, with high turnover or high-stakes decisions." },
          asks: { pt: ["Mais cliques para quem é experiente.", "Menos visão da carteira inteira durante um caso."], en: ["More clicks for experts.", "Less view of the wider workload during a case."] },
        },
        {
          isDirection: true, chosen: true, num: "05", proto: 2, video: "aurelia-c3.mp4", poster: "aurelia-c3.jpg",
          title: { pt: "Direção 03 · Conversas", en: "Direction 03 · Conversations" },
          line: { pt: "O conhecimento do seu concierge vira receita numa frase.", en: "Your concierge's knowledge becomes revenue in one sentence." },
          caption: { pt: "No vídeo: o concierge conta o aniversário numa frase, a Aurelia salva no perfil e escreve a mensagem; depois, a autonomia e o modo escuro.", en: "In the video: the concierge mentions the anniversary in one sentence, Aurelia saves it to the profile and writes the message; then autonomy settings and dark mode." },
          concept: {
            pt: "Cada hóspede é uma conversa com a Aurelia. Quando o concierge diz “eles fazem 10 anos no domingo”, a recomendação, a mensagem e o perfil do hóspede se atualizam. Um painel ao lado mantém à vista o próximo passo e os serviços.",
            en: "Each guest is a conversation with Aurelia. When the concierge says “it's their 10th anniversary on Sunday”, the recommendation, the message and the guest profile all update. A side panel keeps the next step and the services in view.",
          },
          bestFor: { pt: "Hotéis de luxo que competem por serviço pessoal e experiências premium.", en: "Luxury hotels competing on personal service and premium experiences." },
          asks: { pt: ["Um painel lateral para manter o estado à vista.", "Clareza nas respostas da IA, medida desde o primeiro dia."], en: ["A side panel to keep state visible.", "Clear AI wording, measured from day one."] },
        },
        {
          isCompare: true, num: "06",
          title: { pt: "Lado a lado: como as três direções se comparam", en: "Side by side: how the three directions compare" },
          heads: [{ pt: "01 · Espaço de trabalho", en: "01 · Workspace" }, { pt: "02 · Fluxo guiado", en: "02 · Guided flow" }, { pt: "03 · Conversas", en: "03 · Conversations" }],
          chosenCol: 2,
          rows: [
            [{ pt: "Feita para", en: "Best for" }, { pt: "Equipes experientes e alto volume", en: "High-volume, seasoned teams" }, { pt: "Equipes novas ou rotativas", en: "New or rotating teams" }, { pt: "Serviço pessoal e premium", en: "Personal, premium service" }],
            [{ pt: "Velocidade do concierge", en: "Concierge speed" }, { pt: "A mais rápida para especialistas", en: "Fastest for experts" }, { pt: "Constante, mais lenta para experientes", en: "Steady, slower for experts" }, { pt: "Rápida, uma frase para intervir", en: "Fast, one sentence to intervene" }],
            [{ pt: "Potencial de upsell", en: "Upsell potential" }, { pt: "Médio: opções lado a lado", en: "Medium: options side by side" }, { pt: "Baixo a médio: seguro, pelo manual", en: "Low to medium: safe, by the book" }, { pt: "Alto: ocasiões viram upgrades", en: "High: occasions become upgrades" }],
            [{ pt: "Principal alavanca de lucro", en: "Main profit lever" }, { pt: "Produtividade", en: "Productivity" }, { pt: "Menos erros, integração mais barata", en: "Fewer errors, cheaper onboarding" }, { pt: "Reservas premium e estadias de volta", en: "Premium bookings and repeat stays" }],
            [{ pt: "Métrica norte", en: "North-star metric" }, { pt: "Exceções no prazo por turno", en: "Exceptions in SLA per shift" }, { pt: "Casos resolvidos sem retrabalho", en: "Cases resolved without rework" }, { pt: "Exceções personalizadas convertidas", en: "Personalised exceptions converted" }],
            [{ pt: "Principal risco", en: "Main risk" }, { pt: "Denso, a IA parece ferramenta", en: "Dense, AI feels like a tool" }, { pt: "Lento para veteranos", en: "Slow for veterans" }, { pt: "Estado escondido no chat (resolvido pelo painel)", en: "State hidden in chat (solved by the panel)" }],
          ],
          note: { pt: "Avaliação minha, a confirmar num piloto.", en: "My own assessment, to be confirmed in a pilot." },
        },
        {
          num: "07",
          title: { pt: "Minha recomendação: comece por Conversas", en: "My recommendation: start with Conversations" },
          body: {
            pt: ["Ela transforma o que o concierge sabe em reservas premium. Num piloto, eu mediria primeiro quantos hóspedes aceitam a opção superior."],
            en: ["It turns what the concierge knows into premium bookings. In a pilot, I'd first measure how many guests accept the higher-tier option."],
          },
          findings: [
            { title: { pt: "Por quê", en: "Why" }, desc: { pt: "O briefing gira em torno do momento em que a IA precisa de uma pessoa. Em Conversas o concierge resolve isso numa frase, e essa frase pode virar uma reserva premium e um perfil mais completo para a próxima estadia.", en: "The brief centres on the moment the AI needs a person. In Conversations the concierge handles it in one sentence, and that sentence can become a premium booking and a richer profile for the next stay." }, verdict: { pt: "Decisão", en: "Decision" } },
            { title: { pt: "O trade-off que aceitei", en: "The trade-off I accepted" }, desc: { pt: "Menos densidade que o espaço de trabalho. O painel ao vivo fixa serviços, hold e próximo passo, então o estado nunca fica só nas mensagens.", en: "Less density than the workspace. The live panel keeps services, hold and next step pinned, so state never lives only in messages." }, verdict: { pt: "Trade-off", en: "Trade-off" } },
            { title: { pt: "Quando escolher outra", en: "When to choose another" }, desc: { pt: "O espaço de trabalho se a maior parte do trabalho for triagem de rotina em alto volume; o fluxo guiado se a rotatividade for alta ou um erro tiver risco jurídico ou financeiro.", en: "The workspace if most work is routine triage at high volume; the guided flow if turnover is high or one mistake carries legal or financial risk." }, verdict: { pt: "Alternativas", en: "Alternatives" } },
          ],
        },
      ],
    },
  },
  { id: "home-app-hotmart", file: "home-app.app", company: { pt: "Hotmart · estudo independente", en: "Hotmart · independent study" }, year: "2026", isProtected: false, gated: false, coverImage: HOMEAPP_IMGS.cover, coverImageMobile: HOMEAPP_IMGS.thumb, thumb: HOMEAPP_IMGS.thumb,
    title: { pt: "Home do app Hotmart", en: "Hotmart app home" },
    desc: { pt: "Uma home igual para todos. Neste estudo, ela muda conforme o que a pessoa já comprou.", en: "One home for everyone. In this study, it changes based on what the person already bought." },
    cs: {
      eyebrow: { pt: "Estudo de caso independente · home do app Hotmart · novembro de 2026", en: "Independent case study · Hotmart app home · November 2026" },
      title: { pt: "A home que faz o comprador voltar", en: "The home that brings buyers back" },
      subtitle: { pt: "Conteúdos para continuar, criadores para acompanhar e o próximo produto certo, físico ou digital, numa tela só.", en: "Content to resume, creators to follow and the right next product, physical or digital, on one screen." },
      meta: [
        { l: { pt: "Papel", en: "Role" }, v: { pt: "Product design end-to-end, estudo independente feito depois da minha saída da Hotmart", en: "End-to-end product design, an independent study done after I left Hotmart" } },
        { l: { pt: "Escopo", en: "Scope" }, v: { pt: "Home do app, visão do comprador", en: "App home, buyer view" } },
        { l: { pt: "Entrega", en: "Deliverables" }, v: { pt: "3 versões por estado de usuário, protótipo navegável, motion e métricas", en: "3 versions by user state, clickable prototype, motion and metrics" } },
        { l: { pt: "Plataforma", en: "Platform" }, v: { pt: "App mobile iOS e Android, modos claro e escuro", en: "iOS and Android mobile app, light and dark mode" } },
      ],
      sections: [
        {
          num: "01",
          title: { pt: "O desafio", en: "The challenge" },
          body: { pt: ["A aba Início mostra um banner para o Marketplace e logos. \"Continue de onde parou\" fica em outra aba, e quem tem um conteúdo só lê que não comprou nada."], en: ["The Home tab shows a banner for the Marketplace and logos. \"Continue where you left off\" lives in another tab, and someone with a single product reads that they haven't bought anything."] },
          role: { mine: [{ pt: "Fiz este estudo sozinha, depois de sair da Hotmart: problema, versões, protótipo, motion e métricas.", en: "I did this study on my own, after leaving Hotmart: problem, versions, prototype, motion, and metrics." }], team: [{ pt: "Sem time e sem dados de uso. As direções são hipóteses e não foram lançadas.", en: "No team and no usage data. The directions are hypotheses and were not launched." }] },
        },
        { isImage: true, src: HOMEAPP_IMGS.atual, zoomable: true, caption: { pt: "A home atual: aba Início e aba Produtos.", en: "The current home: Home tab and Products tab." } },
        {
          num: "02",
          title: { pt: "A aposta", en: "The bet" },
          body: { pt: ["O comprador volta quando encontra na home uma aula pela metade ou um post novo de quem acompanha."], en: ["Buyers come back when the home shows a half-finished lesson or a new post from someone they follow."] },
          stats: [
            { v: { pt: "60% a 70%", en: "60% to 70%" }, l: { pt: "de chance de vender para quem já é cliente", en: "chance of selling to an existing customer" }, d: { pt: "Cliente novo: 5% a 20%. Marketing Metrics", en: "New customer: 5% to 20%. Marketing Metrics" } },
            { v: { pt: "10% a 15%", en: "10% to 15%" }, l: { pt: "de conclusão média em cursos no próprio ritmo", en: "average completion of self-paced courses" }, d: { pt: "Kajabi, 2026", en: "Kajabi, 2026" } },
          ],
        },
        {
          num: "03",
          title: { pt: "As decisões", en: "The decisions" },
          body: { pt: [], en: [] },
          decisions: [
            { title: { pt: "Três homes, conforme o que a pessoa já comprou", en: "Three homes, based on what the person already bought" }, why: { pt: "Quem tem vários produtos, um só ou nenhum precisa de coisas diferentes. A home atual é a mesma para todos.", en: "People with several products, one, or none need different things. The current home is the same for everyone." } },
            { title: { pt: "O criador antes do produto", en: "The creator before the product" }, why: { pt: "O comprador escolhe pelo criador e costuma levar alguns dias para decidir. A home mantém o criador na tela nesse intervalo.", en: "Buyers choose by creator and usually take a few days to decide. The home keeps the creator on screen during that time." } },
            { title: { pt: "Medir aula assistida ou compra", en: "Measure lessons watched or purchases" }, why: { pt: "Um toque numa capa pode ser só curiosidade.", en: "A tap on a cover may be just curiosity." } },
          ],
        },
        {
          num: "04",
          title: { pt: "A solução", en: "The solution" },
          body: { pt: [], en: [] },
          items: [
            { title: { pt: "A · vários produtos", en: "A · several products" }, desc: { pt: "Stories dos criadores, retomada com prévia em vídeo e comunidades com resposta rápida. Métrica: estudar ou comprar de novo em até 7 dias.", en: "Creator stories, resume with video preview, and communities with quick replies. Metric: study or buy again within 7 days." } },
            { title: { pt: "B · um produto", en: "B · one product" }, desc: { pt: "Conteúdo em destaque, três primeiros passos e a comunidade do criador. Métrica: aula 2 concluída em até 7 dias.", en: "Featured content, three first steps, and the creator's community. Metric: lesson 2 completed within 7 days." } },
            { title: { pt: "C · sem produtos", en: "C · no products" }, desc: { pt: "Busca, interesses, criadores em alta e mais vendidos com preço. Métrica: primeira compra em até 14 dias.", en: "Search, interests, trending creators, and best sellers with prices. Metric: first purchase within 14 days." } },
          ],
        },
        { isVideo: true, loop: true, src: "home-nav.mp4", poster: "img-47.jpg", caption: { pt: "Versão A · vários produtos, em navegação: stories, retomada, comunidades com resposta rápida, Para você com preço e um story com produto. Gravado do protótipo.", en: "Version A · many products, in use: stories, resume, communities with quick replies, For you with prices and a story with a product. Recorded from the prototype." } },
        { isImage: true, src: HOMEAPP_IMGS.b, zoomable: true, caption: { pt: "Versão B · um produto: conteúdo em destaque, primeiros passos e a comunidade do criador.", en: "Version B · one product: featured content, first steps and the creator's community." } },
        { isImage: true, src: HOMEAPP_IMGS.c, zoomable: true, caption: { pt: "Versão C · sem produtos: busca, interesses, criadores em alta e mais vendidos com preço.", en: "Version C · no products: search, interests, trending creators and best sellers with prices." } },
        {
          num: "05",
          title: { pt: "Como eu testaria", en: "How I would test it" },
          body: { pt: [], en: [] },
          items: [
            { title: { pt: "Linha de base", en: "Baseline" }, desc: { pt: "Medir a home atual por 2 a 4 semanas.", en: "Measure the current home for 2 to 4 weeks." } },
            { title: { pt: "Estado C primeiro", en: "State C first" }, desc: { pt: "Não tem compra a perder e mostra o efeito em vendas mais cedo. Depois o B e, por último, o A.", en: "It has no purchase to lose and shows the effect on sales sooner. Then B and, last, A." } },
            { title: { pt: "Proteção", en: "Guardrails" }, desc: { pt: "Tempo até retomar a aula, reembolsos em 7 dias e carregamento.", en: "Time to resume a lesson, refunds within 7 days, and loading." } },
          ],
        },
        {
          isPrototypes: true,
          num: "06",
          title: { pt: "Navegue no protótipo", en: "Try the prototype" },
          body: {
            pt: ["O estudo completo tem o protótipo navegável das três versões dentro de um celular, nos modos claro e escuro, além dos oito efeitos de motion, a revisão de acessibilidade (WCAG 2.2 AA) e as regras de iOS e Android."],
            en: ["The full study has the clickable prototype of all three versions inside a phone, in light and dark mode, plus the eight motion effects, the accessibility review (WCAG 2.2 AA) and the iOS and Android rules."],
          },
          protos: [
            { i: HOMEAPP_CASE_URL, img: HOMEAPP_IMGS.thumb, name: { pt: "Home do app Hotmart · A, B e C", en: "Hotmart app home · A, B and C" }, line: { pt: "Role, arraste os stories, puxe para atualizar e abra um story.", en: "Scroll, drag the stories, pull to refresh and open a story." } },
          ],
        },
      ],
    },
  },
  { id: "homepage-creditas", big: { v: { pt: "+14,5%", en: "+14.5%" }, l: { pt: "de conversão para Auto", en: "conversion to Auto" } }, file: "portal-parceiro.app", company: "Creditas", year: "2024", isProtected: false, coverImage: HOMEPAGE_COVER_IMAGE, thumb: HOMEPAGE_THUMB,
    title: { pt: "Redesign da Homepage", en: "Homepage Redesign" },
    desc: { pt: "Cada área queria uma página diferente. A nova homepage converte e constrói marca ao mesmo tempo.", en: "Each team wanted a different page. The new homepage converts and builds the brand at the same time." },
    industry: { pt: "Financeiro · Crédito", en: "Financial · Credit" },
    service: { pt: "Design de produto", en: "Product design" },
    solution: { pt: "Redesign da Homepage", en: "Homepage Redesign" },
    cs: {
      eyebrow: { pt: "Case de Product Design · Creditas · 2024", en: "Product Design Case · Creditas · 2024" },
      title: { pt: "Redesign da Homepage", en: "Homepage Redesign" },
      subtitle: { pt: "Uma homepage que converte e constrói marca ao mesmo tempo.", en: "A homepage that converts and builds the brand at the same time." },
      meta: [
        { l: { pt: "Papel", en: "Role" }, v: { pt: "Staff Product Designer", en: "Staff Product Designer" } },
        { l: { pt: "Duração", en: "Timeline" }, v: { pt: "Abril a dezembro de 2024", en: "April to December 2024" } },
        { l: { pt: "Escopo", en: "Scope" }, v: { pt: "Redesign da homepage, do discovery à entrega", en: "Homepage redesign, from discovery to delivery" } },
        { l: { pt: "Colaboração", en: "Collaboration" }, v: { pt: "Marketing, engenharia e unidades de negócio", en: "Marketing, engineering, and business units" } },
      ],
      sections: [
        {
          num: "01",
          title: { pt: "O desafio", en: "The challenge" },
          body: { pt: ["A homepage é o primeiro lugar onde as pessoas descobrem o que a Creditas oferece. Com o rebranding feito com a agência Rebu, entre 2023 e 2024, tivemos a chance de repensar o que ela faz pela marca e pelo negócio."], en: ["The homepage is the first place where people discover what Creditas offers. The rebranding with the Rebu agency, between 2023 and 2024, gave us the chance to rethink what it does for the brand and the business."] },
          role: { mine: [{ pt: "Liderei o redesign do discovery à entrega.", en: "I led the redesign from discovery to delivery." }, { pt: "Redefini a arquitetura, prototipei e validei as telas.", en: "I redefined the architecture, prototyped, and validated the screens." }], team: [{ pt: "Marketing, engenharia e unidades de negócio, em todas as etapas.", en: "Marketing, engineering, and business units, at every stage." }] },
        },
        {
          num: "02",
          title: { pt: "O que eu descobri", en: "What I found" },
          body: { pt: ["Heatmaps de abril de 2024 e dados do Google Analytics mostraram que as pessoas gastavam mais tempo procurando informação do que explorando a marca.", "No benchmark, a maioria dos concorrentes já usava storytelling para explicar o produto com clareza."], en: ["Heatmaps from April 2024 and Google Analytics data showed that people spent more time looking for information than exploring the brand.", "In the benchmark, most competitors already used storytelling to explain the product clearly."] },
          stats: [
            { v: { pt: "9,2 mil", en: "9.2K" }, l: { pt: "cliques em \"Entrar\" no desktop", en: "desktop clicks on \"Log in\"" }, d: { pt: "Bem mais do que nas simulações de empréstimo", en: "Far more than on the loan simulations" } },
            { v: { pt: "13,2 mil", en: "13.2K" }, l: { pt: "cliques no menu no mobile", en: "mobile clicks on the menu" }, d: { pt: "O menu não resolvia a busca por informação", en: "The menu didn't help people find information" } },
          ],
        },
        { isImage: true, src: HOMEPAGE_HEATMAP_IMG, centered: true, width: 768, caption: { pt: "Heatmap da homepage da Creditas antes do redesign, em abril de 2024.", en: "Creditas homepage heatmap before the redesign, April 2024." } },
        {
          num: "03",
          title: { pt: "As decisões", en: "The decisions" },
          body: { pt: [], en: [] },
          decisions: [
            { title: { pt: "Manter marca e conteúdo educativo na página", en: "Keep brand and educational content on the page" }, why: { pt: "Cada unidade de negócio queria a página focada em converter para o próprio produto. Levei dados de navegação e referências de mercado para a liderança de cada uma.", en: "Each business unit wanted the page focused on converting for its own product. I took navigation data and market references to each unit's leadership." }, cost: { pt: "O alinhamento foi demorado, e entregamos no prazo.", en: "Alignment took time, and we delivered on schedule." } },
            { title: { pt: "Refazer a arquitetura junto com o visual", en: "Rework the architecture along with the visuals" }, why: { pt: "Só trocar a identidade manteria as pessoas perdidas na busca por informação.", en: "Changing only the identity would leave people lost while looking for information." } },
          ],
        },
        {
          num: "04",
          title: { pt: "A solução", en: "The solution" },
          body: { pt: ["Os produtos agora aparecem ao lado de conteúdo educativo e histórias de parceiros. O hero mostra histórias reais de clientes, e as microinterações levam a personalidade da marca para o desktop e o celular."], en: ["Products now appear next to educational content and partner stories. The hero shows real customer stories, and microinteractions bring the brand's personality to desktop and mobile."] },
        },
        { isVideo: true, src: HOMEPAGE_DEMO_VIDEO, caption: { pt: "A nova homepage em funcionamento.", en: "The new homepage in action." } },
        {
          num: "05",
          title: { pt: "O que aconteceu depois", en: "What happened next" },
          body: { pt: ["As páginas de produto que recebem visitas da homepage ganharam engajamento, e a conversão para Auto cresceu."], en: ["The product pages that get visits from the homepage gained engagement, and conversion to Auto grew."] },
          stats: [
            { v: "+37%", l: { pt: "de cliques na homepage", en: "homepage clicks" }, d: { pt: "De 453 para 623, em períodos equivalentes", en: "From 453 to 623, in equivalent periods" } },
            { v: { pt: "+14,5%", en: "+14.5%" }, l: { pt: "na conversão da homepage para Auto", en: "conversion from the homepage to Auto" }, d: { pt: "Novembro de 2024 a abril de 2025", en: "November 2024 to April 2025" } },
            { v: "+45%", l: { pt: "de engajamento com a landing page de Auto", en: "engagement with the Auto landing page" } },
            { v: "+111%", l: { pt: "de engajamento com a landing page de Home Equity", en: "engagement with the Home Equity landing page" } },
          ],
          items: [
            { title: { pt: "Aprendizado", en: "What I learned" }, desc: { pt: "Alinhar as áreas foi o maior desafio. Colocar negócio e experiência lado a lado em cada decisão ajudou na conversa.", en: "Aligning the teams was the biggest challenge. Putting business and experience side by side in each decision helped the conversation." } },
            { title: { pt: "Limite", en: "Limit" }, desc: { pt: "A taxa de rejeição subiu 3,8 p.p. e o tempo na página caiu 5%. Nossa leitura foi que as pessoas achavam mais rápido o que queriam, e falta confirmar isso com pesquisa.", en: "Bounce rate rose 3.8 p.p. and time on page fell 5%. Our read was that people found what they wanted faster, and research still needs to confirm it." } },
          ],
        },
      ],
    },
  },
  { id: "portal-parceiro", big: { v: "+23 p.p.", l: { pt: "de conversão de leads", en: "lead conversion" } }, file: "portal-parceiro-2.app", company: "Creditas", year: "2025", isProtected: false, coverImage: PARTNER2_COVER_IMAGE, coverVideo: PORTAL_DASHBOARD_VIDEO, coverVideoStart: "portal-capa-inicio.jpg", coverVideoStill: PORTAL_DASHBOARD_POSTER, thumb: PARTNER2_THUMB,
    title: { pt: "Portal do Parceiro", en: "Partner Portal" },
    desc: { pt: "O parceiro dependia do executivo para tudo. Encurtei o formulário e deixei o status da proposta à vista.", en: "Partners depended on executives for everything. I shortened the form and made proposal status visible." },
    industry: { pt: "Financeiro · Crédito", en: "Financial · Credit" },
    service: { pt: "Design de produto", en: "Product design" },
    solution: { pt: "Portal do Parceiro", en: "Partner Portal" },
    cs: {
      eyebrow: { pt: "Case de Product Design · Creditas · 2025", en: "Product Design Case · Creditas · 2025" },
      title: { pt: "Portal do Parceiro", en: "Partner Portal" },
      subtitle: { pt: "Um só lugar para hunters, executivos e parceiros aprenderem sobre os produtos e tocarem a operação.", en: "One place for hunters, executives, and partners to learn the products and run their operation." },
      meta: [
        { l: { pt: "Ano", en: "Year" }, v: { pt: "2025", en: "2025" } },
        { l: { pt: "Cliente", en: "Client" }, v: { pt: "Creditas", en: "Creditas" } },
        { l: { pt: "Categoria", en: "Category" }, v: { pt: "Portal do Parceiro", en: "Partner Portal" } },
        { l: { pt: "Duração", en: "Duration" }, v: { pt: "10 meses", en: "10 months" } },
      ],
      sections: [
        {
          num: "01",
          title: { pt: "O desafio", en: "The challenge" },
          body: { pt: ["As parcerias de Home Equity e Auto cresceram, e o onboarding continuava manual: cada executivo de conta treinava os próprios parceiros do seu jeito. As mesmas dúvidas voltavam o tempo todo, e simular e criar um lead travavam."], en: ["Home Equity and Auto partnerships were growing, and onboarding was still manual: each account executive trained their own partners in their own way. The same questions kept coming back, and simulating and creating a lead were getting stuck."] },
          role: { mine: [{ pt: "Conduzi o discovery de ponta a ponta: pesquisa, entrevistas e síntese.", en: "I led the discovery end to end: research, interviews, and synthesis." }, { pt: "Desenhei os fluxos, a arquitetura, as telas e o UI kit.", en: "I designed the flows, the architecture, the screens, and the UI kit." }, { pt: "Priorizei o que ia primeiro para desenvolvimento.", en: "I prioritized what went to development first." }], team: [{ pt: "Produto, Back-end, Vendas, Performance e Gestão de Parceiros.", en: "Product, Back-end, Sales, Performance, and Partner Management." }] },
        },
        { isVideo: true, src: PORTAL_DEMO_VIDEO, centered: true, width: 1280, loop: true, caption: { pt: "Protótipo do Portal, com partes do estudo que não foram lançadas.", en: "The Portal prototype, including parts of the study that were not launched." } },
        {
          num: "02",
          title: { pt: "O que eu descobri", en: "What I found" },
          body: { pt: ["Ouvi 5 executivos e 3 hunters, e 90 parceiros responderam à pesquisa. Todos apontaram a mesma causa: o suporte era fragmentado e dependia de pessoas. No Amplitude, vi queda nas simulações e na criação de leads de Home Equity."], en: ["I interviewed 5 executives and 3 hunters, and 90 partners answered the survey. All of them pointed to the same cause: support was fragmented and depended on people. In Amplitude, I saw a drop in Home Equity simulations and lead creation."] },
          items: [
            { title: { pt: "Onboarding sem padrão", en: "No standard onboarding" }, desc: { pt: "O material mudava de executivo para executivo e muitas vezes estava desatualizado.", en: "Materials changed from one executive to another and were often outdated." } },
            { title: { pt: "Status pouco visível", en: "Low status visibility" }, desc: { pt: "O parceiro não entendia as etapas, os documentos necessários nem os motivos de reprovação.", en: "Partners didn't understand the stages, the documents required, or the reasons for rejection." } },
            { title: { pt: "Abandono em passos críticos", en: "Drop-off in critical steps" }, desc: { pt: "Simulação e criação de lead perdiam gente, com impacto direto na receita.", en: "Simulation and lead creation were losing people, with a direct impact on revenue." } },
            { title: { pt: "Vontade de aprender sozinho", en: "Demand for self-learning" }, desc: { pt: "Executivos e parceiros pediram vídeos, guias e resumos de política.", en: "Executives and partners asked for videos, guides, and policy summaries." } },
          ],
        },
        { isImage: true, src: PARTNER_JOURNEY_IMG, centered: true, width: 1920, caption: { pt: "Jornada do parceiro em Home Equity, do primeiro contato comercial ao atendimento recorrente.", en: "The partner journey in Home Equity, from first commercial contact to ongoing support." } },
        {
          num: "03",
          title: { pt: "As decisões", en: "The decisions" },
          body: { pt: [], en: [] },
          decisions: [
            { title: { pt: "Priorizar o formulário e o acompanhamento da proposta", en: "Prioritize the form and proposal tracking" }, why: { pt: "O discovery apontou quatro frentes: autoaprendizagem, permissões, transparência da proposta e relatórios. Priorizei pelo impacto no negócio e pela necessidade do parceiro.", en: "The discovery pointed to four areas: self-learning, permissions, proposal transparency, and reports. I prioritized by business impact and partner needs." }, cost: { pt: "A nova dashboard e a listagem ficaram como estudo, e o onboarding personalizado, para os próximos passos.", en: "The new dashboard and the listing stayed as a study, and personalized onboarding was left for the next steps." } },
            { title: { pt: "Um formulário de uma página, com 19 campos em vez de 31", en: "A one-page form, with 19 fields instead of 31" }, why: { pt: "Criar um lead era um passo crítico, com abandono alto. Com os especialistas de produto e o back-end, identifiquei os campos que não eram necessários naquele momento para rodar a aprovação.", en: "Creating a lead was a critical step, with high drop-off. With the product specialists and back-end developers, I identified the fields that weren't needed at that point to run the approval." }, cost: { pt: "Os dados do cônjuge, que antes o executivo tratava manualmente, entraram no formulário de Home Equity: eles melhoram o lead e evitam retrabalho na análise de crédito.", en: "Spouse data, which executives used to handle manually, became part of the Home Equity form: it improves the lead and avoids rework in credit analysis." } },
            { title: { pt: "Um UI kit modular para o Portal", en: "A modular UI kit for the Portal" }, why: { pt: "Para que outros designers pudessem integrar seus produtos ao Portal com as mesmas peças e a mesma linguagem visual.", en: "So other designers could integrate their products into the Portal with the same parts and the same visual language." } },
          ],
        },
        {
          num: "04",
          title: { pt: "O que foi ao ar", en: "What shipped" },
          body: { pt: ["Lançamos a melhoria do formulário, com os dados do cônjuge em Home Equity, o envio de documentos e o acompanhamento da proposta."], en: ["We launched the improved form, with spouse data for Home Equity, document submission, and proposal tracking."] },
        },
        { isImage: true, src: { pt: "portal-antes-depois-pt.jpg", en: "portal-antes-depois-en.jpg" }, zoomable: true, caption: { pt: "Criação de proposta em Home Equity. Antes, três etapas, e os dados do cônjuge passavam pelo executivo. Depois, uma página só, com o cônjuge incluído, e a escolha do tipo de análise de crédito.", en: "Creating a Home Equity proposal. Before: three steps, with spouse data handled by the executive. After: a single page that includes the spouse, plus the choice of credit analysis type." } },
        { isImage: true, src: PORTAL_SCREENS.acompanhamento, zoomable: true, caption: { pt: "Proposta confirmada: o parceiro vê o próximo passo e o andamento de cada etapa.", en: "Proposal confirmed: the partner sees the next step and the progress of every stage." } },
        { isImage: true, src: PORTAL_SCREENS.documentos, zoomable: true, caption: { pt: "Envio de documentos: todos os arquivos de uma vez, e o parceiro escolhe o tipo de cada um.", en: "Document submission: all files at once, and the partner chooses the type of each one." } },
        {
          num: "05",
          title: { pt: "O estudo de plataformização", en: "The platform study" },
          body: { pt: ["Além do que foi ao ar, desenhei para onde o Portal poderia crescer: uma nova dashboard, a listagem de propostas e um UI kit. Essa parte ficou como estudo e não foi lançada."], en: ["Beyond what shipped, I designed where the Portal could go next: a new dashboard, the proposal listing, and a UI kit. This part remained a study and was not launched."] },
        },
        { isImage: true, src: PORTAL_SCREENS.lista, zoomable: true, caption: { pt: "Listagem de propostas em lista, com resumo e ação pendente na própria linha.", en: "Proposal listing as a list, with summary and pending action in the row itself." } },
        { isImage: true, src: PORTAL_SCREENS.kanban, zoomable: true, caption: { pt: "Listagem em grade: propostas por etapa, com as ações pendentes na primeira coluna.", en: "Listing as a board: proposals by stage, with pending actions in the first column." } },
        { isImage: true, src: PORTAL_SCREENS.estados, zoomable: true, caption: { pt: "Além do caminho ideal: dashboard ainda sem dados, arquivo que falha repetidas vezes e aviso antes de sair com a proposta incompleta.", en: "Beyond the ideal path: a dashboard with no data yet, a file that keeps failing, and a warning before leaving an unfinished proposal." } },
        { isImage: true, src: UI_KIT_IMGS.fundamentos, zoomable: true, caption: { pt: "Fundamentos do UI kit: cores por função, tipografia e ícones.", en: "UI kit foundations: colors by role, typography, and icons." } },
        { isImage: true, src: UI_KIT_IMGS.componentes, zoomable: true, caption: { pt: "Componentes e estados: campos, seleção, botões, envio de arquivo, tags de status, avisos, notificações e tabela.", en: "Components and states: fields, selection, buttons, file upload, status tags, toasts, notifications, and table." } },
        { isImage: true, src: UI_KIT_IMGS.padroes, zoomable: true, caption: { pt: "Padrões do Portal: navegação por papel, andamento da proposta, card de proposta e painéis de dados.", en: "Portal patterns: navigation by role, proposal progress, proposal card, and data panels." } },
        {
          num: "06",
          title: { pt: "O que aconteceu depois", en: "What happened next" },
          body: { pt: ["O ganho mais direto veio do formulário. O parceiro também passou a depender menos do executivo na operação."], en: ["The most direct gain came from the form. Partners also came to rely less on executives for daily operations."] },
          stats: [
            { v: "+23 p.p.", l: { pt: "de conversão no funil de lead", en: "in lead funnel conversion" }, d: { pt: "De 60,8% para 83,8%", en: "From 60.8% to 83.8%" } },
            { v: "−12", l: { pt: "campos no formulário", en: "fields in the form" }, d: { pt: "De 31 para 19", en: "From 31 to 19" } },
          ],
          items: [
            { title: { pt: "Próximos passos", en: "Next steps" }, desc: { pt: "Onboarding diferente para cada tipo de parceiro, relatórios mais flexíveis e mais clareza sobre os motivos de negativa.", en: "Different onboarding for each type of partner, more flexible reports, and more clarity on the reasons for rejection." } },
            { title: { pt: "Efeito no time", en: "Effect on the team" }, desc: { pt: "O discovery deu às áreas uma visão comum do parceiro e um roadmap de curto, médio e longo prazo.", en: "The discovery gave the teams a shared view of the partner and a short-, mid-, and long-term roadmap." } },
          ],
        },
      ],
    },
  },
  { id: "nav-saude", big: { v: { pt: "4,9", en: "4.9" }, l: { pt: "na App Store hoje", en: "on the App Store today" } }, file: "nav-saude.app", company: "Dasa", year: "2020", isProtected: false, coverImage: NAVSAUDE_COVER_IMAGE, thumb: NAVSAUDE_THUMB,
    title: { pt: "Nav Saúde", en: "Nav Saúde" },
    desc: { pt: "Muita gente não sabia qual vacina tomar. Da pesquisa ao MVP do agendamento, no ar até hoje.", en: "Many people didn't know which vaccine to take. From research to a scheduling MVP that is still live." },
    industry: { pt: "Saúde", en: "Health" },
    service: { pt: "Design de produto", en: "Product design" },
    solution: { pt: "Nav Saúde", en: "Nav Saúde" },
    cs: {
      eyebrow: { pt: "Case de Product Design · Dasa · 2020", en: "Product Design Case · Dasa · 2020" },
      title: { pt: "Nav Saúde", en: "Nav Saúde" },
      subtitle: { pt: "Agendamento e compra de vacinas na Dasa, da pesquisa ao MVP.", en: "Vaccine scheduling and purchasing at Dasa, from research to MVP." },
      meta: [
        { l: { pt: "Ano", en: "Year" }, v: { pt: "2020", en: "2020" } },
        { l: { pt: "Cliente", en: "Client" }, v: { pt: "Dasa", en: "Dasa" } },
        { l: { pt: "Categoria", en: "Category" }, v: { pt: "Plataforma e app de saúde", en: "Health platform & app" } },
      ],
      sections: [
        {
          num: "01",
          title: { pt: "O desafio", en: "The challenge" },
          body: { pt: ["A Dasa queria crescer em vacinação e ser reconhecida pela melhor experiência. Faltava entender do que as pessoas precisavam e decidir o que caberia em um MVP, em plena pandemia."], en: ["Dasa wanted to grow in vaccination and be recognized for the best experience. We still had to understand what people needed and decide what would fit in an MVP, in the middle of the pandemic."] },
          role: { mine: [{ pt: "Fui Staff Product Designer da concepção ao pós-lançamento.", en: "I was the Staff Product Designer from conception through post-launch." }, { pt: "Atuei na pesquisa, na definição do MVP e no desenho do fluxo de agendamento.", en: "I worked on the research, the MVP definition, and the design of the scheduling flow." }], team: [{ pt: "UX Research, PM e Tech Lead.", en: "UX Research, a PM, and a Tech Lead." }] },
        },
        { isImage: true, src: NAVSAUDE_SCREENS.vacinas, zoomable: true, caption: { pt: "Escolha das vacinas: convite na home, filtro por idade e mais de uma vacina no mesmo agendamento.", en: "Choosing vaccines: a prompt on the home screen, an age filter, and more than one vaccine in the same booking." } },
        { isImage: true, src: NAVSAUDE_SCREENS.unidade, zoomable: true, caption: { pt: "Unidade, data e horário: busca por endereço, preço por laboratório e horários de cada vacina.", en: "Unit, date, and time: address search, price per lab, and time slots for each vaccine." } },
        { isImage: true, src: NAVSAUDE_SCREENS.confirmacao, zoomable: true, caption: { pt: "Resumo, confirmação e o agendamento em destaque na home.", en: "Summary, confirmation, and the booking featured on the home screen." } },
        {
          num: "02",
          title: { pt: "O que a pesquisa mostrou", en: "What the research showed" },
          body: { pt: ["Conversamos com 6 pessoas que compraram vacinas e com os times de e-commerce e operação, e 6.500 pessoas responderam à pesquisa no Lavoisier e no Delboni. O que mais atrapalhava era não saber qual vacina tomar e encaixar na agenda."], en: ["We talked to 6 people who had bought vaccines and to the e-commerce and operations teams, and 6,500 people answered the survey at Lavoisier and Delboni. What got in the way most was not knowing which vaccine to take and fitting it into their schedule."] },
          stats: [
            { v: "45%", l: { pt: "querem clareza de quais vacinas tomar antes de comprar", en: "want to be clear on which vaccines to take before buying" } },
            { v: "25%", l: { pt: "garantem estar com a vacina em dia", en: "are sure their vaccines are up to date" } },
          ],
        },
        {
          isHeat: true,
          years: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020],
          rows: [
            ["Fortaleza", 74.98, 70.09, 91.78, 109.68, 60.79, 76.44, 94.60, 72.87, 53.92],
            ["Recife", 81.80, 64.54, 82.72, 98.60, 47.64, 83.00, 73.18, 62.38, 46.17],
            ["Salvador", 76.86, 69.61, 81.90, 97.97, 46.73, 74.45, 67.87, 64.10, 42.02],
            ["Rio de Janeiro", 73.42, 70.62, 84.49, 97.55, 47.54, 86.17, 76.10, 61.72, 48.35],
            ["São Paulo", 73.93, 72.69, 85.60, 95.42, 36.71, 69.46, 81.42, 73.80, 49.66],
            ["Curitiba", 72.05, 69.83, 80.61, 88.67, 47.19, 73.03, 77.36, 74.51, 51.70],
            ["Florianópolis", 75.77, 61.02, 79.51, 85.48, 52.00, 44.19, 47.63, 60.56, 26.73],
            ["Campo Grande", 84.44, 72.60, 83.31, 103.40, 61.09, 93.17, 108.18, 102.73, 54.52],
            ["Cuiabá", 74.40, 67.60, 84.43, 92.74, 51.10, 79.28, 66.00, 71.45, 52.31],
            ["Goiânia", 78.92, 70.00, 84.70, 88.19, 42.77, 67.88, 74.21, 59.70, 37.05],
            ["Brasília", 64.84, 85.83, 89.33, 71.55, 75.28, 74.89, 82.22, 78.13, 62.39],
            ["Total", 77.32, 73.29, 86.31, 95.07, 50.44, 72.93, 77.13, 71.92, 47.50],
          ],
          title: { pt: "Cobertura vacinal nas capitais, em %", en: "Vaccination coverage in state capitals, in %" },
          caption: { pt: "Em 2020, a cobertura caiu nas 11 capitais. No total, foi 34% menor que em 2019. Valores acima de 100% aparecem quando as doses aplicadas passam da população estimada.", en: "In 2020, coverage fell in all 11 capitals. Overall, it was 34% lower than in 2019. Values above 100% appear when the doses given exceed the estimated population." },
        },
        {
          isMatrix: true,
          heads: [{ pt: "Agendamento online (nós)", en: "Online scheduling (us)" }, "Beep", { pt: "E-commerce de vacinas", en: "Vaccine e-commerce" }, "Sabin", "Hermes Pardini", "isalab"],
          rows: [
            [{ pt: "Vacinação em casa", en: "At-home vaccination" }, ["yes"], ["yes"], ["part", { pt: "Em desenvolvimento", en: "In development" }], ["yes"], ["yes"], ["yes"]],
            [{ pt: "Vacinação no laboratório", en: "Vaccination at the lab" }, ["yes"], ["no"], ["yes"], ["yes"], ["yes"], ["no"]],
            [{ pt: "App e web", en: "App and web" }, ["no", { pt: "Só web", en: "Web only" }], ["yes"], ["no", { pt: "Só web", en: "Web only" }], ["no", { pt: "Só web", en: "Web only" }], ["no"], ["no", { pt: "Só web", en: "Web only" }]],
            [{ pt: "Calendário de vacinação", en: "Vaccination calendar" }, ["no"], ["yes", { pt: "Avisa se está em dia", en: "Tells you if you're up to date" }], ["no"], ["yes", { pt: "Em texto corrido", en: "As plain text" }], ["yes", { pt: "Cartilha para baixar", en: "Booklet to download" }], ["no"]],
            [{ pt: "Compra por categoria", en: "Purchase by category" }, ["no"], ["yes"], ["yes"], ["yes"], ["yes"], ["no"]],
            [{ pt: "Kit de vacinas", en: "Vaccine kits" }, ["part", { pt: "Combos pouco claros", en: "Unclear bundles" }], ["yes", { pt: "Pacotes por idade", en: "Packs by age" }], ["no"], ["no"], ["no"], ["no"]],
            [{ pt: "Escolha de data e horário", en: "Choice of date and time" }, ["yes"], ["yes"], ["part", { pt: "Só o dia", en: "Day only" }], ["no"], ["no"], ["yes"]],
            [{ pt: "Compra para outra pessoa", en: "Buying for someone else" }, ["no"], ["yes", { pt: "Cria outro perfil", en: "Creates another profile" }], ["yes"], ["no"], ["no"], ["no"]],
            [{ pt: "Pagamento online", en: "Online payment" }, ["no", { pt: "Só no local", en: "On site only" }], ["yes"], ["yes"], ["yes"], ["yes", { pt: "Ou no local", en: "Or on site" }], ["yes", { pt: "Ou na coleta", en: "Or at collection" }]],
          ],
          title: { pt: "O que cada player oferecia em 2020", en: "What each player offered in 2020" },
          caption: { pt: "O Beep cobria quase tudo. No nosso agendamento faltavam app, calendário, compra por categoria e compra para outra pessoa.", en: "Beep covered almost everything. Our scheduling lacked an app, a calendar, purchase by category, and buying for someone else." },
        },
        {
          num: "03",
          title: { pt: "As decisões", en: "The decisions" },
          body: { pt: ["Definimos dez features para o MVP. Estas três respondem direto à pesquisa."], en: ["We defined ten features for the MVP. These three answer the research directly."] },
          decisions: [
            { title: { pt: "Começar pela idade", en: "Start with age" }, why: { pt: "A vacina certa depende da idade, e muita gente não sabe que precisa se imunizar em todas as fases da vida.", en: "The right vaccine depends on age, and many people don't know they need immunization at every stage of life." } },
            { title: { pt: "Mais de uma vacina no mesmo agendamento", en: "More than one vaccine in the same booking" }, why: { pt: "Quem trabalha e tem filhos vive conciliando horários.", en: "People with jobs and children are always juggling schedules." } },
            { title: { pt: "Unidade, data e horário na mesma etapa", en: "Unit, date, and time in the same step" }, why: { pt: "As pessoas decidem por localização, data, horário e disponibilidade da vacina.", en: "People decide based on location, date, time, and vaccine availability." } },
          ],
        },
        {
          num: "04",
          title: { pt: "O que aconteceu depois", en: "What happened next" },
          body: { pt: ["O MVP foi lançado, e o aplicativo continua no ar. Marcar vacinas segue entre as funções."], en: ["The MVP launched, and the app is still live. Scheduling vaccines is still one of its features."] },
          stats: [
            { v: { pt: "4,9", en: "4.9" }, l: { pt: "é a nota do Nav Dasa na App Store do Brasil", en: "is Nav Dasa's rating on the Brazilian App Store" }, d: { pt: "De 0 a 5, em dezembro de 2026", en: "Out of 5, in December 2026" } },
            { v: { pt: "31 mil", en: "31K" }, l: { pt: "avaliações na App Store do Brasil", en: "ratings on the Brazilian App Store" }, d: { pt: "Em dezembro de 2026", en: "In December 2026" } },
          ],
          items: [
            { title: { pt: "Limite", en: "Limit" }, desc: { pt: "A nota é do aplicativo atual, que também reúne exames e consultas. Ela não mede só o agendamento de vacinas.", en: "The rating is for the current app, which also covers exams and appointments. It doesn't measure vaccine scheduling alone." } },
          ],
        },
      ],
    },
  },
  { id: "onboarding", hidden: true, file: "onboarding-pf.app", company: "Itaú", year: "2021", isProtected: true,
    title: { pt: "Onboarding digital PF", en: "Digital onboarding" },
    desc: { pt: "Redesenho do fluxo de abertura de conta para novos clientes.", en: "Redesign of the account-opening flow for new customers." },
    industry: { pt: "Financeiro · Bancos", en: "Financial · Banking" },
    service: { pt: "Redesenho de fluxo", en: "Flow redesign" },
    solution: { pt: "Onboarding digital", en: "Digital onboarding" } },
  { id: "neon-app", hidden: true, file: "app.neon", company: "Neon", year: "2020", isProtected: false,
    title: { pt: "App bancário mobile-first", en: "Mobile-first banking app" },
    desc: { pt: "Evolução da experiência principal do app, de ponta a ponta.", en: "End-to-end evolution of the app's core experience." },
    industry: { pt: "Financeiro · Banco digital", en: "Financial · Digital banking" },
    service: { pt: "Evolução de produto", en: "Product evolution" },
    solution: { pt: "App bancário", en: "Banking app" } },
  { id: "credito", hidden: true, file: "credito-consignado.app", company: "Creditas", year: "2019", isProtected: true,
    title: { pt: "Plataforma de crédito", en: "Credit platform" },
    desc: { pt: "Simulação e contratação de crédito consignado.", en: "Simulation and application flow for payroll loans." },
    industry: { pt: "Financeiro · Crédito", en: "Financial · Credit" },
    service: { pt: "Design de fluxo de crédito", en: "Credit flow design" },
    solution: { pt: "Plataforma de crédito", en: "Credit platform" } },
  { id: "saude", hidden: true, file: "portal-paciente.app", company: "Dasa", year: "2018", isProtected: false,
    title: { pt: "Portal do paciente", en: "Patient portal" },
    desc: { pt: "Acesso a exames e agendamentos em um único lugar.", en: "Exam results and scheduling, in a single place." },
    industry: { pt: "Saúde", en: "Health" },
    service: { pt: "Design de portal", en: "Portal design" },
    solution: { pt: "Portal do paciente", en: "Patient portal" } },
];

const logoSVGs = {
  itau: `<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" class="h-full w-auto"><path d="M218.676 10.574c-13.797.328-23.918.813-42.473 1.957-8.582.512-17.95 1.266-24.547 1.926-1.656.18-5.12.512-7.68.754-10.753 1.055-26.718 3.07-33.433 4.215-1.418.242-3.496.574-4.668.754-1.145.152-3.195.511-4.52.754-1.324.242-3.554.664-4.968.902-4.973.844-13.434 2.562-18.223 3.707-1.328.332-3.707.902-5.273 1.266-1.567.359-2.98.691-3.16.722-8.829 2.106-17.594 6.356-24.34 11.867C38.824 44.73 32.953 53.344 30 61.898c-.48 1.325-.965 2.68-1.113 3.012-.512 1.145-2.742 10.781-4.34 18.676-.238 1.324-.66 3.281-.902 4.367-.243 1.082-.57 2.98-.782 4.215-.183 1.234-.422 2.742-.574 3.312-.453 1.72-2.289 13.465-3.465 21.989-1.144 8.254-1.898 14.25-2.558 20.332-.332 2.98-.664 5.902-.723 6.476-.09.57-.363 3.493-.633 6.477-.242 2.98-.601 6.625-.785 8.133-.633 5.539-2.2 29.668-2.98 46.687-.602 12.617-.993 39.637-.782 54.367.211 18.372.66 34.79 1.082 40.512.153 2.317.453 7.2.633 10.844.18 3.644.422 8.312.574 10.39.692 10.422 1.235 17.258 1.504 19.426.153 1.328.512 4.852.754 7.801.242 2.953.602 6.477.754 7.832.18 1.356.512 4.277.75 6.508.754 7.137 1.328 11.805 1.809 14.91.242 1.656.664 4.488.902 6.324.875 6.625 1.898 13.07 3.012 18.977.242 1.324.633 3.555.906 4.969.512 3.011 1.687 9.007 2.531 12.8 2.89 13.286 4.156 17.258 7.559 23.797.933 1.805 2.137 3.914 2.68 4.668.511.754 1.265 1.836 1.656 2.41 1.718 2.559 6.629 7.559 9.34 9.489.449.328 1.324.96 1.894 1.414.606.48 1.176.843 1.328.843.121 0 .422.211.66.454 1.176 1.144 9.461 5.09 13.012 6.144.664.211 1.477.48 1.809.633.785.36 5.21 1.473 10.543 2.68 2.32.543 4.699 1.113 5.27 1.265 1.386.36 10.12 2.106 16.718 3.313 3.793.691 11.176 1.867 15.812 2.531 1.747.238 3.977.57 4.97.75 3.644.633 18.706 2.383 28.163 3.285 3.403.332 7.59.723 9.336.902 2.832.301 5.723.543 19.578 1.536 2.078.152 6.809.422 10.543.605 3.735.18 8.946.45 11.598.602 21.445 1.234 82.77 1.234 103.914 0 2.652-.18 7.863-.422 11.598-.602 6.414-.3 8.765-.453 18.824-1.207 12.89-.992 31.84-2.832 38.254-3.734 1.836-.27 5-.692 7.078-.965 7.68-.992 18.223-2.59 24.246-3.703 6.598-1.207 15.332-2.953 16.719-3.313.57-.152 2.949-.722 5.27-1.265 5.21-1.176 9.73-2.32 10.542-2.68a174.8 174.8 0 0 1 3.012-1.055c2.469-.812 10.664-4.699 11.355-5.363.211-.211.813-.66 1.325-.965 2.351-1.473 3.433-2.316 5.574-4.246 2.41-2.2 5.754-5.812 6.566-7.047.27-.422.993-1.445 1.594-2.258.633-.843 1.145-1.597 1.145-1.718 0-.122.484-.965 1.054-1.868.575-.902 1.266-2.23 1.54-2.953.3-.691.6-1.445.722-1.593.57-.754 2.68-6.75 3.582-10.153 1.418-5.27 4.066-17.71 5.031-23.586.242-1.504.512-2.918.602-3.16.273-.664 1.93-10.996 3.433-21.535.332-2.32.664-4.64.754-5.121.243-1.387 1.325-10.633 1.809-15.512.238-2.41.57-5.183.75-6.176.184-.996.512-4.246.754-7.23.242-2.98.574-6.656.723-8.133.18-1.504.453-4.937.632-7.68.18-2.742.453-6.113.602-7.53.183-1.415.512-6.626.754-11.595.273-4.972.574-11.086.754-13.554 1.355-21.899 1.355-79.368 0-101.957-.153-2.563-.422-7.59-.602-11.145-.183-3.555-.453-8.254-.605-10.394-.18-2.168-.57-7.5-.903-11.895-.332-4.398-.664-8.527-.754-9.187-.09-.665-.359-3.586-.601-6.477-.242-2.89-.512-5.602-.602-6.023-.09-.422-.422-3.196-.754-6.176-.78-7.2-1.746-15.149-1.957-16.082-.09-.422-.422-2.832-.754-5.305-1.476-11.262-4.214-26.957-6.566-37.648-.332-1.508-.871-3.946-1.203-5.422-.844-3.856-1.84-7.742-2.168-8.434-.152-.332-.422-1.144-.633-1.808-.664-2.227-4.008-9.668-4.851-10.844-.122-.18-1.082-1.594-2.11-3.16-2.137-3.223-7.617-8.946-10.902-11.356-6.504-4.789-13.735-8.043-23.07-10.332a440.932 440.932 0 0 1-4.82-1.207c-1.114-.328-3.345-.812-8.134-1.805a396.317 396.317 0 0 1-4.066-.875c-5.813-1.414-24.73-4.488-37.047-6.054-2.473-.301-4.91-.633-5.422-.75-.906-.184-5.273-.633-14.156-1.508-2.473-.242-5.875-.602-7.531-.754-1.656-.18-4.64-.45-6.625-.633-1.989-.148-5.242-.422-7.23-.57-6.747-.574-25.481-1.656-35.844-2.11-20.032-.874-57.02-1.144-79.97-.57ZM85.965 214.098c.18.148 1.055.422 1.926.632 1.629.391 3.918 1.446 5.632 2.59 1.356.903 4.551 4.336 5.18 5.543.305.602.633 1.145.723 1.235.094.09.363.691.605 1.355.211.66.48 1.356.633 1.504.39.574.844 4.156.844 6.809 0 2.59-.395 5.632-.906 6.746-1.625 3.734-2.41 4.968-4.457 7.14-1.899 1.957-2.68 2.559-5.27 3.825-2.11 1.054-3.617 1.597-4.82 1.714-.965.121-1.809.332-1.899.454-.21.363-6.746.363-6.746 0 0-.122-.754-.333-1.719-.454-.933-.117-2.105-.39-2.617-.601a30.998 30.998 0 0 0-1.988-.813c-.574-.21-1.117-.453-1.207-.543-.09-.12-.543-.39-1.055-.632-1.746-.872-5.36-4.88-6.414-7.079-.574-1.175-1.113-2.32-1.265-2.558-1.024-2.05-1.204-11.387-.243-13.555.274-.574.664-1.535.875-2.11.211-.57.453-1.113.543-1.202.09-.09.45-.696.782-1.356.574-1.117 4.156-4.972 4.668-4.972.12 0 .394-.211.605-.48.57-.634 3.492-2.048 5.27-2.5.843-.212 1.777-.513 2.109-.665.332-.148 1.144-.3 1.805-.39 1.777-.18 8.015.09 8.406.363Zm328.191 20.992v15.21h-58.433v-20.359l3.254-.515c7.199-1.113 11.687-1.867 11.957-2.047.18-.121 1.656-.36 3.312-.57 1.656-.211 3.164-.485 3.313-.606.183-.117 1.597-.39 3.164-.601 1.566-.18 3.613-.543 4.52-.782.902-.21 2.8-.543 4.214-.722 1.418-.184 2.832-.453 3.164-.575.332-.148 1.836-.421 3.313-.632 1.507-.18 3.191-.45 3.765-.633.57-.149 2.742-.57 4.82-.903 2.079-.332 4.79-.78 6.024-.992 1.234-.242 2.559-.422 2.95-.453l.663-.031Zm-249.398 13.433v18.043h30.12v26.809H164.73l.118 27.922c.093 30.09.03 28.613 1.66 32.316 1.234 2.864 4.726 5.785 7.738 6.508.512.121 1.086.36 1.328.543.57.45 12.77.45 13.313-.031.238-.18 1.324-.422 2.468-.543l2.02-.211v26.418l-.816.36c-.75.331-4.215.874-8.973 1.445-6.777.785-19.129.875-19.852.12-.18-.148-.66-.269-1.113-.269-1.176 0-6.055-.906-6.418-1.176-.18-.12-.992-.422-1.836-.601-.812-.211-1.625-.485-1.808-.602-.149-.152-.84-.422-1.504-.633-.664-.21-1.266-.484-1.356-.574-.09-.09-.633-.422-1.207-.754-2.5-1.324-3.25-1.804-4.578-2.922-.781-.632-1.504-1.171-1.656-1.171-.301-.032-2.59-2.532-4.395-4.82-1.386-1.778-3.437-5.18-4.129-6.93-.242-.57-.511-1.114-.601-1.204-.121-.09-.422-1.023-.723-2.109-.273-1.082-.633-2.227-.785-2.559-.148-.332-.512-1.687-.75-3.011a144.286 144.286 0 0 0-.816-3.766c-.211-.902-.36-11.508-.45-31.566l-.12-30.18h-17.442v-26.809h17.473v-30.363l2.046-.21c1.114-.118 2.168-.329 2.32-.45.18-.121 1.657-.39 3.313-.602 1.656-.21 3.164-.515 3.313-.632.18-.121 2.078-.454 4.218-.723 2.168-.305 4.067-.633 4.215-.754.18-.121 1.176-.332 2.258-.422a49.719 49.719 0 0 0 4.219-.691c3.223-.664 8.855-1.54 9.125-1.387.121.059.21 8.254.21 18.191Zm99.851 15.18c4.215.242 8.977.785 9.336 1.055.18.12.903.332 1.657.422 1.718.273 5.906 1.507 8.433 2.53 2.11.845 6.809 3.192 7.531 3.798.243.18.782.539 1.204.722.421.211 1.75 1.262 2.921 2.29 1.176 1.054 2.262 1.957 2.41 2.015.454.211 5.813 6.719 5.813 7.078 0 .09.274.575.606 1.024.632.906 3.312 6.117 3.312 6.449 0 .117.242.781.57 1.473.301.695.664 1.75.786 2.32.12.574.332 1.176.449 1.355.12.153.394 1.114.605 2.11.18.992.422 2.02.512 2.258.121.242.39 1.535.633 2.863.36 1.988.449 9.488.57 42.68l.121 40.3h-32.86l-.03-3.554c-.032-1.926-.122-4.727-.243-6.204l-.18-2.71-.874 1.203c-1.383 1.84-5.934 6.175-7.739 7.379-3.949 2.593-5 3.222-6.086 3.586-.664.18-1.535.543-1.957.78-.453.212-1.566.575-2.472.755-.903.21-1.805.484-1.957.601-1.535 1.145-20.512 1.117-21.989-.027-.148-.121-1.234-.39-2.41-.602-1.144-.21-2.5-.543-3.011-.785-.48-.21-1.778-.754-2.829-1.176a42.42 42.42 0 0 1-3.554-1.746 49.866 49.866 0 0 0-2.442-1.414c-1.265-.695-1.687-1.086-5.12-4.52-3.524-3.523-3.977-4.003-3.977-4.335 0-.121-.391-.785-.84-1.477-.485-.691-1.176-1.957-1.54-2.773-.359-.84-.843-1.836-1.054-2.258-.238-.422-.57-1.504-.781-2.41-.211-.903-.48-1.805-.602-1.957-.332-.422-.906-4.7-.906-6.567 0-.87-.148-1.746-.328-1.925-.363-.364-.274-1.567.66-8.829.18-1.414.453-2.71.574-2.859.121-.18.39-.965.57-1.777.391-1.567 1.208-3.614 2.051-5.153.27-.511.63-1.203.813-1.566.18-.39.422-.691.57-.691.121 0 .211-.18.211-.391 0-.332 3.313-4.64 3.887-5.031.12-.09.332-.39.422-.692.12-.332.48-.632.812-.722.332-.09.602-.274.602-.395 0-.3 5.062-4.277 6.777-5.27 1.234-.753 4.008-2.167 8.043-4.097.574-.3 6.203-2.106 8.676-2.8.902-.27 2.68-.634 3.914-.813 1.234-.211 2.41-.453 2.562-.57.18-.122 1.985-.395 4.067-.575 2.078-.18 4.637-.48 5.722-.633 4.278-.632 19.305-.511 20.903.153.543.238.57.12.36-2.442-.118-1.476-.329-2.742-.45-2.832-.152-.09-.332-.66-.453-1.265-.211-1.114-1.356-3.551-2.438-5.211-.695-1.051-3.617-4.067-3.949-4.067-.117 0-.629-.3-1.144-.691-1.325-.965-3.461-1.926-4.758-2.168-.633-.121-1.145-.332-1.145-.453 0-1.324-19.457-1.535-25.3-.239-.754.149-2.5.48-3.915.723-1.418.238-2.832.57-3.164.723-.332.148-1.414.422-2.41.601-.992.18-2.078.453-2.41.602-.332.152-1.535.484-2.68.754-1.144.27-2.23.57-2.41.722-.18.122-.992.422-1.836.633-.812.211-1.656.512-1.808.633-.18.121-.993.39-1.809.602-.84.18-2.016.601-2.617.902-.633.332-1.207.574-1.297.574-.09 0-.152-6.297-.152-13.976 0-10.875.093-14.036.394-14.278.211-.18 1.055-.48 1.867-.691.844-.18 1.657-.453 1.805-.574.184-.121 1.176-.48 2.262-.754 1.082-.301 2.105-.63 2.258-.75.18-.153 1.113-.395 2.078-.602.996-.21 2.02-.484 2.258-.633.273-.12 1.507-.453 2.742-.722a58.95 58.95 0 0 0 2.863-.633c.328-.094 2.016-.363 3.762-.606 1.75-.238 3.586-.57 4.066-.722 1.75-.54 17.531-1.535 21.086-1.324.992.058 3.164.18 4.82.27ZM98.492 326.508v59.937H63.254V266.566h35.238Zm266.266-22.594c0 35.664.152 42.563.875 43.527.148.149.332.75.453 1.325.422 2.257 2.379 5.543 4.605 7.77 1.176 1.206 2.5 2.26 2.922 2.378.453.094.785.274.785.395 0 .117 1.055.539 2.348.96 1.93.606 2.953.723 5.965.723 2.11 0 3.945-.148 4.367-.328.39-.21 1.324-.512 2.078-.723.754-.21 2.11-.843 3.012-1.449 1.687-1.082 4.82-3.972 4.82-4.457 0-.148.422-.812.903-1.445.511-.664.906-1.324.906-1.504 0-.184.27-.816.57-1.418.332-.602.692-1.625.813-2.258.09-.664.3-1.324.453-1.476.754-.965.875-7.047.875-42.38v-36.988h35.238v119.88H420.06c-13.04 0-16.778-.09-16.957-.391-.122-.18-.27-3.043-.332-6.325-.06-3.253-.211-5.933-.329-5.933-.12 0-.484.36-.843.812-1.688 2.29-4.34 4.88-8.496 8.313-.602.48-1.836 1.144-4.547 2.469-1.235.601-2.59 1.296-3.012 1.507-.422.211-1.566.543-2.563.754-.992.211-1.867.48-1.957.602-.3.45-5.632.902-10.902.902-5.18 0-9.398-.36-10.633-.875-.332-.148-1.476-.511-2.562-.781-1.082-.27-2.078-.633-2.258-.754-.148-.121-.871-.422-1.566-.633-.723-.18-1.293-.449-1.293-.57 0-.121-.543-.39-1.207-.602-.66-.21-1.204-.484-1.204-.605 0-.117-.332-.36-.722-.54-2.59-1.175-8.465-6.687-10.934-10.241-1.508-2.168-3.828-6.508-4.308-8.102-.18-.633-.543-1.566-.754-2.05-.211-.512-.57-1.594-.754-2.41-.18-.84-.45-1.716-.602-2.016-.148-.274-.422-1.688-.601-3.164-.18-1.446-.512-2.922-.692-3.254-.273-.45-.394-11.204-.453-43.313l-.09-42.68h35.27Zm0 0" style="stroke:none;fill-rule:nonzero;fill:#FF6200;fill-opacity:1"/><path d="M260.691 333.164c-1.472.149-2.98.39-3.312.54-.332.183-1.414.452-2.41.663-.961.18-2.258.543-2.86.813-4.52 1.957-6.718 3.254-8.222 4.82-1.446 1.508-2.895 4.309-3.133 6.055-.063.601-.274 1.386-.453 1.715-.332.695-.211 2.832.332 5.632.601 3.043 3.012 6.75 5.148 7.864 3.797 1.957 4.52 2.257 6.63 2.59 3.792.57 11.023.242 12.589-.602.27-.152 1.387-.664 2.469-1.145 1.086-.511 2.5-1.328 3.164-1.84.664-.511 1.414-1.113 1.687-1.324 1.715-1.293 4.88-6.535 5.301-8.703.09-.543.332-1.176.512-1.418.21-.27.36-3.043.422-8.012l.12-7.59-1.628-.179c-2.2-.273-13.04-.18-16.356.121Zm0 0" style="stroke:none;fill-rule:nonzero;fill:#FF6200;fill-opacity:1"/></svg>`,
  bradesco: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 123 23.1" class="h-full w-auto"><title>logosAtivo 23</title><path d="M34.6,9.8a6.2,6.2,0,0,0-2.6.6V4.1a11.8,11.8,0,0,0-2.9,1.6A1.6,1.6,0,0,0,28.5,7V22.4a13.9,13.9,0,0,0,4.6.7c4.6,0,7.2-2.8,7.2-6.8S38.5,9.8,34.6,9.8ZM33.3,20.3a3.2,3.2,0,0,1-1.3-.2v-7a5.4,5.4,0,0,1,2-.4c1.8,0,2.7,1.2,2.7,3.5S35.6,20.3,33.3,20.3ZM11.6,16.4l-1.4.8c-.2.1-.2.2-.2.4v5.1c0,.2.1.3.2.3h1.4V16.4ZM49.2,9.9a4.2,4.2,0,0,0-3.5,1.8,12.4,12.4,0,0,0-.4-1.6l-1.4-.2-1.4.2V22.8a4.4,4.4,0,0,0,1.7.2l1.8-.2V16.6c0-2.5,1.3-3.8,3-3.8h1.2a8.8,8.8,0,0,0,0-2.8Zm-35,5-1.8,1h-.1v6.9h2a.4.4,0,0,0,.4-.4V15.2A.3.3,0,0,0,14.2,14.9Zm-2.8-10A22.5,22.5,0,0,0,7,5.3a8.2,8.2,0,0,1,6.6-3.2A9,9,0,0,1,19,3.9c.2.2.4.3.6.1a.4.4,0,0,0,0-.6A9.3,9.3,0,0,0,12.2,0,9.5,9.5,0,0,0,3.5,6.1L.3,7.4q-.4.3-.3.6a.4.4,0,0,0,.6.2,18.3,18.3,0,0,1,2.5-.6A6.1,6.1,0,0,0,3,9a9.3,9.3,0,0,0,4.3,8c.2.1.5.1.6-.1s.1-.4-.1-.6a7.9,7.9,0,0,1-2.6-6,6.4,6.4,0,0,1,.7-3.1L8.7,7c6.8,0,12.6,2.3,12.6,5.2s-1.9,3-4.2,4c-.5.2-.5.4-.5.6s.3.3.6.2c4-1.2,6.9-3.4,6.9-5.9S18.5,4.9,11.4,4.9ZM71.3,7v3l-1.8-.2c-3.9,0-6.5,2.6-6.5,6.8s2.5,6.5,6.5,6.5a15.1,15.1,0,0,0,5.3-.8V4.1a11.8,11.8,0,0,0-2.9,1.6A1.4,1.4,0,0,0,71.3,7Zm0,13.1a4.1,4.1,0,0,1-1.5.2c-2.3,0-3.2-1.5-3.2-3.7s.9-4,3.2-4l1.5.2Zm35.8.2c-1.7,0-2.9-1.4-2.9-3.8s1-3.8,2.9-3.8a5.9,5.9,0,0,1,2.3.4,6,6,0,0,1,1.2-2.4,7.5,7.5,0,0,0-3.9-.9c-3.9,0-6.1,2.7-6.1,6.7s2.3,6.6,6.2,6.6a8,8,0,0,0,3.9-.8,9.7,9.7,0,0,1-1.4-2.5A4.7,4.7,0,0,1,107.1,20.3ZM55.7,9.8a15.3,15.3,0,0,0-3.8.4,6.6,6.6,0,0,0,0,2.8,10.6,10.6,0,0,1,3.2-.4c1.8,0,2.7.7,2.7,2.2V15l-1.7-.2c-2.9,0-5.5,1.1-5.5,4s2.3,4.3,5.7,4.3a19.9,19.9,0,0,0,4.8-.7V15.1C61.1,11.6,59.2,9.9,55.7,9.8Zm2.1,10.5H56.3c-1.6,0-2.5-.5-2.5-1.6s.9-1.6,2.5-1.6h1.5ZM116.9,9.8c-3.9,0-6.1,2.7-6.1,6.7s2.3,6.6,6.1,6.6,6.1-2.6,6.1-6.6S120.8,9.8,116.9,9.8Zm0,10.5c-2,0-2.5-1.6-2.5-3.8s.5-3.9,2.5-3.9,2.6,1.6,2.6,3.9S118.8,20.3,116.9,20.3ZM82.8,9.8c-3.7,0-6,2.5-6,6.7s2.4,6.6,6.6,6.6a9.9,9.9,0,0,0,4-.7,6.2,6.2,0,0,0,0-2.7,11.8,11.8,0,0,1-3.6.6c-2,0-3.3-.8-3.6-2.8h7.9a9.9,9.9,0,0,0,.2-1.8C88.3,11.9,86.1,9.8,82.8,9.8Zm-2.6,5.1a2.5,2.5,0,0,1,2.6-2.4c1.6,0,2.2,1,2.2,2.4Zm16.1.4-1.5-.6c-.8-.4-1.2-.6-1.2-1.2s.7-1,1.6-1a11,11,0,0,1,3.3.6,5.7,5.7,0,0,0,0-2.6,8.3,8.3,0,0,0-3.8-.7C92,9.8,90,11.2,90,13.4s.8,3,3.2,4l1.1.4c1,.4,1.3.7,1.3,1.4s-1,1.1-1.8,1.1a9.9,9.9,0,0,1-3.8-.7,4.2,4.2,0,0,0,0,2.7,9.4,9.4,0,0,0,4.3.8c2.7,0,4.9-1.4,4.9-3.9S98.3,16.1,96.3,15.3Z" fill="#E5173F"/></svg> `,
  neon: `<svg viewBox="0 0 72 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-auto"><path d="M70.3337 7.71989L69.8752 8.63971C68.6252 11.1997 67.8338 10.9799 68 9.97944L68.9793 4.29985C69.4795 1.41976 68.8337 0 67.1046 0C64.5007 0 61.8546 3.5198 59.438 8.69947L59.1045 9.39948L59.7709 4.29985C60.1461 1.33973 59.5625 0 57.9585 0C55.9171 0 53.4794 2.10004 51.917 5.63958C51.1878 2.25956 48.2294 0 44.3961 0C40.3755 0 37.1669 2.43991 35.6879 5.85994L35.3339 6.68C33.7088 10.4196 30.7925 11.92 28.5216 11.92C26.8964 11.92 25.6881 11.2803 25.4175 9.48006C32.1464 9.18021 34.7298 6.88009 34.7298 4.12005C34.7298 1.89996 32.959 0 29.313 0C25.667 0 22.3962 1.85994 20.3964 5.97999L19.3132 8.21982C18.459 9.97999 17.8759 10.6597 17.5008 10.6597C17.209 10.6597 17.1051 10.4799 17.209 9.85994L18.1672 4.3004C18.6674 1.42031 18.0216 0.000548706 16.2919 0.000548706C13.688 0.000548706 11.0419 3.52035 8.62534 8.70002L8.29186 9.40003L8.95824 4.3004C9.33341 1.34028 8.74982 0.000548706 7.14581 0.000548706C4.83316 0.000548706 2.04199 2.76059 0.39572 7.24024L0 8.32013H1.66682L2.10423 7.42003C3.22915 5.15993 3.70824 5.34028 3.60431 6.34014L2.76319 11.7002C2.26297 14.5802 2.9088 16 4.63844 16C7.38336 16 9.00507 11.3855 11.6255 7.34055C12.0212 6.76058 12.3336 6.90037 12.2502 7.38057L11.3959 12.3404C11.0208 14.5205 11.8334 16 13.9998 16C15.9579 16 17.9999 14.1603 19.9373 10.2201C20.5209 13.6001 23.3955 16 27.2705 16C31.1454 16 34.0205 13.1199 35.2288 9.97999C35.8535 13.5201 39.041 16 42.9371 16C46.4786 16 50.0201 13.8199 51.4996 10.2601L52.6874 7.42003C53.6455 5.11991 54.5209 5.34028 54.4164 6.34014L53.5753 11.7002C53.0751 14.5802 53.7209 16 55.4505 16C58.1955 16 59.8172 11.3855 62.4376 7.34055C62.8333 6.76058 63.1457 6.90037 63.0629 7.38057L62.2086 12.3404C61.8335 14.5205 62.6672 16 64.6669 16C67.5837 16 70.042 12.66 71.7082 8.46046L72 7.72043H70.3332L70.3337 7.71989ZM28.855 3.44032C29.6048 3.44032 29.9383 3.8202 29.9383 4.4802C29.9383 5.40003 29.2925 6.86035 25.4386 7.54008C25.8138 5.08044 27.3761 3.44032 28.855 3.44032ZM42.876 12.3399C41.5843 12.3399 40.7301 11.26 40.7301 9.52008C40.7301 7.5801 41.8761 3.66013 44.4595 3.66013C45.7511 3.66013 46.6054 4.74003 46.6054 6.47992C46.6054 8.4199 45.4593 12.3399 42.876 12.3399Z" fill="url(#paint0_linear_261_35051)"/><defs><linearGradient id="paint0_linear_261_35051" x1="0.00171308" y1="8" x2="72" y2="8" gradientUnits="userSpaceOnUse"><stop stop-color="#008FFF"/><stop offset="1" stop-color="#00FFF2"/></linearGradient></defs></svg> `,
  dasa: `<svg version="1.2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1540 415" class="h-full w-auto"><path fill-rule="evenodd" class="a" d="m271.5 26.1q46.8 25.3 70.6 71.7 23.8 46.5 23.8 109.7c0 42.2-7.9 78.8-23.8 109.8-15.9 30.9-39.4 54.9-70.6 71.7q-46.7 25.2-113 25.2h-158v-413.4h158q66.3 0 113 25.3zm-20 285.1q33.1-35.7 33.1-103.7 0-67.9-33.1-103.6-33.1-35.7-94.2-35.7h-78.4v278.7h78.4q61.1 0 94.2-35.7zm356.5-310.4h158v413.5h-158q-66.3 0-113.1-25.3c-31.1-16.9-54.6-40.7-70.6-71.7-15.8-31-23.8-67.6-23.8-109.8 0-42.2 8-78.7 23.8-109.7 16-31 39.5-54.9 70.6-71.7q46.8-25.3 113.1-25.3zm1.1 346.1h78.5v-278.7h-78.5q-61 0-94.1 35.7c-22.1 23.8-33.1 58.3-33.1 103.6 0 45.3 11 79.9 33.1 103.7q33.1 35.7 94.1 35.7zm772.7-346.1h158v413.5h-158q-66.2 0-113-25.3c-31.2-16.9-54.7-40.7-70.6-71.7-15.9-31-23.9-67.6-23.9-109.8 0-42.2 8-78.7 23.9-109.7 15.9-31 39.4-54.9 70.6-71.7q46.8-25.3 113-25.3zm1.1 346.1h78.5v-278.7h-78.5q-61 0-94.1 35.7c-22.1 23.8-33.1 58.3-33.1 103.6 0 45.3 11 79.9 33.1 103.7q33.1 35.7 94.1 35.7zm-449.1 42.1c-31.2 16.8-68.8 25.3-113 25.3h-16v-67.4h14.8q61.1 0 94.2-35.7 33.1-35.7 33.1-103.7c0-42.1 7.9-78.7 23.8-109.7 15.9-31 39.4-54.9 70.6-71.7 31.2-16.9 68.8-25.3 113-25.3h16v67.4h-14.8q-61 0-94.2 35.7c-22 23.8-33.1 58.4-33.1 103.6q0 63.3-23.8 109.8-23.8 46.5-70.6 71.7z"/></svg>`,
  creditas: `<svg viewBox="0 0 241 51" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-auto"><path d="M38.6838 50.7568H12.2901C5.50258 50.7568 0 45.28 0 38.5183V12.2384C0 5.48189 5.50258 0 12.2901 0H38.6838C45.4713 0 50.9739 5.47671 50.9739 12.2384V38.5183C50.9739 45.2749 45.4713 50.7568 38.6838 50.7568Z" fill="#8EDB00"/><path d="M15.8601 26.7358C15.8601 26.7358 16.3524 35.6892 23.0518 38.9742C25.5544 40.2022 27.4922 40.6996 29.6373 40.6996C33.3523 40.6996 35.9067 39.798 37.886 38.399C40.658 36.4457 41.7978 33.798 41.7978 33.798L36.3678 33.2591C36.3678 33.2591 33.5958 37.3317 28.1503 37.4094C17.2591 37.5752 15.855 26.7306 15.855 26.7306" fill="#292929"/><path d="M15.9149 23.3319C15.9149 23.3319 16.4071 14.3784 23.1065 11.0934C25.6091 9.86546 27.5469 9.36804 29.692 9.36804C33.407 9.36804 35.9614 10.2696 37.9407 11.6686C40.7127 13.622 41.8526 16.2696 41.8526 16.2696L36.4225 16.8085C36.4225 16.8085 33.6505 12.7359 28.2049 12.6582C17.3138 12.4924 15.9097 23.337 15.9097 23.337" fill="#292929"/><path d="M11.6301 26.14C11.485 22.3628 12.4125 19.0416 13.5265 16.5234C17.1586 8.30575 25.4902 6.65808 25.4902 6.65808C25.4902 6.65808 21.6145 7.0674 17.5679 9.0415C13.0187 11.2643 8.61976 15.798 7.57832 22.6892C7.43842 23.6271 7.34515 25.2696 7.41251 26.3059C7.66121 30.0054 8.89957 33.1349 10.7959 35.679C13.1897 38.8862 15.8322 40.7722 18.1482 41.9277C21.1171 43.4044 25.3244 43.8189 25.3244 43.8189C25.3244 43.8189 17.2363 42.0935 13.6923 34.3681C12.6975 32.1971 11.7493 29.2851 11.6301 26.1452" fill="#292929"/><path d="M221.716 32.052C222.566 35.907 225.436 37.8396 230.234 37.8396C234.405 37.8396 235.923 36.2075 235.923 34.4044C235.923 32.8551 235.12 31.6064 229.783 30.8448C221.307 29.6789 218.348 27.6582 218.348 23.6685C218.348 19.4095 222.472 16.5856 228.705 16.5856C233.944 16.5856 238.177 19.7152 239.617 24.166L235.477 25.1711C233.902 21.9224 231.187 20.4405 228.172 20.2955C224.819 20.1348 222.985 21.5235 223.104 23.5027C223.187 24.9017 224.146 26.28 230.146 27.0364C238.804 28.1297 240.41 31.8033 240.41 34.4095C240.41 37.3267 237.685 41.7049 230.234 41.7049C223.327 41.7049 218.213 38.2541 217.41 33.0054L221.716 32.0624V32.052Z" fill="#292929"/><path d="M210.583 32.5443C210.583 35.28 206.992 37.6583 202.961 37.6583C199.417 37.6583 197.847 36.6686 197.847 34.4717C197.847 32.4976 199.733 31.4199 204.573 30.5702C208.34 29.8966 209.91 29.2696 210.495 28.1919H210.583V32.5443ZM204.749 16.5804C201.744 16.5804 199.189 17.3421 197.127 18.824C195.283 20.1193 194.091 21.824 193.521 23.881L197.847 25.1712C198.697 22.2748 201.246 20.5287 204.79 20.5287C208.065 20.5287 210.215 21.8292 210.215 23.8499C210.215 25.4665 208.599 26.3162 203.759 27.0779C196.226 28.1971 193.309 30.3525 193.309 34.6116C193.309 38.8707 196.671 41.6946 202.096 41.6946C205.816 41.6946 209.091 40.3474 210.661 38.1505H210.749V41.021H215.101V24.8292C215.101 19.7618 211.065 16.5753 204.744 16.5753" fill="#292929"/><path d="M188.251 17.2539H191.929V21.2021H184.308C184.308 19.0208 186.074 17.2539 188.256 17.2539M184.302 21.197V34.7411C184.302 36.3525 184.883 36.8499 186.857 36.8499H190.805V41.0209H186.634C181.655 41.0209 179.681 39.1815 179.681 34.8343V11.6943H184.302V21.2021V21.197Z" fill="#292929"/><path d="M170.901 17.254H175.523V41.021H170.901V17.254ZM173.01 8.28504H173.233C174.57 8.28504 175.652 9.36796 175.652 10.7048C175.652 12.0415 174.57 13.1244 173.233 13.1244H173.01C171.673 13.1244 170.59 12.0415 170.59 10.7048C170.59 9.36796 171.673 8.28504 173.01 8.28504Z" fill="#292929"/><path d="M162.118 27.5235C162.118 23.7566 158.439 20.6634 153.864 20.6634C148.843 20.6634 145.48 24.0727 145.48 29.1401C145.48 34.2075 148.796 37.6168 154.045 37.6168C158.527 37.6168 162.118 34.5235 162.118 30.7567V27.5287V27.5235ZM153.418 16.5804C157.004 16.5804 160.102 17.7462 162.03 19.855H162.118V8.28504H166.734V41.0262H162.382V38.337H162.294C160.454 40.4925 157.268 41.6997 153.636 41.6997C146.237 41.6997 140.854 36.4096 140.854 29.1453C140.854 21.881 146.278 16.5856 153.413 16.5856" fill="#292929"/><path d="M125.731 20.456C129.855 20.456 133.353 23.3732 133.622 27.14H117.7C117.969 23.3732 121.285 20.456 125.726 20.456M133.011 34.5597C131.073 36.6893 128.689 37.767 125.866 37.767C123.534 37.767 121.606 37.0934 120.037 35.7929C118.467 34.4924 117.658 32.7877 117.617 30.6789H138.244V29.1089C138.244 21.9327 132.954 16.5545 125.684 16.5545C118.415 16.5545 112.995 21.7099 112.995 29.2022C112.995 36.6945 118.062 41.6686 125.866 41.6686C130.881 41.6686 134.731 39.7463 137.378 35.8603L133.016 34.5597H133.011Z" fill="#292929"/><path d="M111.391 16.5545C107.805 16.5545 105.085 17.7669 103.189 19.8705L103.178 19.5182V17.2332H98.8262V41.0002H103.448V27.9483C103.448 26.0934 103.764 25.2695 104.132 24.5493C105.375 22.1193 108.085 20.456 111.438 20.456C111.805 20.456 112.168 20.4819 112.52 20.5234L113.303 16.684C112.681 16.6011 112.044 16.5545 111.391 16.5545Z" fill="#292929"/><path d="M90.7156 31.1193C89.0731 35.166 85.5705 37.3214 81.0265 37.3214C74.4358 37.3214 69.6794 32.4354 69.6794 25.3006C69.6794 18.1659 74.4307 13.2798 81.0265 13.2798C85.7519 13.2798 89.327 15.4612 90.8865 19.3887L95.5394 17.9949C93.6171 12.4508 87.9487 8.93265 81.0265 8.93265C71.7416 8.79794 64.6587 16.0622 64.7934 25.3006C64.6587 34.539 71.7467 41.8033 81.0265 41.6686C87.8658 41.6686 93.2959 38.1763 95.3736 32.5079L90.7156 31.1193Z" fill="#292929"/></svg> `,
  hotmart: `<svg viewBox="0 0 980 285" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-full w-auto"><path d="M254.819 228.71V89.9728C254.819 89.1745 255.445 88.5213 256.24 88.5213H284.426C285.221 88.5213 285.846 89.1745 285.846 89.9728V142.395C290.853 133.493 300.674 125.389 316.464 125.389C341.69 125.389 351.15 141.791 351.15 164.531V228.71C351.15 229.508 350.524 230.162 349.73 230.162H321.736C320.941 230.162 320.316 229.508 320.316 228.71V172.635C320.316 158.797 316.079 150.693 304.333 150.693C292.586 150.693 285.654 158.991 285.654 174.014V228.71C285.654 229.508 285.028 230.162 284.234 230.162H256.24C255.445 230.162 254.819 229.508 254.819 228.71Z" fill="#0D0D0D"/><path d="M360.972 179.963V177.98C360.972 147.136 381.769 125.388 413.181 125.388C444.593 125.388 465.39 147.136 465.39 177.98V179.963C465.39 211.001 444.786 232.749 413.181 232.749C381.576 232.749 360.972 211.001 360.972 179.963ZM434.171 179.963V177.98C434.171 159.401 427.816 149.506 413.181 149.506C398.546 149.506 392.191 159.401 392.191 177.98V179.963C392.191 198.736 398.739 208.63 413.181 208.63C427.623 208.63 434.171 198.736 434.171 179.963Z" fill="#0D0D0D"/><path d="M487.99 199.316V150.692H470.827C470.298 150.692 469.889 150.256 469.889 149.724V128.944C469.889 128.411 470.322 127.976 470.827 127.976H487.99V89.5117C487.99 88.9795 488.423 88.5441 488.929 88.5441H517.837C518.367 88.5441 518.776 88.9795 518.776 89.5117V127.976H540.873C541.403 127.976 541.812 128.411 541.812 128.944V149.724C541.812 150.256 541.378 150.692 540.873 150.692H518.776V197.139C518.776 205.243 522.627 208.606 532.256 208.606C536.3 208.606 538.225 207.856 540.969 206.985L542.197 207.904V229.386C542.197 229.822 541.908 230.209 541.499 230.33C536.492 231.781 531.004 232.7 524.746 232.7C499.52 232.7 487.966 221.234 487.966 199.292L487.99 199.316Z" fill="#0D0D0D"/><path d="M555.414 229.193V128.944C555.414 128.412 555.847 127.976 556.353 127.976H585.262C585.791 127.976 586.2 128.412 586.2 128.944V143.58C590.822 134.484 600.065 125.388 615.494 125.388C630.924 125.388 640.528 131.508 645.535 144.378C652.467 132.524 663.251 125.388 677.693 125.388C702.149 125.388 711.801 141.596 711.801 165.328V229.193C711.801 229.725 711.368 230.16 710.862 230.16H681.953C681.424 230.16 681.015 229.725 681.015 229.193V171.254C681.015 157.223 675.815 150.498 666.187 150.498C655.404 150.498 649.049 158.409 649.049 175.222V229.193C649.049 229.725 648.616 230.16 648.11 230.16H619.201C618.672 230.16 618.263 229.725 618.263 229.193V171.448C618.263 157.611 613.641 150.498 603.82 150.498C593.229 150.498 586.297 157.998 586.297 175.004V229.193C586.297 229.725 585.863 230.16 585.358 230.16H556.449C555.92 230.16 555.51 229.725 555.51 229.193H555.414Z" fill="#0D0D0D"/><path d="M722.537 201.687C722.537 184.1 733.513 173.625 752.577 171.23L787.263 166.489V159.957C787.263 152.458 782.449 147.91 772.436 147.91C762.422 147.91 757.054 151.78 755.971 158.965C755.899 159.449 755.49 159.788 755.032 159.788H727.64C727.086 159.788 726.629 159.304 726.677 158.723C728.362 137.628 746.319 125.388 773.037 125.388C799.756 125.388 817.327 138.814 817.327 160.175V229.169C817.327 229.701 816.894 230.136 816.389 230.136H789.333C788.828 230.136 788.418 229.725 788.394 229.241L787.48 214.944C781.51 226.024 770.341 232.725 755.321 232.725C736.065 232.725 722.585 219.686 722.585 201.687H722.537ZM787.263 193.002V185.697L763.77 188.866C756.068 189.858 752.409 193.607 752.409 199.728C752.409 206.453 757.223 210.396 766.081 210.396C777.635 210.396 787.263 203.477 787.263 193.002Z" fill="#0D0D0D"/><path d="M920.444 150.692H903.282C902.752 150.692 902.343 150.256 902.343 149.724V128.944C902.343 128.411 902.776 127.976 903.282 127.976H920.444V89.5117C920.444 88.9795 920.877 88.5441 921.383 88.5441H950.292C950.821 88.5441 951.23 88.9795 951.23 89.5117V127.976H975.325C975.855 127.976 976.264 128.411 976.264 128.944V149.724C976.264 150.256 975.83 150.692 975.325 150.692H951.23V197.139C951.23 205.243 955.082 208.606 964.71 208.606C968.802 208.606 972.292 207.832 975.469 206.961C976.071 206.791 976.673 207.251 976.673 207.904V229.41C976.673 229.846 976.384 230.233 975.975 230.354C970.8 231.805 963.482 232.725 957.2 232.725C931.974 232.725 920.42 221.258 920.42 199.316V150.667L920.444 150.692Z" fill="#0D0D0D"/><path d="M889.924 128.028C873.291 126.504 864.842 132.286 860.341 144.212V128.947C860.341 128.415 859.908 127.98 859.402 127.98H831.986C831.456 127.98 831.047 128.415 831.047 128.947V229.196C831.047 229.728 831.48 230.164 831.986 230.164H859.402C859.932 230.164 860.341 229.728 860.341 229.196V182.531C860.341 151.953 872.472 149.486 889.779 150.574C890.333 150.599 890.79 150.163 890.79 149.607V128.996C890.79 128.512 890.405 128.052 889.924 128.004V128.028Z" fill="#0D0D0D"/><path d="M199.866 133.954C196.256 121.132 191.033 108.625 183.547 96.2636C183.547 96.2636 176.494 84.5792 173.533 81.0472C172.811 80.128 171.343 81.144 171.896 82.1842C172.739 83.926 173.485 86.0548 172.955 88.1595C172.089 90.6996 169.249 92.4897 166.625 91.5705C165.927 91.2802 165.277 90.8689 164.699 90.2641C162.003 87.4821 160.631 82.91 158.874 77.0799C157.31 71.9029 155.384 65.4438 151.87 58.4767C146.189 47.1552 139.449 41.9056 139.184 41.6879C138.847 41.4218 138.366 41.4218 138.005 41.6879C137.644 41.954 137.499 42.3895 137.644 42.8249C137.668 42.9217 140.508 52.2595 135.044 59.3234C132.878 62.1538 129.556 63.8472 125.705 64.0891C121.829 64.331 118.002 63.0489 115.691 60.7507C109.987 55.0174 109.313 44.857 109.433 39.3172C109.794 20.835 115.378 7.89261 118.291 3.61074C118.556 3.24787 118.532 2.73985 118.243 2.37698C117.954 2.0383 117.497 1.89315 117.087 2.08668C94.4851 11.9084 78.1171 28.6488 69.7646 50.4936C65.0467 63.4843 63.0007 69.4112 61.3399 73.1367C59.7993 76.5477 58.3792 78.1201 56.9349 78.991C56.1406 79.4748 55.1537 79.7409 54.1668 79.7893C52.6985 79.6441 45.4051 78.2894 51.7597 66.097C52.2893 65.081 50.8932 64.0407 50.1229 64.8874L45.1162 70.4031C44.8996 70.645 44.6589 70.8869 44.4423 71.1288L43.5998 72.0481C43.4554 72.2174 43.335 72.3625 43.2147 72.5319C27.4243 90.5786 16.3759 113.657 10.0212 135.018C4.31648 155.557 3.95542 171.934 4.00357 178.176C4.00357 178.708 4.00357 179.167 4.00357 179.554C4.00357 207.157 14.4984 233.09 33.5864 252.612C52.6504 272.111 78.0208 282.876 104.98 282.876C131.939 282.876 157.31 272.135 176.374 252.612C195.437 233.09 205.956 207.157 205.956 179.554C205.956 161.967 203.694 147.646 199.866 133.954ZM104.98 233.041C76.1192 233.041 52.6985 209.092 52.6985 179.554C52.6985 150.017 76.0952 126.067 104.98 126.067C133.865 126.067 157.261 150.017 157.261 179.554C157.261 209.092 133.865 233.041 104.98 233.041Z" fill="#FF4000"/></svg> `,
};
const logos = ["itau", "bradesco", "neon", "dasa", "creditas", "hotmart"];

const career = [
  { co: "Hotmart", when: { pt: "jan – jul 2026", en: "Jan – Jul 2026" }, role: { pt: "Staff Product Designer", en: "Staff Product Designer" }, d: { pt: "Produtos de IA. Liderei o design do Tutor, o assistente de IA do Hotmart Club.", en: "AI products. Led design for Tutor, Hotmart Club's AI assistant." } },
  { co: "Creditas", when: { pt: "jul 2022 – set 2025", en: "Jul 2022 – Sep 2025" }, role: { pt: "Staff Product Designer", en: "Staff Product Designer" }, d: { pt: "Liderança técnica, responsável por elevar a régua técnica do time, conduzir projetos cross de alta complexidade e evoluir frentes do capítulo de design. Na unidade B2B: Portal do Parceiro e redesign da homepage.", en: "Technical leadership: raising the team's craft bar, driving highly complex cross-team projects and evolving design chapter initiatives. In the B2B unit: Partner Portal and homepage redesign." } },
  { co: "ADPList", when: { pt: "mai 2022 – out 2023", en: "May 2022 – Oct 2023" }, role: { pt: "Mentora de Design", en: "Design Mentor" }, d: { pt: "Mentorias de carreira e portfólio para designers.", en: "Career and portfolio mentoring for designers." } },
  { co: "Dasa", when: { pt: "jul 2020 – jun 2022", en: "Jul 2020 – Jun 2022" }, role: { pt: "Staff Product Designer", en: "Staff Product Designer" }, d: { pt: "Nav Saúde: discovery e MVP de agendamento e compra de vacinas.", en: "Nav Saúde: discovery and MVP for vaccine scheduling and purchase." } },
  { co: "Neon", when: { pt: "nov 2018 – abr 2020", en: "Nov 2018 – Apr 2020" }, role: { pt: "Senior Product Designer", en: "Senior Product Designer" }, d: { pt: "Designer responsável pelo produto de cartão de crédito.", en: "Designer responsible for the credit card product." } },
  { co: "Bradesco", when: { pt: "mai – nov 2018", en: "May – Nov 2018" }, role: { pt: "UX/IA Designer", en: "UX/IA Designer" }, d: { pt: "Arquitetura de informação e UX.", en: "Information architecture and UX." } },
];

const foldPalette = [
  { back: "#BCD64E", front: "#D4FF5C", ink: "#0B1A13" },
  { back: "#2A2A2A", front: "#161616", ink: "#FFFFFF" },
  { back: "#B8936F", front: "#CFAE8C", ink: "#1A140E" },
  { back: "#A8441F", front: "#B24A27", ink: "#FFFFFF" },
];

const tileGradients = [
  "radial-gradient(120% 120% at 20% 20%, #6d72c3 0%, transparent 50%), radial-gradient(120% 120% at 80% 80%, #370031 0%, transparent 60%), #0b0033",
  "radial-gradient(120% 120% at 80% 20%, #eaf27c 0%, transparent 45%), radial-gradient(120% 120% at 20% 80%, #6d72c3 0%, transparent 60%), #370031",
  "radial-gradient(120% 120% at 30% 70%, #e5d4ed 0%, transparent 45%), radial-gradient(120% 120% at 70% 20%, #370031 0%, transparent 60%), #0b0033",
  "radial-gradient(120% 120% at 70% 70%, #6d72c3 0%, transparent 55%), radial-gradient(120% 120% at 20% 20%, #0b0033 0%, transparent 60%), #370031",
  "radial-gradient(120% 120% at 50% 15%, #eaf27c 0%, transparent 40%), radial-gradient(120% 120% at 50% 95%, #6d72c3 0%, transparent 50%), #0b0033",
];

/* ------------------------------------------------------------------ */
/* State                                                               */
/* ------------------------------------------------------------------ */

// Lançados primeiro, estudos conceituais por último.
const projectOrder = ["tutor", "portal-parceiro", "homepage-creditas", "nav-saude", "home-app-hotmart", "aurelia"];
const orderOf = (p) => { const i = projectOrder.indexOf(p.id); return i < 0 ? projectOrder.length : i; };
projects.sort((a, b) => orderOf(a) - orderOf(b));

// thaissantos.work/?lang=en abre o site em inglês.
let lang = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "pt";
let cycleIndex = 0;
let cycleTimer = null;
const PROJECT_PASSWORD = "project123";
const unlockedIds = new Set();

/* ------------------------------------------------------------------ */
/* Reveal (IntersectionObserver) — re-arms on every re-entry           */
/* ------------------------------------------------------------------ */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle("is-visible", entry.isIntersecting);
  });
}, { threshold: 0.3 });

function observeReveals(root = document) {
  root.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));
}

/* ------------------------------------------------------------------ */
/* i18n + rendering                                                    */
/* ------------------------------------------------------------------ */

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[lang][key] !== undefined) el.textContent = dict[lang][key];
  });
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.getElementById("btnLangPt").setAttribute("aria-pressed", String(lang === "pt"));
  document.getElementById("btnLangEn").setAttribute("aria-pressed", String(lang === "en"));
}

function renderLogos() {
  const el = document.getElementById("logosMarquee");
  const doubled = [...logos, ...logos];
  el.innerHTML = doubled
    .map((key) => `<span style="height:30px" class="flex items-center shrink-0 opacity-60 hover:opacity-100 transition-opacity">${logoSVGs[key]}</span>`)
    .join("");
}

function renderProjectsGrid() {
  const el = document.getElementById("projectsGrid");
  const visible = projects.filter((p) => !p.hidden);
  document.getElementById("projectsCount").textContent = `(${visible.length})`;
  const arrow = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  el.innerHTML = visible
    .map((p, i) => {
      const c = foldPalette[i % foldPalette.length];
      const n = String(i + 1).padStart(2, "0");
      const img1 = p.thumb || p.coverImage;
      const img2 = p.homeImage || p.coverImage || p.thumb;
      return `
      <li data-reveal style="--rd:${((i % 2) * 0.08).toFixed(2)}s">
        <button class="fold" data-project-tile="${p.id}" aria-label="${p.title[lang]} — ${co(p)}, ${p.year}" style="--fback:${c.back}; --ffront:${c.front}; --fink:${c.ink}">
          <span class="back" aria-hidden="true"></span>
          <span class="tab" aria-hidden="true">${n} · ${co(p)}</span>
          ${img1 ? `<img class="p1" src="${img1}" alt="" loading="lazy"><img class="p2" src="${img2}" alt="" loading="lazy">` : ""}
          <span class="front">
            <span style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px">
              <span style="font:600 56px/.9 'Inter',sans-serif; letter-spacing:-.06em">${n}</span>
              ${p.gated ? `<span style="font:600 13px/1 'Inter',sans-serif; padding:8px 12px; border-radius:999px; background:var(--fink); color:var(--ffront)">${dict[lang].locked_label}</span>` : ""}
            </span>
            <span style="display:flex; flex-direction:column; gap:6px">
              <span style="font:600 32px/1.05 'Inter',sans-serif; letter-spacing:-.05em">${p.title[lang]}</span>
              <span style="font:500 15px/1.4 'Inter',sans-serif; letter-spacing:-.03em; opacity:.85">${p.desc[lang]}</span>
            </span>
            <span style="display:flex; justify-content:space-between; align-items:center; gap:12px">
              ${p.big
                ? `<span style="display:flex; align-items:baseline; gap:10px; flex-wrap:wrap"><b style="font:600 28px/1 'Inter',sans-serif; letter-spacing:-.05em">${typeof p.big.v === "object" ? p.big.v[lang] : p.big.v}</b><span style="font:500 14px/1.2 'Inter',sans-serif; letter-spacing:-.02em">${p.big.l[lang]}</span></span>`
                : `<span style="font:600 13px/1.2 'Inter',sans-serif; letter-spacing:-.02em; opacity:.85">${co(p)} · ${p.year}</span>`}
              <span class="go" aria-hidden="true">${arrow}</span>
            </span>
          </span>
        </button>
      </li>`;
    })
    .join("");

  observeReveals(el);
  el.querySelectorAll("[data-project-tile]").forEach((tile) => {
    tile.addEventListener("click", () => openProjectPage(tile.getAttribute("data-project-tile")));
  });
}

function renderCareer() {
  const el = document.getElementById("careerRows");
  el.innerHTML = career
    .map(
      (c) => `
    <li data-reveal>
      <span class="n txt mute">${c.when[lang]}</span>
      <h3 class="t rt">${c.co}<span class="mute" style="display:block; font-size:16px; letter-spacing:-.03em; margin-top:6px">${c.role[lang]}</span></h3>
      <p class="d txt soft">${c.d[lang]}</p>
    </li>`
    )
    .join("");
  observeReveals(el);
}

function renderAboutWords() {
  const el = document.getElementById("aboutWords");
  el.innerHTML = dict[lang].about_bio
    .split(" ")
    .map((w) => `<span class="wf">${w} </span>`)
    .join("");
}

function tickClock() {
  const el = document.getElementById("clock");
  if (!el) return;
  el.textContent = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
}

/* ------------------------------------------------------------------ */
/* Hero word-cycle rotator                                             */
/* ------------------------------------------------------------------ */

function startCycle() {
  clearInterval(cycleTimer);
  cycleIndex = 0;
  const el = document.getElementById("cycleWord");
  el.textContent = dict[lang].hero_cycle_words[0];
  cycleTimer = setInterval(() => {
    const words = dict[lang].hero_cycle_words;
    cycleIndex = (cycleIndex + 1) % words.length;
    el.textContent = words[cycleIndex];
    el.classList.remove("animate-wordIn");
    void el.offsetWidth; // force reflow to restart the CSS animation
    el.classList.add("animate-wordIn");
  }, 2200);
}

/* ------------------------------------------------------------------ */
/* Project quick-view modal                                            */
/* ------------------------------------------------------------------ */

function renderGate() {
  return `
    <form id="gateForm" class="min-h-screen flex flex-col items-center justify-center text-center gap-4 px-6">
      <div class="w-10 h-10 rounded-full bg-[var(--tint)] flex items-center justify-center">
        <i data-lucide="lock" class="w-4 h-4 text-[var(--accent)]"></i>
      </div>
      <div>
        <h3 class="text-lg font-medium mb-1">${dict[lang].gate_title}</h3>
        <p class="text-[13px] text-[var(--muted)] max-w-xs">${dict[lang].gate_subtitle}</p>
      </div>
      <input id="gatePassword" type="password" placeholder="${dict[lang].gate_placeholder}" autofocus
        class="w-full max-w-[220px] border border-[var(--hairline)] rounded-lg px-3 py-2 text-sm font-mono text-center focus:outline-none focus:border-[var(--accent)]" />
      <p id="gateError" class="text-[12px] text-[#e5605a] font-mono hidden">${dict[lang].gate_error}</p>
      <button type="submit" class="bg-[var(--ink)] text-[var(--paper)] font-mono text-[12px] px-5 py-2 rounded-full hover:bg-[var(--accent)] hover:text-white transition-colors">${dict[lang].gate_submit}</button>
    </form>
  `;
}

function renderMetaGrid(p) {
  const rows = p.cs
    ? p.cs.meta
    : [
        { l: { pt: "Ano", en: "Year" }, v: { pt: p.year, en: p.year } },
        { l: { pt: "Indústria", en: "Industry" }, v: p.industry },
        { l: { pt: "Serviço", en: "Service" }, v: p.service },
        { l: { pt: "Solução", en: "Solution" }, v: p.solution },
      ];
  return `
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 py-8 border-t border-[var(--hairline)]">
      ${rows
        .map(
          (r) => `
        <div>
          <p class="font-mono text-[14px] uppercase tracking-widest text-[var(--muted)] mb-1">${r.l[lang]}</p>
          <p class="text-[16px]">${r.v[lang]}</p>
        </div>`
        )
        .join("")}
    </div>
  `;
}

function renderRelatedProjects(p) {
  const others = projects.filter((x) => x.id !== p.id && !x.hidden).slice(0, 2);
  if (others.length === 0) return "";
  return `
    <div class="border-t border-[var(--hairline)] px-6 md:px-10 py-16 md:py-24">
      <div class="max-w-5xl mx-auto">
        <h2 class="giant mb-12" style="font-size:clamp(48px,7vw,96px)" data-reveal>${dict[lang].more_projects}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${others
            .map(
              (o, i) => `
            <div data-related-project="${o.id}" data-reveal class="group relative aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer"
                 style="${o.thumb ? "" : `background:${tileGradients[(projects.findIndex((x) => x.id === o.id)) % tileGradients.length]}`}">
              ${o.thumb ? `<img src="${o.homeImage || o.thumb}" alt="${o.title[lang]}" loading="lazy" class="absolute inset-0 w-full h-full object-cover" />` : ""}
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/0"></div>
              <div class="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <p class="font-mono text-white text-lg md:text-xl font-medium">${o.title[lang]}</p>
                <p class="font-mono text-white/60 text-[11px] mt-1">${co(o)} · ${o.year}</p>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
}

function renderProjectCTA() {
  return `
    <div class="dk panel-dk" style="margin:0 12px 12px; padding:100px 0 64px">
      <div class="wrap" data-reveal style="display:flex; flex-direction:column; gap:28px">
        <p class="lbl">${dict[lang].contact_kicker}</p>
        <h3 style="margin:0; font:600 clamp(48px,6.4vw,96px)/1 'Inter',sans-serif; letter-spacing:-.06em">${dict[lang].project_cta_title}</h3>
        <p class="lead soft" style="max-width:560px">${dict[lang].project_cta_sub}</p>
        <div style="display:flex; flex-wrap:wrap; gap:12px">
          <a href="mailto:tha.b@live.hk" class="btn light"><span class="roll"><span>tha.b@live.hk</span></span> <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/thaisbarbosa/" target="_blank" rel="noreferrer" class="btn ghost"><span class="roll"><span>/in/thaisbarbosa</span></span> <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  `;
}

function protoButton(i, cls = "dark") {
  return `<a class="btn ${cls}" href="${protoUrl(i)}" target="_blank" rel="noopener"><span class="roll"><span>${dict[lang].proto_open}</span></span> <span aria-hidden="true">↗</span></a>`;
}

function csSection(s) {
  const BREAKOUT = 'style="width:100vw;margin-left:calc(50% - 50vw);"';
  const WIDE = 'style="width:min(1120px, calc(100vw - 48px)); margin-left:50%; transform:translateX(-50%);"';
  const T = (v) => (typeof v === "string" ? v : v[lang]);

  if (s.isDirection) {
    const D = dict[lang];
    return `
      <div ${s.anchor ? `id="${s.anchor}"` : ""} class="mb-20 pb-4">
        <div data-reveal style="display:flex; align-items:center; gap:12px; flex-wrap:wrap" class="mb-4">
          <p class="lbl" style="margin:0">(${s.num})</p>
          ${s.chosen ? `<span style="font:600 12px/1 'Inter',sans-serif; padding:7px 10px; border-radius:999px; background:var(--pop); color:#0B1A13">${D.d_recommended}</span>` : ""}
        </div>
        <h3 data-reveal class="h3 mb-3" style="font-size:clamp(30px,3.2vw,44px)">${s.title[lang]}</h3>
        <p data-reveal class="lead soft mb-8">${s.line[lang]}</p>

        <figure data-reveal ${WIDE} class="mb-0">
          <div style="border-radius:16px; overflow:hidden; background:#fff; box-shadow:0 1px 0 rgba(10,10,10,.06), 0 24px 60px -24px rgba(10,10,10,.25)">
            <div aria-hidden="true" style="display:flex; align-items:center; gap:6px; height:34px; padding:0 14px; background:#EDEDED"><i style="width:10px;height:10px;border-radius:99px;background:#FF5F57"></i><i style="width:10px;height:10px;border-radius:99px;background:#FEBC2E"></i><i style="width:10px;height:10px;border-radius:99px;background:#28C840"></i></div>
            <video src="${s.video}" poster="${s.poster}" autoplay loop muted playsinline preload="metadata" style="display:block; width:100%; aspect-ratio:16/10; object-fit:cover; background:#F5F5F5" aria-label="${s.caption[lang]}"></video>
          </div>
          <figcaption style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:16px; margin-top:16px">
            <span class="txt mute" style="font-size:14px; max-width:640px">${s.caption[lang]}</span>
            ${protoButton(s.proto)}
          </figcaption>
        </figure>

        <div data-reveal style="margin-top:56px; display:flex; flex-direction:column; gap:14px">
          <p class="text-[16px] text-[var(--muted)] leading-relaxed">${s.concept[lang]}</p>
          <p class="txt"><b>${D.d_best}:</b> <span class="soft">${s.bestFor[lang]}</span></p>
          <p class="txt"><b>${D.d_asks}:</b> <span class="soft">${s.asks[lang].join(" ")}</span></p>
        </div>
      </div>
    `;
  }

  if (s.isCompare) {
    return `
      <div class="mb-20">
        <p data-reveal class="lbl mb-4">(${s.num})</p>
        <h3 data-reveal class="h3 mb-8" style="font-size:clamp(28px,3vw,40px)">${s.title[lang]}</h3>
        <div data-reveal ${WIDE}>
          <div class="cmp" style="overflow-x:auto; border-radius:16px; background:#fff">
            <table style="width:100%; border-collapse:collapse; font:400 15px/1.4 'Inter',sans-serif; letter-spacing:-.02em">
              <thead><tr><th style="padding:18px"></th>${s.heads.map((h, i) => `<th scope="col" style="padding:18px; text-align:left; font-weight:600; font-size:16px; ${i === s.chosenCol ? "background:var(--pop);" : ""}">${h[lang]}${i === s.chosenCol ? ` <span style="font-size:12px; font-weight:600; opacity:.7">· ${dict[lang].d_recommended}</span>` : ""}</th>`).join("")}</tr></thead>
              <tbody>${s.rows.map((r) => `<tr style="border-top:1px solid rgba(10,10,10,.08)"><th scope="row" style="padding:16px 18px; text-align:left; font-weight:600; color:rgba(10,10,10,.55); font-size:14px; white-space:nowrap">${r[0][lang]}</th>${r.slice(1).map((c, i) => `<td data-h="${s.heads[i][lang]}" style="padding:16px 18px; ${i === s.chosenCol ? "background:rgba(212,255,92,.18); font-weight:500;" : "color:rgba(10,10,10,.72);"}">${c[lang]}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
          <p class="txt mute" style="font-size:14px; margin-top:14px">${s.note[lang]}</p>
        </div>
      </div>
    `;
  }

  if (s.isHeat) {
    const num = (n) => Math.round(n).toLocaleString(lang === "pt" ? "pt-BR" : "en-US");
    const exact = (n) => n.toLocaleString(lang === "pt" ? "pt-BR" : "en-US", { minimumFractionDigits: 2 }) + "%";
    const tint = (n) => {
      const a = Math.min(1, Math.max(0, (n - 25) / 75));
      return `background:rgba(11,26,19,${(0.04 + (1 - a) * 0.62).toFixed(2)}); color:${a < 0.15 ? "#fff" : "#0A0A0A"};`;
    };
    return `
      <div data-reveal class="mb-20">
        <div ${WIDE}>
          <p class="text-[16px] font-medium mb-3">${s.title[lang]}</p>
          <p class="swipe" aria-hidden="true">${lang === "pt" ? "Deslize a tabela para o lado" : "Swipe the table sideways"} <span>→</span></p>
          <div class="dtable" tabindex="0" role="region" aria-label="${s.title[lang]}">
            <table>
              <thead><tr><th scope="col">Capital</th>${s.years.map((y) => `<th scope="col">${y}</th>`).join("")}<th scope="col">2020 x 2019</th></tr></thead>
              <tbody>${s.rows.map((r) => {
                const v = r.slice(1);
                const diff = Math.round((v[8] / v[7] - 1) * 100);
                return `<tr${r[0] === "Total" ? ' class="total"' : ""}><th scope="row">${r[0]}</th>${v.map((n) => `<td title="${exact(n)}" style="${tint(n)}">${num(n)}</td>`).join("")}<td class="diff">${diff < 0 ? "−" : "+"}${Math.abs(diff)}%</td></tr>`;
              }).join("")}</tbody>
            </table>
          </div>
          <p class="italic text-[16px] text-[var(--muted)] mt-3">${s.caption[lang]}</p>
        </div>
      </div>
    `;
  }

  if (s.isMatrix) {
    const names = lang === "pt" ? { yes: "Tem", part: "Em parte", no: "Não tem" } : { yes: "Yes", part: "Partly", no: "No" };
    const icon = {
      yes: '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#1F7A4D"/><path d="M5.8 10.3l2.8 2.8 5.6-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      part: '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="none" stroke="#8A5A00" stroke-width="2"/><path d="M10 1a9 9 0 010 18z" fill="#8A5A00"/></svg>',
      no: '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="none" stroke="rgba(10,10,10,.3)" stroke-width="2"/><path d="M6.5 10h7" stroke="rgba(10,10,10,.5)" stroke-width="2" stroke-linecap="round"/></svg>',
    };
    return `
      <div data-reveal class="mb-20">
        <div ${WIDE}>
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 24px" class="mb-3">
            <p class="text-[16px] font-medium">${s.title[lang]}</p>
            <p style="display:flex; gap:16px; font-size:14px">${["yes", "part", "no"].map((k) => `<span style="display:inline-flex; align-items:center; gap:6px">${icon[k]}${names[k]}</span>`).join("")}</p>
          </div>
          <p class="swipe" aria-hidden="true">${lang === "pt" ? "Deslize a tabela para o lado" : "Swipe the table sideways"} <span>→</span></p>
          <div class="dtable matrix" tabindex="0" role="region" aria-label="${s.title[lang]}">
            <table>
              <thead><tr><th scope="col"><span class="sr-only">${lang === "pt" ? "Funcionalidade" : "Feature"}</span></th>${s.heads.map((h) => `<th scope="col">${T(h)}</th>`).join("")}</tr></thead>
              <tbody>${s.rows.map((r) => `<tr><th scope="row">${r[0][lang]}</th>${r.slice(1).map((c) => `<td><span class="cell">${icon[c[0]]}<span class="sr-only">${names[c[0]]}</span>${c[1] ? `<small>${c[1][lang]}</small>` : ""}</span></td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
          <p class="italic text-[16px] text-[var(--muted)] mt-3">${s.caption[lang]}</p>
        </div>
      </div>
    `;
  }

  if (s.isPrototypes) {
    const one = s.protos.length === 1; // um só protótipo: segue a coluna do texto
    return `
      <div id="prototypes" data-reveal class="mb-10 pb-10 last:mb-0 last:pb-0">
        <p class="lbl mb-4">(${s.num})</p>
        <h3 class="h3 mb-4" style="font-size:clamp(26px,2.6vw,36px)">${s.title[lang]}</h3>
        ${s.body[lang].map((p) => `<p class="text-[16px] text-[var(--muted)] leading-relaxed mb-3">${p}</p>`).join("")}
        <div ${one ? "" : BREAKOUT}>
          <ul class="${one ? "" : "wrap"}" style="list-style:none; ${one ? "padding:0; margin:32px 0 0" : "margin-top:32px"}; display:grid; grid-template-columns:${one ? "minmax(0, 1fr)" : "repeat(auto-fit, minmax(280px, 1fr))"}; gap:20px">
            ${s.protos.map((p) => `
              <li class="card" style="display:flex; flex-direction:column; gap:16px; padding:16px">
                <a href="${protoUrl(p.i)}" target="_blank" rel="noopener" style="display:block; border-radius:12px; overflow:hidden" aria-label="${dict[lang].proto_open}: ${p.name[lang]}">
                  <img src="${p.img}" alt="" loading="lazy" style="width:100%; aspect-ratio:16/10; object-fit:cover; object-position:top left; display:block; transition:transform .5s var(--ease-out)" onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform=''" />
                </a>
                <div style="display:flex; flex-direction:column; gap:6px; padding:0 8px">
                  <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap">
                    <span style="font:600 22px/1.1 'Inter',sans-serif; letter-spacing:-.04em">${p.name[lang]}</span>
                    ${p.chosen ? `<span style="font:600 12px/1 'Inter',sans-serif; padding:7px 10px; border-radius:999px; background:var(--pop); color:#0B1A13">${dict[lang].proto_recommended}</span>` : ""}
                  </div>
                  <span class="txt soft">${p.line[lang]}</span>
                </div>
                <div style="padding:0 8px 8px; margin-top:auto">${protoButton(p.i)}</div>
              </li>`).join("")}
          </ul>
          <p class="${one ? "" : "wrap "}txt mute" style="font-size:13px; margin-top:14px">${dict[lang].proto_note}</p>
        </div>
      </div>
    `;
  }

  if (s.isImage) {
    if (s.src && typeof s.src === "object") s = { ...s, src: s.src[lang] }; // imagem com texto por idioma
    if (s.src) {
      const idx = CASE_IMAGES.indexOf(s.src);
      const zoomAttrs = s.zoomable ? `data-zoom-src="${s.src}"` : `data-lightbox-idx="${idx}"`;
      const zoomCursor = s.zoomable ? "cursor-zoom-in" : "cursor-pointer";
      if (s.centered) {
        return `
          <div data-reveal class="mb-10 pb-10 border-b border-[var(--hairline)] last:border-b-0 last:mb-0 last:pb-0 text-center">
            <img src="${s.src}" alt="${s.caption ? s.caption[lang] : (lang === "pt" ? "Captura de tela do projeto" : "Project screenshot")}" loading="lazy" class="inline-block object-cover ${zoomCursor} rounded-[10px] max-w-full" style="${s.width ? `width:${s.width}px;` : ""}" ${zoomAttrs} />
            ${s.caption ? `<p class="italic text-[16px] text-[var(--muted)] mt-3">${s.caption[lang]}</p>` : ""}
          </div>
        `;
      }
      return `
        <div data-reveal class="mb-10 pb-10 border-b border-[var(--hairline)] last:border-b-0 last:mb-0 last:pb-0">
          <div ${BREAKOUT}>
            <img src="${s.src}" alt="${s.caption ? s.caption[lang] : (lang === "pt" ? "Captura de tela do projeto" : "Project screenshot")}" loading="lazy" class="w-full object-cover ${zoomCursor}" ${zoomAttrs} />
          </div>
          ${s.caption ? `<p class="italic text-[16px] text-[var(--muted)] mt-3">${s.caption[lang]}</p>` : ""}
        </div>
      `;
    }
    return `
      <div data-reveal class="mb-10 pb-10 border-b border-[var(--hairline)] last:border-b-0 last:mb-0 last:pb-0">
        <div class="w-full aspect-[16/9] rounded-xl bg-[var(--tint)] border border-[var(--hairline)] flex items-center justify-center">
          <span class="font-mono text-[14px] uppercase tracking-widest text-[var(--muted)]">Imagem</span>
        </div>
      </div>
    `;
  }

  if (s.isGallery) {
    const [img1, img2, img3] = s.images;
    const [i1, i2, i3] = s.images.map((im) => CASE_IMAGES.indexOf(im));
    return `
      <div data-reveal class="mb-10 pb-10 border-b border-[var(--hairline)] last:border-b-0 last:mb-0 last:pb-0">
        <div ${BREAKOUT}>
          <div class="grid grid-cols-1 gap-3">
            <img src="${img1}" alt="${lang === "pt" ? "Captura de tela do projeto — imagem 1" : "Project screenshot — image 1"}" loading="lazy" class="w-full object-cover cursor-pointer" data-lightbox-idx="${i1}" />
            <div class="grid grid-cols-2 gap-3">
              <img src="${img2}" alt="${lang === "pt" ? "Captura de tela do projeto — imagem 2" : "Project screenshot — image 2"}" loading="lazy" class="w-full object-cover cursor-pointer" data-lightbox-idx="${i2}" />
              <img src="${img3}" alt="${lang === "pt" ? "Captura de tela do projeto — imagem 3" : "Project screenshot — image 3"}" loading="lazy" class="w-full object-cover cursor-pointer" data-lightbox-idx="${i3}" />
            </div>
          </div>
        </div>
        ${s.caption ? `<p class="italic text-[16px] text-[var(--muted)] mt-3">${s.caption[lang]}</p>` : ""}
      </div>
    `;
  }

  if (s.isSlider) {
    return `
      <div data-reveal class="mb-10 pb-10 border-b border-[var(--hairline)] last:border-b-0 last:mb-0 last:pb-0">
        <p class="font-mono text-[14px] uppercase tracking-widest text-[var(--muted)] mb-3">${lang === "pt" ? "Antes e depois" : "Before and after"}</p>
        <div ${BREAKOUT}>
          <div class="flex gap-3 overflow-x-auto pb-2 px-6 md:px-10" style="scroll-snap-type:x mandatory;">
            ${s.images
              .map(
                (img, idx) => {
                  const label = idx === 0
                    ? (lang === "pt" ? "Antes" : "Before")
                    : idx === s.images.length - 1
                      ? (lang === "pt" ? "Depois" : "After")
                      : (lang === "pt" ? `Antes e depois — imagem ${idx + 1}` : `Before and after — image ${idx + 1}`);
                  return `
              <img src="${img}" alt="${label}" loading="lazy" class="w-[85%] md:w-[60%] shrink-0 rounded-xl object-cover cursor-pointer" data-lightbox-idx="${CASE_IMAGES.indexOf(img)}" style="scroll-snap-align:center" />`;
                }
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  if (s.isVideo) {
    const videoAttrs = (s.loop ? "autoplay loop muted playsinline" : "controls playsinline muted") + (s.poster ? ` poster="${s.poster}"` : "") + ' preload="metadata"';
    if (s.centered) {
      return `
        <div data-reveal class="mb-10 pb-10 border-b border-[var(--hairline)] last:border-b-0 last:mb-0 last:pb-0 text-center">
          <video class="inline-block object-cover rounded-[10px] max-w-full" src="${s.src}" style="${s.width ? `width:${s.width}px;` : ""}" ${videoAttrs}></video>
          ${s.caption ? `<p class="italic text-[16px] text-[var(--muted)] mt-3">${s.caption[lang]}</p>` : ""}
        </div>
      `;
    }
    return `
      <div data-reveal class="mb-10 pb-10 border-b border-[var(--hairline)] last:border-b-0 last:mb-0 last:pb-0">
        <div ${BREAKOUT}>
          <video class="w-full object-cover" src="${s.src}" ${videoAttrs}></video>
        </div>
        ${s.caption ? `<p class="italic text-[16px] text-[var(--muted)] mt-3">${s.caption[lang]}</p>` : ""}
      </div>
    `;
  }

  if (s.isCanvas) {
    return `
      <div data-reveal class="mb-10 pb-10 border-b border-[var(--hairline)] last:border-b-0 last:mb-0 last:pb-0">
        <div class="relative w-full rounded-[10px] overflow-hidden border border-[var(--hairline)] bg-[var(--tint)]" style="height:640px;" data-canvas-viewer>
          <div class="absolute inset-0 cursor-grab" data-canvas-stage style="touch-action:none;">
            <img src="${s.src}" alt="${s.caption ? s.caption[lang] : (lang === "pt" ? "Captura de tela do projeto" : "Project screenshot")}" class="absolute top-0 left-0 select-none pointer-events-none" draggable="false" data-canvas-img style="width:${s.width || 2400}px;transform-origin:0 0;" />
          </div>
          <p class="absolute top-3 left-3 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)] bg-[var(--bg)]/80 px-2 py-1 rounded z-10 pointer-events-none">${lang === "pt" ? "Arraste para navegar · role para dar zoom" : "Drag to pan · scroll to zoom"}</p>
          <div class="absolute bottom-3 right-3 flex gap-2 z-10">
            <button type="button" data-canvas-zoom-out class="w-8 h-8 rounded-full bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center text-[18px] leading-none">−</button>
            <button type="button" data-canvas-zoom-reset class="px-3 h-8 rounded-full bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center text-[12px] font-mono uppercase">${lang === "pt" ? "Ajustar" : "Fit"}</button>
            <button type="button" data-canvas-zoom-in class="w-8 h-8 rounded-full bg-[var(--ink)] text-[var(--bg)] flex items-center justify-center text-[18px] leading-none">+</button>
          </div>
        </div>
        ${s.caption ? `<p class="italic text-[16px] text-[var(--muted)] mt-3">${s.caption[lang]}</p>` : ""}
      </div>
    `;
  }

  let extra = "";

  if (s.quote) {
    extra += `
      <blockquote class="border-l-2 border-[var(--accent)] pl-4 my-4 text-[16px] text-[var(--ink)] italic">
        ${s.quote[lang]}
        <footer class="not-italic font-mono text-[14px] text-[var(--muted)] mt-1">${s.cite[lang]}</footer>
      </blockquote>`;
  }

  if (s.goal && s.rows) {
    extra += `
      <p class="font-mono text-[14px] text-[var(--accent)] mb-4">${s.goal[lang]}</p>
      <div class="space-y-3">
        ${s.rows
          .map(
            (r) => `
          <div class="grid grid-cols-2 gap-3 text-[16px] border border-[var(--hairline)] rounded-lg p-3">
            <div><p class="text-[14px] font-mono uppercase text-[var(--muted)] mb-1">${lang === "pt" ? "Causa" : "Cause"}</p><p>${r.problem[lang]}</p></div>
            <div><p class="text-[14px] font-mono uppercase text-[var(--muted)] mb-1">${lang === "pt" ? "Tese" : "Thesis"}</p><p>${r.thesis[lang]}</p></div>
          </div>`
          )
          .join("")}
      </div>`;
  }

  if (s.role) {
    const col = (label, arr) => `<div class="rolecol"><p class="lbl mb-3">${label}</p><ul>${arr.map((x) => `<li>${x[lang]}</li>`).join("")}</ul></div>`;
    extra += `
      <div class="role mt-8 mb-4">
        ${col(lang === "pt" ? "O que foi meu" : "What was mine", s.role.mine)}
        ${col(lang === "pt" ? "Com quem" : "Who with", s.role.team)}
      </div>`;
  }

  if (s.findings) {
    extra += `
      <div class="grid grid-cols-1 gap-3 mb-4">
        ${s.findings
          .map(
            (f) => `
          <div class="border border-[var(--hairline)] rounded-lg p-3">
            <p class="text-[16px] font-medium mb-1">${f.title[lang]}</p>
            <p class="text-[16px] text-[var(--muted)] mb-2">${f.desc[lang]}</p>
            <span class="font-mono text-[14px] uppercase tracking-widest text-[var(--accent)]">${f.verdict[lang]}</span>
          </div>`
          )
          .join("")}
      </div>
      ${s.signal ? `<p class="text-[16px] text-[var(--muted)] italic">${s.signal[lang]}</p>` : ""}`;
  }

  if (s.decisions) {
    extra += `
      <ol class="decisions mb-4">
        ${s.decisions
          .map(
            (d, i) => `
          <li>
            <span class="dn" aria-hidden="true">${i + 1}</span>
            <div>
              <h4>${d.title[lang]}</h4>
              <p><b>${lang === "pt" ? "Por quê:" : "Why:"}</b> ${d.why[lang]}</p>
              ${d.cost ? `<p><b>${lang === "pt" ? "O que isso implicou:" : "What it meant:"}</b> ${d.cost[lang]}</p>` : ""}
            </div>
          </li>`
          )
          .join("")}
      </ol>`;
  }

  if (s.stats) {
    extra += `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 mt-8 mb-[32px]">
        ${s.stats
          .map(
            (st) => `
          <div>
            <p style="font:600 clamp(40px,4vw,56px)/1 'Inter',sans-serif; letter-spacing:-.06em">${typeof st.v === "object" ? st.v[lang] : st.v}</p>
            <p class="text-[16px] mt-2" style="line-height:1.35">${st.l[lang]}</p>
            ${st.d ? `<p class="text-[14px] text-[var(--muted)] mt-1">${st.d[lang]}</p>` : ""}
          </div>`
          )
          .join("")}
      </div>`;
  }

  if (s.items) {
    extra += `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        ${s.items
          .map(
            (it) => `
          <div class="border border-[var(--hairline)] rounded-lg p-3">
            <p class="text-[16px] font-medium mb-1">${it.title[lang]}</p>
            <p class="text-[16px] text-[var(--muted)]">${it.desc[lang]}</p>
          </div>`
          )
          .join("")}
      </div>
      ${s.case ? `<p class="font-mono text-[16px] bg-[var(--tint)] rounded-lg p-3">${s.case[lang]}</p>` : ""}`;
  }

  if (s.table) {
    extra += `
      <div class="border border-[var(--hairline)] rounded-lg overflow-hidden mb-6 text-[16px]">
        <div class="grid grid-cols-3 bg-[var(--tint)] font-mono text-[14px] uppercase tracking-widest text-[var(--muted)]">
          ${s.table.head[lang].map((h) => `<div class="p-2">${h}</div>`).join("")}
        </div>
        ${s.table.rows
          .map(
            (r) => `
          <div class="grid grid-cols-3 border-t border-[var(--hairline)]">
            <div class="p-2">${r[0][lang]}</div>
            <div class="p-2 font-mono">${typeof r[1] === "object" ? r[1][lang] : r[1]}</div>
            <div class="p-2 font-mono text-[var(--accent)]">${typeof r[2] === "object" ? r[2][lang] : r[2]}</div>
          </div>`
          )
          .join("")}
      </div>
      <div class="grid grid-cols-1 gap-3 mb-6">
        ${s.learnings
          .map(
            (l) => `
          <div>
            <p class="text-[16px] font-medium mb-1">${l.title[lang]}</p>
            <p class="text-[16px] text-[var(--muted)]">${l.desc[lang]}</p>
          </div>`
          )
          .join("")}
      </div>
      <div class="bg-[var(--ink)] text-white rounded-2xl p-8">
        <p class="font-mono text-[24px] font-semibold mb-2">${s.closing.headline[lang]}</p>
        ${s.closing.quote ? `<p class="italic text-[16px] text-white/70 mb-2">${s.closing.quote[lang]}</p>` : ""}
        <p class="text-[16px] text-white/60">${s.closing.text[lang]}</p>
      </div>`;
  }

  return `
    <div data-reveal class="mb-10 pb-10 border-b border-[var(--hairline)] last:border-b-0 last:mb-0 last:pb-0">
      <p class="lbl mb-4">(${s.num})</p>
      <h3 class="h3 mb-4" style="font-size:clamp(26px,2.6vw,36px)">${s.title[lang]}</h3>
      ${s.body[lang].map((p) => `<p class="text-[16px] text-[var(--muted)] leading-relaxed mb-3">${p}</p>`).join("")}
      ${extra}
      ${s.proto !== undefined ? `<div style="margin-top:20px">${protoButton(s.proto, "ghost")}</div>` : ""}
    </div>
  `;
}

function renderProjectHeader(p) {
  const eyebrow = p.cs ? p.cs.eyebrow[lang] : `${co(p)} · ${p.year}`;
  const title = p.cs ? p.cs.title[lang] : p.title[lang];
  const subtitle = p.cs ? p.cs.subtitle[lang] : p.desc[lang];
  return `
    <div class="px-6 md:px-10 pt-24 md:pt-28">
      <div data-reveal class="max-w-5xl mx-auto">
        <p class="lbl mb-6">${eyebrow}</p>
        <h1 class="giant mb-6">${title}</h1>
        <p class="h2 mute max-w-3xl mb-10" style="font-weight:500; font-size:clamp(26px,3vw,40px)">${subtitle}</p>
        ${p.cs && p.cs.sections.some((x) => x.isPrototypes || x.anchor === "prototypes") ? `<div class="mb-10"><button type="button" class="btn dark" data-goto-protos><span class="roll"><span>${dict[lang].proto_all}</span></span> <span aria-hidden="true">↓</span></button></div>` : ""}
        ${renderMetaGrid(p)}
      </div>
    </div>
  `;
}

function renderProjectCover(p, index) {
  if (p.coverVideo) {
    // box follows the video ratio, so the mockup is never cropped (including on phones)
    return `
      <div class="overflow-hidden mb-10 md:mb-16" style="margin-left:12px; margin-right:12px; border-radius:20px; aspect-ratio:1920/1160; max-height:min(86vh, 900px); width:calc(100% - 24px); background:#1A2517">
        <video class="w-full h-full object-contain" src="${p.coverVideo}" poster="${p.coverVideoStart}" data-cover-video data-still="${p.coverVideoStill}" aria-label="${p.title[lang]}" autoplay loop muted playsinline preload="auto"></video>
      </div>
    `;
  }
  if (p.coverImage && p.coverContained) {
    return `
      <div class="px-6 md:px-10 mb-10 md:mb-16">
        <div class="cover-contained" style="max-width:1120px; margin:0 auto; border-radius:20px; overflow:hidden">
          <img class="w-full h-full object-cover" src="${p.coverImage}" alt="${p.title[lang]}" style="object-position:top left" />
        </div>
      </div>
    `;
  }
  if (p.coverImage) {
    return `
      <div class="cover-box${p.coverMobileTall ? "" : " fit"} overflow-hidden mb-10 md:mb-16" style="margin-left:12px; margin-right:12px; border-radius:20px">
        <picture>
          ${p.coverImageMobile ? `<source media="(max-aspect-ratio: 1/1)" srcset="${p.coverImageMobile}" />` : ""}
          <img class="w-full h-full object-cover" src="${p.coverImage}" alt="${p.title[lang]}" ${p.coverPos ? `style="object-position:${p.coverPos}"` : ""} />
        </picture>
      </div>
    `;
  }
  return `
    <div class="px-6 md:px-10 pb-10 md:pb-16">
      <div class="max-w-5xl mx-auto">
        <div class="w-full aspect-[16/8] md:aspect-[16/7] rounded-2xl overflow-hidden" style="background:${tileGradients[index % tileGradients.length]}"></div>
      </div>
    </div>
  `;
}

function renderProjectBody(p) {
  if (p.cs) {
    return `<div class="px-6 md:px-10 pb-16 md:pb-24"><div class="max-w-3xl mx-auto">${p.cs.sections.map(csSection).join("")}</div></div>`;
  }
  return `
    <div class="px-6 md:px-10 pb-16 md:pb-24">
      <div data-reveal class="max-w-2xl mx-auto">
      ${p.isProtected ? `
        <div class="flex items-center gap-2 mb-6 font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          <i data-lucide="lock" class="w-[13px] h-[13px]"></i>
          <span>${dict[lang].locked_label} · ${dict[lang].locked_hint}</span>
        </div>` : ""}
      <p class="text-[15px] text-[var(--muted)] leading-relaxed">${p.desc[lang]}</p>
      </div>
    </div>
  `;
}

function renderProjectPage(p) {
  const idx = projects.findIndex((x) => x.id === p.id);
  return `
    ${renderProjectHeader(p)}
    ${renderProjectCover(p, idx)}
    ${renderProjectBody(p)}
    ${renderRelatedProjects(p)}
    ${renderProjectCTA()}
  `;
}

let currentProjectPageId = null;
let activeCanvasDrag = null;

function playCoverVideo() {
  const vid = document.querySelector("#projectPageBody video");
  if (vid) {
    vid.muted = true;
    const p = vid.play();
    if (p && p.catch) p.catch(() => {});
  }
}

function openProjectPage(id) {
  const p = projects.find((x) => x.id === id);
  if (!p) return;
  currentProjectPageId = id;

  const needsGate = p.gated && !unlockedIds.has(p.id);
  const body = document.getElementById("projectPageBody");
  body.innerHTML = needsGate ? renderGate() : renderProjectPage(p);
  lucide.createIcons();
  playCoverVideo();
  observeReveals(body);

  if (needsGate) {
    document.getElementById("gateForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("gatePassword").value;
      if (val === PROJECT_PASSWORD) {
        unlockedIds.add(p.id);
        body.innerHTML = renderProjectPage(p);
        lucide.createIcons();
        wireRelatedProjectClicks();
        wireLightboxClicks();
        wireCanvasViewers(body);
        wireZoomClicks();
        wireCoverVideo();
        observeReveals(body);
        playCoverVideo();
      } else {
        document.getElementById("gateError").classList.remove("hidden");
      }
    });
  } else {
    wireRelatedProjectClicks();
    wireLightboxClicks();
    wireCanvasViewers(body);
    wireZoomClicks();
    wireCoverVideo();
  }

  const page = document.getElementById("projectPage");
  page.classList.remove("hidden");
  page.scrollTop = 0;
  document.body.style.overflow = "hidden";
  if (location.hash.slice(1) !== id) history.pushState(null, "", "#" + id);
}

function wireRelatedProjectClicks() {
  document.querySelectorAll("[data-goto-protos]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const page = document.getElementById("projectPage");
      const el = document.getElementById("prototypes");
      if (el) page.scrollTo({ top: el.getBoundingClientRect().top + page.scrollTop - 80, behavior: "smooth" });
    });
  });
  document.querySelectorAll("[data-related-project]").forEach((card) => {
    card.addEventListener("click", () => openProjectPage(card.getAttribute("data-related-project")));
  });
}

let lightboxIndex = null;
let lightboxImages = CASE_IMAGES;
let lightboxGroup = "case";
const lightboxAlts = {};

function openLightbox(idx, images, group) {
  const list = images || CASE_IMAGES;
  if (idx == null || idx < 0 || idx >= list.length) return;
  lightboxImages = list;
  lightboxIndex = idx;
  lightboxGroup = group || "case";
  const imgEl = document.getElementById("lightboxImg");
  imgEl.src = lightboxImages[lightboxIndex];
  imgEl.alt = lightboxAlts[lightboxGroup + ":" + lightboxIndex] || "";
  const lb = document.getElementById("lightbox");
  lb.classList.remove("hidden");
  lb.classList.add("flex");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
  document.getElementById("lightbox").classList.remove("flex");
  lightboxIndex = null;
}

function lightboxStep(dir) {
  if (lightboxIndex == null) return;
  lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
  const imgEl = document.getElementById("lightboxImg");
  imgEl.src = lightboxImages[lightboxIndex];
  imgEl.alt = lightboxAlts[lightboxGroup + ":" + lightboxIndex] || "";
}

function wireLightboxClicks(root = document) {
  root.querySelectorAll("[data-lightbox-idx]").forEach((img) => {
    const group = img.getAttribute("data-lightbox-group") || "case";
    const idx = Number(img.getAttribute("data-lightbox-idx"));
    lightboxAlts[group + ":" + idx] = img.alt || "";
    if (img.dataset.lightboxWired) return;
    img.dataset.lightboxWired = "1";
    img.addEventListener("click", () => {
      const images = group === "about" ? ABOUT_GALLERY_IMAGES : CASE_IMAGES;
      openLightbox(idx, images, group);
    });
  });
}

/* ------------------------------------------------------------------ */
/* Zoom lightbox — fullscreen pan/zoom viewer for high-definition       */
/* images (opened by clicking a "zoomable" image)                      */
/* ------------------------------------------------------------------ */

function openZoomLightbox(src, alt) {
  const overlay = document.getElementById("zoomLightbox");
  const viewer = overlay.querySelector("[data-canvas-viewer]");
  const img = document.getElementById("zoomLightboxImg");
  overlay.classList.remove("hidden");
  overlay.classList.add("flex");
  wireCanvasViewers(overlay);
  const doFit = () => fitCanvasViewer(viewer);
  img.onload = doFit;
  img.src = src;
  img.alt = alt || "";
  requestAnimationFrame(doFit);
}

function closeZoomLightbox() {
  const overlay = document.getElementById("zoomLightbox");
  overlay.classList.add("hidden");
  overlay.classList.remove("flex");
}

function isZoomLightboxOpen() {
  return !document.getElementById("zoomLightbox").classList.contains("hidden");
}

// cover video: if autoplay is blocked or the visitor prefers less motion, show the finished screen
function wireCoverVideo() {
  document.querySelectorAll("[data-cover-video]").forEach((v) => {
    const still = () => { v.removeAttribute("autoplay"); v.pause(); v.poster = v.dataset.still; v.load(); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { still(); return; }
    const pr = v.play();
    if (pr) pr.catch((e) => { if (e.name === "NotAllowedError") still(); });
  });
}

function wireZoomClicks() {
  document.querySelectorAll("[data-zoom-src]").forEach((img) => {
    img.addEventListener("click", () => openZoomLightbox(img.getAttribute("data-zoom-src"), img.alt));
  });
}

document.getElementById("zoomLightboxClose").addEventListener("click", closeZoomLightbox);
document.getElementById("zoomLightbox").addEventListener("click", (e) => {
  if (e.target.id === "zoomLightbox") closeZoomLightbox();
});

/* ------------------------------------------------------------------ */
/* Pan/zoom "canvas" viewer (Figma-like navigation for image blocks)   */
/* ------------------------------------------------------------------ */

function fitCanvasViewer(viewer) {
  const img = viewer.querySelector("[data-canvas-img]");
  if (!img || !img.naturalWidth || !img.naturalHeight) return;
  const rect = viewer.getBoundingClientRect();
  // opens with the whole image visible; zoom goes in from there
  const coverScale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
  const scale = Math.min(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
  const x = (rect.width - img.naturalWidth * scale) / 2;
  const y = (rect.height - img.naturalHeight * scale) / 2;
  viewer._canvasState = { scale, x, y, minScale: scale, maxScale: coverScale * 6 };
  applyCanvasTransform(viewer);
}

function applyCanvasTransform(viewer) {
  const img = viewer.querySelector("[data-canvas-img]");
  const st = viewer._canvasState;
  if (!img || !st) return;
  img.style.transform = `translate(${st.x}px, ${st.y}px) scale(${st.scale})`;
}

function zoomCanvasViewer(viewer, factor, clientX, clientY) {
  const st = viewer._canvasState;
  if (!st) return;
  const rect = viewer.getBoundingClientRect();
  const cx = clientX != null ? clientX - rect.left : rect.width / 2;
  const cy = clientY != null ? clientY - rect.top : rect.height / 2;
  const newScale = Math.min(Math.max(st.scale * factor, st.minScale), st.maxScale);
  const ratio = newScale / st.scale;
  st.x = cx - (cx - st.x) * ratio;
  st.y = cy - (cy - st.y) * ratio;
  st.scale = newScale;
  applyCanvasTransform(viewer);
}

function wireCanvasViewers(container) {
  container.querySelectorAll("[data-canvas-viewer]").forEach((viewer) => {
    if (viewer.dataset.canvasWired) return;
    viewer.dataset.canvasWired = "1";

    const img = viewer.querySelector("[data-canvas-img]");
    const stage = viewer.querySelector("[data-canvas-stage]");
    const initFit = () => fitCanvasViewer(viewer);
    if (img.complete && img.naturalWidth) initFit();
    else img.addEventListener("load", initFit, { once: true });

    let touchPinch = null;

    viewer.addEventListener("mousedown", (e) => {
      if (e.target.closest("button") || !viewer._canvasState) return;
      e.preventDefault();
      activeCanvasDrag = { viewer, startX: e.clientX, startY: e.clientY, origX: viewer._canvasState.x, origY: viewer._canvasState.y };
      stage.classList.add("cursor-grabbing");
    });

    viewer.addEventListener(
      "wheel",
      (e) => {
        if (!viewer._canvasState) return;
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
        zoomCanvasViewer(viewer, factor, e.clientX, e.clientY);
      },
      { passive: false }
    );

    viewer.querySelector("[data-canvas-zoom-in]").addEventListener("click", () => zoomCanvasViewer(viewer, 1.25));
    viewer.querySelector("[data-canvas-zoom-out]").addEventListener("click", () => zoomCanvasViewer(viewer, 1 / 1.25));
    viewer.querySelector("[data-canvas-zoom-reset]").addEventListener("click", () => fitCanvasViewer(viewer));

    viewer.addEventListener(
      "touchstart",
      (e) => {
        if (!viewer._canvasState) return;
        if (e.touches.length === 1) {
          const t = e.touches[0];
          activeCanvasDrag = { viewer, startX: t.clientX, startY: t.clientY, origX: viewer._canvasState.x, origY: viewer._canvasState.y };
        } else if (e.touches.length === 2) {
          activeCanvasDrag = null;
          const [t1, t2] = e.touches;
          touchPinch = { dist: Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) };
        }
      },
      { passive: true }
    );

    viewer.addEventListener(
      "touchmove",
      (e) => {
        if (!viewer._canvasState) return;
        if (e.touches.length === 2 && touchPinch) {
          e.preventDefault();
          const [t1, t2] = e.touches;
          const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
          const midX = (t1.clientX + t2.clientX) / 2;
          const midY = (t1.clientY + t2.clientY) / 2;
          zoomCanvasViewer(viewer, dist / touchPinch.dist, midX, midY);
          touchPinch.dist = dist;
        } else if (e.touches.length === 1 && activeCanvasDrag && activeCanvasDrag.viewer === viewer) {
          e.preventDefault();
          const t = e.touches[0];
          const st = viewer._canvasState;
          st.x = activeCanvasDrag.origX + (t.clientX - activeCanvasDrag.startX);
          st.y = activeCanvasDrag.origY + (t.clientY - activeCanvasDrag.startY);
          applyCanvasTransform(viewer);
        }
      },
      { passive: false }
    );

    viewer.addEventListener("touchend", () => {
      activeCanvasDrag = null;
      touchPinch = null;
    });
  });
}

window.addEventListener("mousemove", (e) => {
  if (!activeCanvasDrag) return;
  const { viewer, startX, startY, origX, origY } = activeCanvasDrag;
  const st = viewer._canvasState;
  if (!st) return;
  st.x = origX + (e.clientX - startX);
  st.y = origY + (e.clientY - startY);
  applyCanvasTransform(viewer);
});

window.addEventListener("mouseup", () => {
  if (!activeCanvasDrag) return;
  const stage = activeCanvasDrag.viewer.querySelector("[data-canvas-stage]");
  if (stage) stage.classList.remove("cursor-grabbing");
  activeCanvasDrag = null;
});

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => lightboxStep(-1));
document.getElementById("lightboxNext").addEventListener("click", () => lightboxStep(1));
document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") closeLightbox();
});

function closeProjectPage() {
  document.getElementById("projectPage").classList.add("hidden");
  document.body.style.overflow = "";
  currentProjectPageId = null;
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
}

document.getElementById("btnProjectBack").addEventListener("click", closeProjectPage);
window.addEventListener("keydown", (e) => {
  if (isZoomLightboxOpen()) {
    if (e.key === "Escape") closeZoomLightbox();
    return;
  }
  if (lightboxIndex !== null) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lightboxStep(-1);
    if (e.key === "ArrowRight") lightboxStep(1);
    return;
  }
  if (e.key === "Escape" && currentProjectPageId) closeProjectPage();
});

function scrollToSection(id) {
  if (id === "hero") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  const el = document.getElementById(id);
  const y = el.getBoundingClientRect().top + window.scrollY - 68;
  window.scrollTo({ top: y, behavior: "smooth" });
}

document.getElementById("btnHome").addEventListener("click", () => scrollToSection("hero"));
document.getElementById("btnAbout").addEventListener("click", () => scrollToSection("about"));
document.getElementById("btnProjects").addEventListener("click", () => scrollToSection("projects"));
document.getElementById("btnContact").addEventListener("click", () => scrollToSection("contact"));
document.getElementById("btnHeroCta").addEventListener("click", () => scrollToSection("projects"));
document.getElementById("btnScrollDown").addEventListener("click", () => scrollToSection("contact"));

document.getElementById("btnLangPt").addEventListener("click", () => setLang("pt"));
document.getElementById("btnLangEn").addEventListener("click", () => setLang("en"));

function setLang(next) {
  lang = next;
  applyI18n();
  renderProjectsGrid();
  renderCareer();
  renderAboutWords();
  startCycle();
}

/* ------------------------------------------------------------------ */
/* Init                                                                 */
/* ------------------------------------------------------------------ */

document.getElementById("footerYear").textContent = "© " + new Date().getFullYear() + " Thaís Santos";

applyI18n();
renderLogos();
renderProjectsGrid();
renderCareer();
renderAboutWords();
startCycle();
observeReveals();
wireLightboxClicks();
tickClock();
setInterval(tickClock, 30000);
lucide.createIcons();

// Link direto para um case: thaissantos.work/#portal-parceiro
const projectFromHash = () => projects.find((p) => !p.hidden && p.id === location.hash.slice(1));
window.addEventListener("popstate", () => {
  const p = projectFromHash();
  if (p && p.id !== currentProjectPageId) openProjectPage(p.id);
  else if (!p && currentProjectPageId) closeProjectPage();
});
if (projectFromHash()) openProjectPage(projectFromHash().id);
