/* =====================================================================
   biodeltafabiosilva — CATÁLOGO E REGRAS (dados, não código)
   ---------------------------------------------------------------------
   Para INCLUIR UM PRODUTO NOVO:
     1) adicione um item em PRODUTOS (code único, mesmo code na tabela
        bio_produtos do SOU Data Core — destino + padrões de compra);
     2) se ele deve ser recomendado pelo quiz, adicione uma regra em REGRAS
        (a primeira regra que casar vence; ordem importa);
     3) pronto — a página, o gate e o painel #/bio passam a conhecê-lo.
   Nada mais precisa mudar. Não edite app.js para incluir produto.
   ===================================================================== */
window.BIO = {
  perfil: {
    nome: "Delta Fábio Silva",
    handle: "@deltafabiosilva",
    cargo: "Delegado · Professor",
    tagline: ["Responda 5 perguntas e eu te digo", "o caminho mais curto até a farda."],
    // foto recortada (fundo transparente) — hero usa o busto; og.jpg usa a inteira
    foto: "assets/delta-busto.webp",
    fotoFallback: "assets/delta-silhueta.svg",
  },

  // API de ingestão (SOU Data Core · edge function bio-lead)
  api: "https://dqpxugdhlgafvddavzzp.supabase.co/functions/v1/bio-lead",
  origem: "bio_deltafabiosilva",

  // ------------------------------------------------------------------
  // MODO DA PÁGINA (17/09/2026 — captação das lives; desde 19/11 só PC-AM e PRF)
  //   "lives"    → o chat da Anne abre sozinho, a pergunta da farda entrega o
  //                link de captação na hora e o catálogo de produtos fica oculto.
  //   "catalogo" → comportamento original: quiz de 5 toques + gate + catálogo.
  // Depois do carrinho (01/10) é só trocar para "catalogo" — nada mais muda.
  // ------------------------------------------------------------------
  modo: "lives",

  // Redes — links chegam depois (Fábio); vazio = ícone não aparece
  redes: [
    { id: "instagram", label: "Instagram", url: "https://www.instagram.com/deltafabiosilva" },
    { id: "youtube",   label: "YouTube",   url: "" },
    { id: "tiktok",    label: "TikTok",    url: "" },
    { id: "spotify",   label: "Spotify",   url: "" },
  ],

  // Botões fixos de WhatsApp — números chegam depois (Fábio)
  whatsapp: [
    { titulo: "Quero ser aluno do Delta", sub: "FALE COM A ANNE · WHATSAPP", numero: "", msg: "Oi Anne! Vim pelo link da bio do Delta Fábio e quero saber mais sobre as mentorias." },
    { titulo: "Já sou aluno · suporte",   sub: "CURSOS E MENTORIAS",         numero: "", msg: "Oi! Sou aluno e preciso de suporte." },
  ],

  // ------------------------------------------------------------------
  // PRODUTOS — ordem = ordem do catálogo na página
  // tipo: "anne" (Elite → lead entra na régua da Anne) | "externo" (link oficial, sem Anne)
  // cta: texto do botão principal; url: destino (Hubla/oficial); utm: acrescentado na url
  // sigla: 2-4 caracteres da insígnia do card (usada até existir capa); capa: imagem (assets/) ou null → gradiente `tema`
  // ------------------------------------------------------------------
  produtos: [
    {
      code: "elite_prf",
      sigla: "PRF",
      nome: "Mentoria Elite PRF",
      eyebrow: "MENTORIA · NÍVEL SUPERIOR",
      resumo: "Acompanhamento de perto até a aprovação",
      desc: "Direcionamento semanal, correção de rota, simulados no estilo da banca e suporte direto do time do Delta até o dia da prova. Para quem quer tratar a farda como projeto, não como sorte.",
      preco: "12x de R$ 159,77",
      precoNota: "ou à vista com a Anne",
      cta: "Quero minha vaga na Elite PRF",
      url: "https://hub.la/r/elite_prf_anneia_cartao",
      tipo: "anne",
      tema: "marinho",
      capa: "assets/capa-elite_prf.webp",
      pitch: "{nome}, pelo que você me contou, você não precisa de mais conteúdo solto. Precisa de alguém do lado corrigindo a rota toda semana até a prova. A Elite PRF é exatamente isso.",
    },
    {
      code: "elite_prf_adm",
      sigla: "ADM",
      nome: "Mentoria Elite PRF Administrativo",
      eyebrow: "MENTORIA · NÍVEL MÉDIO",
      resumo: "A porta de entrada na PRF sem diploma",
      desc: "Preparação completa para o cargo administrativo da PRF: nível médio, mesma instituição, mesma farda. Cronograma, aulas, simulados e acompanhamento do time do Delta.",
      preco: "12x de R$ 119,76",
      precoNota: "",
      cta: "Quero minha vaga na Elite PRF ADM",
      url: "https://hub.la/r/elite_prf_adm_anneia_cartao",
      tipo: "anne",
      tema: "marinho",
      capa: "assets/capa-elite_prf_adm.webp",
      pitch: "{nome}, com ensino médio você já pode entrar na PRF pelo cargo administrativo. É a rota mais curta pra farda — e a Elite PRF ADM foi montada exatamente pra esse concurso.",
    },
    {
      code: "playpassei",
      sigla: "▶",
      nome: "Play Passei",
      eyebrow: "PLATAFORMA · ESTUDO POR MÚSICAS",
      resumo: "Memorize a matéria ouvindo",
      desc: "Músicas que ensinam o conteúdo dos concursos: no trânsito, na academia, no plantão. Mais de 600 faixas em 13 disciplinas, no seu celular, com modo offline.",
      preco: "12x de R$ 29,72",
      precoNota: "cupom PLAY10 · garantia de 15 dias",
      cta: "Conhecer o Play Passei",
      url: "https://playpassei.com.br/",
      tipo: "externo",
      tema: "violeta",
      capa: "assets/capa-playpassei.webp",
      pitch: "{nome}, com pouco tempo por dia o que salva é estudar nos intervalos que ninguém usa. O Play Passei transforma a matéria em música — você memoriza no trânsito, na academia, no plantão.",
    },
    {
      code: "souquestoes",
      sigla: "?",
      nome: "Sou Questões",
      eyebrow: "GRÁTIS · PRATIQUE COM IA",
      resumo: "Treine com questões corrigidas por IA",
      desc: "Plataforma de questões do Sou Concurseiro: filtre pelo seu concurso, resolva e receba correção comentada por IA. Comece grátis agora.",
      preco: "Grátis para começar",
      precoNota: "",
      cta: "Praticar de graça",
      url: "https://souquestoes.com.br/auth",
      tipo: "externo",
      tema: "grafite",
      capa: "assets/capa-souquestoes.webp",
      pitch: "{nome}, quem já fez prova sabe: o que decide é treino de questão. O Sou Questões te deixa praticar de graça, com correção por IA, no estilo da sua banca.",
    },
  ],

  // ------------------------------------------------------------------
  // QUIZ — 5 toques. Cada pergunta tem chave (vai em respostas.<chave>)
  // e opções {v: valor gravado, t: texto do botão}. "nome" é entrada livre.
  // ------------------------------------------------------------------
  quiz: {
    abertura: "Olá! 👋 Aqui é a Anne, assistente do Delta Fábio. Responda 5 perguntas rápidas e eu te indico o caminho mais curto até a sua farda.",
    inicio: "Bora começar 🚔",
    perguntas: [
      { chave: "nome", tipo: "texto", texto: "Fechado! Antes de tudo, como posso te chamar?", placeholder: "Escreva seu nome…" },
      { chave: "farda", texto: "Prazer, {nome}! Qual farda você quer vestir?", opcoes: [
        { v: "PRF", t: "PRF · Polícia Rodoviária Federal" },
        { v: "PF",  t: "PF · Polícia Federal" },
        { v: "PC",  t: "Polícia Civil" },
        { v: "PM",  t: "Polícia Militar" },
        { v: "INDECISO", t: "Ainda não decidi" },
      ]},
      { chave: "escolaridade", texto: "Boa escolha. Qual é a sua escolaridade hoje?", opcoes: [
        { v: "SUPERIOR", t: "Superior completo" },
        { v: "SUPERIOR", t: "Cursando o superior" },
        { v: "MEDIO",    t: "Ensino médio" },
      ]},
      { chave: "momento", texto: "E qual é o seu momento de estudo, {nome}?", opcoes: [
        { v: "ZERO",     t: "Começando do zero" },
        { v: "SEM_METODO", t: "Estudo, mas sem método" },
        { v: "REPROVOU", t: "Já fiz prova e não passei" },
        { v: "RETA_FINAL", t: "Reta final / revisão" },
      ]},
      { chave: "tempo", texto: "Última: quanto tempo por dia você consegue estudar?", opcoes: [
        { v: "MENOS_1H", t: "Menos de 1 hora" },
        { v: "1_3H",     t: "De 1 a 3 horas" },
        { v: "MAIS_3H",  t: "Mais de 3 horas" },
      ]},
    ],
    fechamento: "Perfeito, {nome}. Já sei exatamente o que indicar pra você. 🎯",
    gate: {
      titulo: "Sua recomendação está pronta",
      sub: "Deixa seu WhatsApp pra ver o que separei pra você.",
      botao: "Ver minha recomendação →",
    },
    despedida: "Qualquer dúvida é só me chamar aqui, {nome}. Rumo à farda! 🚔",
  },

  // ------------------------------------------------------------------
  // MODO "lives" — roteamento direto para as páginas de captação.
  // Cada opção aponta para um destino; destino tipo "whatsapp" abre o wa.me.
  // Trocar página de captação = trocar a url aqui. Nada em app.js.
  // ------------------------------------------------------------------
  lives: {
    // 19/11/2026 — só 2 concursos (PC-AM e PRF). 25/11: + Delegado de Polícia (só formado em Direito).
    tagline: ["Escolha o seu concurso e eu te levo", "direto para o lugar certo."],
    concierge: {
      titulo: "PC-AM, PRF ou Delegado?",
      sub: "Fale com a Anne, minha assistente. Ela te leva para o lugar certo em um minuto.",
    },
    abertura: "Olá! 👋 Aqui é a Anne, assistente do Delta Fábio. Me diz qual é o seu concurso que eu te levo direto para o lugar certo.",
    perguntaNome: { texto: "Antes de tudo, como posso te chamar?", placeholder: "Escreva seu nome…" },
    perguntaFarda: "Prazer, {nome}! Qual é o seu concurso?",
    despedida: "Qualquer dúvida é só me chamar aqui, {nome}. Rumo à farda! 🚔",
    opcoes: [
      { v: "PC_AM", t: "PC-AM · Polícia Civil do Amazonas", destino: "live_pcam" },    // 30/11: página da sala secreta (antes: black_pcam; antes: grupo_pcam)
      { v: "PRF",   t: "PRF · Polícia Rodoviária Federal",  destino: "live_prf" },      // 30/11: página da sala secreta (ele não quer webinário na bio; antes: web_prfblack, web_prf2027, grupo_prf)
      // 25/11: Delegado tem pergunta extra. "sim" → grupo Preparação Delegado; "não" → WhatsApp da Anne.
      { v: "DELEGADO", t: "Delegado de Polícia", pergunta: {
          chave: "formado_direito",
          texto: "{nome}, o cargo de Delegado exige formação em Direito. Você já é formado(a) em Direito?",
          opcoes: [
            { v: "SIM", t: "Sim, sou formado(a) em Direito", destino: "grupo_delegado" },
            { v: "NAO", t: "Ainda não", destino: "anne_delegado" },
          ],
      } },
    ],
    destinos: {
      // 30/11/2026 (pedido do Fábio): PC-AM vai para a página de inscrição da live "Sala Secreta PC-AM"
      // (cadastro → grupo de estudos, onde sai o link do YouTube). Passada a live, voltar para black_pcam.
      live_pcam: {
        tag: "SEU PRÓXIMO PASSO",
        titulo: "Sala Secreta PC-AM · ao vivo com o Delta",
        desc: "Segunda, 30/11, às 20h de Manaus (21h de Brasília), o Delta abre ao vivo a sala secreta sobre o concurso da Polícia Civil do Amazonas.",
        cta: "Garantir meu acesso à sala secreta",
        pitch: "{nome}, o Delta abre a sala secreta da PC-AM na segunda, 30/11, às 20h de Manaus (21h de Brasília). O link sai só no grupo. Garanta o seu acesso:",
        url: "https://revolucaodoestudo.com.br/live-pcam/",
      },
      // 24/11/2026 (pedido do Fábio): PC-AM vai para a página da Black (turma de fundadores) em vez do grupo.
      // Grupo antigo, se precisar voltar: https://sndflw.com/i/vJIPvsikXTORq2HAVA8Z
      black_pcam: {
        tag: "SEU PRÓXIMO PASSO",
        titulo: "Mentoria Elite PC-AM · Turma de Fundadores",
        desc: "Investigador e Escrivão da Polícia Civil do Amazonas: de R$ 1.997 por R$ 797 no Pix ou 12x de R$ 79,74. Garantia de 7 dias.",
        cta: "Ver a condição da turma de fundadores",
        pitch: "{nome}, o Delta liberou a condição da turma de fundadores da Mentoria Elite PC-AM: mais de 60% de desconto. Assista ao recado dele e garanta a sua vaga:",
        url: "https://fabiomsam-cloud.github.io/acao-desconto-d69ecfc8/black-pcam/",
      },
      // 25/11/2026 (pedido do Fábio): PRF vai para o webinário da Black (prf2027, aula da live de 23/11).
      web_prf2027: {
        tag: "SEU PRÓXIMO PASSO",
        titulo: "Aula PRF 2027 · As 3 chaves para ser aprovado",
        desc: "Aula do Delta com as 3 chaves para ser aprovado na PRF começando agora.",
        cta: "Assistir à aula da PRF",
        pitch: "{nome}, PRF é o terreno do Delta. Ele gravou uma aula mostrando as 3 chaves para ser aprovado na PRF começando agora. Assista:",
        url: "https://fabiomsam-cloud.github.io/sou-webinario-52b91323/?w=prf2027",
      },
      // 30/11/2026 (pedido do Fábio: "nesse link da BIO não quero que direcione para webinário"): PRF vai para a
      // página de inscrição da live "Sala Secreta PRF" (cadastro → grupo de estudos). web_prfblack e web_prf2027 ficam guardados.
      live_prf: {
        tag: "SEU PRÓXIMO PASSO",
        titulo: "Sala Secreta PRF · ao vivo com o Delta",
        desc: "Segunda, 30/11, às 20h de Brasília, o Delta abre ao vivo a sala secreta sobre o concurso da PRF.",
        cta: "Garantir meu acesso à sala secreta",
        pitch: "{nome}, PRF é o terreno do Delta. Ele abre a sala secreta da PRF na segunda, 30/11, às 20h de Brasília. O link sai só no grupo. Garanta o seu acesso:",
        url: "https://revolucaodoestudo.com.br/live-prf/",
      },
      // 30/11/2026 (pedido do Fábio): PRF vai para o webinário "PRF: como estudar para o maior concurso da história"
      // (prfblack; no fim da aula a Anne entrega os mapas mentais). O destino web_prf2027 fica guardado acima.
      web_prfblack: {
        tag: "SEU PRÓXIMO PASSO",
        titulo: "Aula PRF · Como estudar para o maior concurso da história",
        desc: "Aula do Delta mostrando como estudar para a PRF. No fim da aula, você recebe os mapas mentais da PRF.",
        cta: "Assistir à aula da PRF",
        pitch: "{nome}, PRF é o terreno do Delta. Ele gravou uma aula mostrando como estudar para o maior concurso da história da PRF. Assista:",
        url: "https://fabiomsam-cloud.github.io/sou-webinario-52b91323/?w=prfblack",
      },
      // 25/11/2026: grupo PREPARAÇÃO DELEGADO na Sendflow (só para quem é formado em Direito).
      grupo_delegado: {
        tag: "SEU PRÓXIMO PASSO",
        titulo: "Grupo Preparação Delegado",
        desc: "Grupo do Delta no WhatsApp para quem é formado em Direito e quer ser Delegado de Polícia.",
        cta: "Entrar no Grupo Preparação Delegado",
        pitch: "{nome}, Delegado é a carreira do Delta. O grupo Preparação Delegado está aberto no WhatsApp para quem é formado em Direito. Entra:",
        url: "https://sndflw.com/i/4SXUAleyziaXLcjpITf4",
      },
      // 25/11/2026: quem quer Delegado e NÃO é formado em Direito fala com a Anne no WhatsApp.
      // A mensagem pronta não casa com nenhuma palavra-chave de agente (conferido 25/11) → agente padrão da Anne.
      anne_delegado: {
        tipo: "whatsapp",
        tag: "FALE COMIGO",
        titulo: "Falar com a Anne no WhatsApp",
        desc: "Me chama no WhatsApp que eu te mostro o caminho até Delegado de Polícia.",
        cta: "Chamar a Anne no WhatsApp",
        pitch: "{nome}, para Delegado o diploma de Direito é obrigatório. Me chama no WhatsApp que eu te mostro o caminho certo para você:",
        numero: "559231999420",
        msg: "Oi Anne! Vim pelo link da bio do Delta Fábio. Quero ser Delegado de Polícia, mas ainda não sou formado em Direito. Pode me ajudar?",
      },
      // grupo antigo da PRF, se precisar voltar: destino "grupo_prf"
      grupo_prf: {
        tag: "SEU PRÓXIMO PASSO",
        titulo: "Grupo de Estudos PRF",
        desc: "Grupo de estudos do Delta no WhatsApp para a PRF: plano de estudo, material e as aulas ao vivo.",
        cta: "Entrar no Grupo de Estudos PRF",
        pitch: "{nome}, PRF é o terreno do Delta. O grupo de estudos da PRF está aberto no WhatsApp — é lá que sai o plano de estudo e acontecem as aulas ao vivo. Entra:",
        url: "https://sndflw.com/i/mOYyuf302IWUHITiifsb",
      },
    },
  },

  // ------------------------------------------------------------------
  // REGRAS DE RECOMENDAÇÃO — primeira que casar vence.
  // when: {chave: [valores aceitos]} (todas as chaves precisam casar).
  // Última regra sem "when" = padrão.
  // ------------------------------------------------------------------
  regras: [
    { when: { farda: ["PRF", "INDECISO"], escolaridade: ["SUPERIOR"] }, produto: "elite_prf" },
    { when: { farda: ["PRF", "INDECISO"], escolaridade: ["MEDIO"] },    produto: "elite_prf_adm" },
    { when: { farda: ["PF", "PC", "PM"], momento: ["REPROVOU", "RETA_FINAL"] }, produto: "souquestoes" },
    { when: { farda: ["PF", "PC", "PM"] }, produto: "playpassei" },
    { produto: "elite_prf" },
  ],

  // Copy extra por resposta (opcional) — entra antes do pitch do produto
  nuances: {
    momento: {
      ZERO: "Começar do zero é vantagem: você ainda não pegou vício de estudo errado.",
      REPROVOU: "Reprovar uma vez não é sinal de fraqueza — é diagnóstico. Agora a gente corrige o que te derrubou.",
      RETA_FINAL: "Na reta final o jogo é revisão e questão, não conteúdo novo.",
    },
  },
};
