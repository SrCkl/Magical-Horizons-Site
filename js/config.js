const SERVER_CONFIG = {
  serverName: 'Magical Horizons',
  tagline: 'Servidor Minecraft com modpack mágico e tecnológico',
  heroTitle: 'Magical Horizons: aventura, progresso e poder em um só mundo',
  heroDescription:
    'Entre em uma experiência com magia, máquinas, exploração e progressão VIP. Acesse com seu nick, conheça os planos e escolha o pacote ideal para sua jornada.',
  footerDescription: 'Portal oficial do servidor com modpack, guias, VIPs e sistema de resgate em modo demo.',

  guides: [
    {
      id: 'launcher',
      title: 'Como baixar o Technic Launcher',
      image: 'images/guide-technic-launcher.jpg',
      imageAlt: 'Print do Technic Launcher',
      placeholder: 'Coloque aqui um print ou arte do Technic Launcher.',
      steps: [
        'Acesse o site oficial do Technic Launcher.',
        'Baixe a versão compatível com o seu sistema operacional.',
        'Finalize a instalação normalmente no seu computador.',
        'Abra o launcher e faça login antes de instalar o modpack.'
      ]
    },
    {
      id: 'modpack',
      title: 'Como baixar o Modpack',
      image: 'images/guide-modpack.jpg',
      imageAlt: 'Print da página do modpack',
      placeholder: 'Coloque aqui um print do modpack na plataforma ou no site do servidor.',
      steps: [
        'Copie o link ou nome exato do modpack informado pelo servidor.',
        'Pesquise o modpack dentro do launcher ou abra a página oficial.',
        'Confirme a versão correta antes de instalar.',
        'Aguarde o download completo dos arquivos.'
      ]
    },
    {
      id: 'technic-z',
      title: 'Como instalar Technic Z',
      image: 'images/guide-technic-z.jpg',
      imageAlt: 'Print da instalação do Technic Z',
      placeholder: 'Coloque aqui um print do botão instalar ou do launcher pronto.',
      steps: [
        'Na página do modpack, clique em instalar.',
        'Espere o launcher baixar todos os arquivos necessários.',
        'Depois do download, clique em jogar.',
        'Confirme memória, versão e Java se for preciso.'
      ]
    },
    {
      id: 'manual',
      title: 'Como instalar o Modpack manualmente',
      image: 'images/guide-manual.jpg',
      imageAlt: 'Print da instalação manual do modpack',
      placeholder: 'Coloque aqui um print da pasta mods/config do modpack manual.',
      steps: [
        'Baixe o arquivo compactado do modpack manual.',
        'Extraia os arquivos para a pasta da instância ou do Minecraft.',
        'Copie pastas como mods, config, scripts e resourcepacks.',
        'Verifique a versão do Forge ou loader antes de iniciar.'
      ]
    },
    {
      id: 'server',
      title: 'Como entrar no servidor',
      image: 'images/guide-server.jpg',
      imageAlt: 'Print da tela de multiplayer do servidor',
      placeholder: 'Coloque aqui um print do botão entrar no servidor.',
      steps: [
        'Abra o jogo com o modpack instalado.',
        'Entre no multiplayer e adicione o IP correto do servidor.',
        'Salve o servidor na lista e clique para entrar.',
        'Caso necessário, confira whitelist, versão e mods obrigatórios.'
      ]
    }
  ],

  vipPlans: [
    {
      id: 'silver',
      name: 'VIP Silver',
      color: '#d1d5db',
      price: 'R$ 10,00',
      duration: '30 dias',
      description: 'Comece sua jornada com vantagem. Ideal para quem quer evoluir mais rápido desde o início, o VIP Silver entrega os recursos essenciais para sair na frente dos outros jogadores.',
      perfectFor: 'Jogadores iniciantes que querem acelerar o progresso sem complicação.',
      activationKit: 'Kit de ativação Silver + kit diário para dar o impulso inicial na sua jornada.',
      benefits: [
        'Acesso à Loja VIP',
        'Sem cooldown de teleporte',
        'Comandos VIP básicos',
        'Kit de ativação + kit diário',
        '4 sethomes disponíveis',
        'Tag VIP exclusiva',
        'Cores no chat'
      ],
      kitItems: [
        'Armadura e ferramentas para início forte',
        'Itens de utilidade para exploração',
        'Recursos de progressão inicial',
        'Bônus práticos para facilitar o começo'
      ],
      specialItems: [
        'Acesso à loja VIP',
        'Mobilidade com teleporte sem cooldown',
        'Chat com visual exclusivo'
      ],
      image: 'images/kits/silver-kit.png',
      imageAlt: 'Imagem do kit VIP Silver'
    },
    {
      id: 'gold',
      name: 'VIP Gold',
      color: '#f59e0b',
      price: 'R$ 19,90',
      duration: '30 dias',
      description: 'Mais poder, mais eficiência, mais resultados. O VIP Gold é o próximo passo para quem já entendeu o jogo e quer otimizar cada ação dentro do servidor.',
      perfectFor: 'Jogadores ativos que querem crescer rápido e dominar mecânicas.',
      activationKit: 'Kit Gold melhorado, com recompensas superiores e mais conforto para o dia a dia.',
      benefits: [
        'Todos os benefícios do Silver',
        'Mais homes para mobilidade avançada',
        'Kits melhorados e recompensas superiores',
        'Acesso a comandos VIP adicionais',
        'Melhor desempenho na progressão'
      ],
      kitItems: [
        'Kit melhorado em relação ao Silver',
        'Itens extras de mobilidade e utilidade',
        'Recursos mais fortes para progressão',
        'Suporte maior para evolução no servidor'
      ],
      specialItems: [
        'Mais eficiência na rotina de farm',
        'Melhoria geral de progressão',
        'Vantagens extras em relação ao plano inicial'
      ],
      image: 'images/kits/gold-kit.png',
      imageAlt: 'Imagem do kit VIP Gold'
    },
    {
      id: 'diamond',
      name: 'VIP Diamond',
      color: '#60a5fa',
      price: 'R$ 45,00',
      duration: '30 dias (1 mês)',
      description: 'Status elevado e vantagens econômicas reais. Aqui o jogo começa a mudar: o VIP Diamond entrega benefícios estratégicos que impactam diretamente sua evolução e economia no servidor.',
      perfectFor: 'Quem quer destaque, influência e crescimento consistente.',
      activationKit: 'Kit Diamond com foco em progressão forte, economia e vantagens avançadas.',
      benefits: [
        'Tudo do Gold + vantagens avançadas',
        'Loja VIP',
        '8 sethomes disponíveis',
        'Comandos VIP avançados',
        'Bônus extras na loja VIP',
        'Vantagens econômicas adicionais'
      ],
      kitItems: [
        'Equipamentos e recursos de nível avançado',
        'Itens para acelerar sua economia',
        'Suprimentos para dominar o mapa',
        'Kit robusto para crescimento consistente'
      ],
      specialItems: [
        'Mais impacto econômico no servidor',
        'Comandos avançados exclusivos',
        'Progressão superior ao Gold'
      ],
      image: 'images/kits/diamond-kit.png',
      imageAlt: 'Imagem do kit VIP Diamond'
    },
    {
      id: 'netherite',
      name: 'VIP Netherite',
      color: '#fb7185',
      price: 'R$ 69,90',
      duration: '30 dias',
      description: 'Domine o servidor com autoridade. O VIP Netherite é para quem joga sério: você recebe prioridade, acesso ampliado e recursos que colocam você acima da média.',
      perfectFor: 'Jogadores avançados que querem controle e performance máxima.',
      activationKit: 'Kit Netherite com foco em máquinas, poder e grande vantagem competitiva.',
      benefits: [
        'Tudo do Diamond + acesso premium',
        'Prioridade em recursos VIP',
        'Kits poderosos e máquinas',
        'Mais eficiência e vantagem competitiva',
        'Expansão de homes e comandos'
      ],
      kitItems: [
        'Kit premium com recursos poderosos',
        'Máquinas e itens de alto valor',
        'Ferramentas para desempenho avançado',
        'Suporte completo para gameplay de alto nível'
      ],
      specialItems: [
        'Prioridade em recursos VIP',
        'Acesso ampliado a sistemas do servidor',
        'Vantagem competitiva acima da média'
      ],
      image: 'images/kits/netherite-kit.png',
      imageAlt: 'Imagem do kit VIP Netherite'
    },
    {
      id: 'mythic',
      name: 'VIP Mythic',
      color: '#c084fc',
      price: 'R$ 200,00',
      duration: 'Até o próximo reset (6–10 meses)',
      description: 'O ápice do servidor. Elite absoluta. O Mythic não é só um VIP — é um status. Quem tem, domina: benefícios máximos, presença marcante e acesso total ao melhor do servidor.',
      perfectFor: 'Jogadores que querem ser referência dentro do servidor.',
      activationKit: 'Kit Mythic com acesso ao topo do servidor, vantagens raras e recursos de endgame.',
      benefits: [
        'Todos os benefícios anteriores',
        'Máximo acesso a comandos VIP',
        '20 homes para controle total',
        'Benefícios exclusivos e raros',
        'Destaque absoluto no servidor',
        'Recursos de endgame liberados'
      ],
      kitItems: [
        'Kit VIP Mythic completo',
        'Itens raros e de endgame',
        'Recursos premium para domínio total',
        'Pacote definitivo de progressão'
      ],
      specialItems: [
        'Comandos VIP no nível máximo',
        'Benefícios exclusivos e raros',
        'Maior destaque e presença no servidor'
      ],
      image: 'images/kits/mythic-kit.png',
      imageAlt: 'Imagem do kit VIP Mythic'
    }
  ],

  generalBenefits: [
    'Planos pensados para acelerar sua evolução no servidor.',
    'Kits de ativação e vantagens úteis desde o início da jornada.',
    'Mais mobilidade, praticidade e conforto para jogar.',
    'Acesso a benefícios visuais, comandos e recursos especiais.',
    'Opções que vão do progresso inicial até o endgame.'
  ],

  serverAdvantages: [
    'Mais homes para organização e controle do mapa.',
    'Teleporte mais eficiente para otimizar sua rotina.',
    'Kits e recursos especiais para evoluir mais rápido.',
    'Vantagens econômicas para melhorar sua progressão.',
    'Mais destaque, presença e autoridade dentro do servidor.'
  ],

  comparisonFeatures: [
    {
      name: 'Loja VIP',
      values: { silver: true, gold: true, diamond: true, netherite: true, mythic: true }
    },
    {
      name: 'SetHomes',
      values: { silver: '4', gold: '6', diamond: '8', netherite: '12', mythic: '20' }
    },
    {
      name: 'Comandos VIP',
      values: { silver: 'Básicos', gold: 'Intermediários', diamond: 'Avançados', netherite: 'Premium', mythic: 'Máximo' }
    },
    {
      name: 'Teleportes sem cooldown',
      values: { silver: true, gold: true, diamond: true, netherite: true, mythic: true }
    },
    {
      name: 'Kits / recompensas',
      values: { silver: 'Inicial', gold: 'Melhorado', diamond: 'Avançado', netherite: 'Poderoso', mythic: 'Máximo' }
    },
    {
      name: 'Máquinas ou itens especiais',
      values: { silver: 'Básicos', gold: 'Extras', diamond: 'Avançados', netherite: 'Premium', mythic: 'Exclusivos' }
    },
    {
      name: 'Vantagens econômicas',
      values: { silver: 'Leves', gold: 'Boas', diamond: 'Altas', netherite: 'Muito altas', mythic: 'Elite' }
    },
    {
      name: 'Destaque no servidor',
      values: { silver: 'Baixo', gold: 'Médio', diamond: 'Alto', netherite: 'Muito alto', mythic: 'Máximo' }
    }
  ],

  validCodes: {
    SILVER2026: 'Código válido! VIP Silver preparado para resgate no modo demo.',
    GOLD2026: 'Código válido! VIP Gold preparado para resgate no modo demo.',
    DIAMOND2026: 'Código válido! VIP Diamond preparado para resgate no modo demo.',
    NETHERITE2026: 'Código válido! VIP Netherite preparado para resgate no modo demo.',
    MYTHIC2026: 'Código válido! VIP Mythic preparado para resgate no modo demo.'
  }
};
