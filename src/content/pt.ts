import type { Content } from './types'

// Rules for what goes in here (as on the VIctory PRD): nothing that helps anyone obtain the game,
// no people, no machine paths, nothing under NDA, no names taken from the executable.
// Every number comes from the porto repository (PLAN.md, docs/STATUS.md) with its evidence level.

export const pt: Content = {
  meta: {
    htmlTitle: 'Porto — o port nativo',
    description:
      'Porto: a build de Xbox Series de um jogo de mundo aberto rodando nativa no PC, sem emular o console. O conceito, a proposta, o plano e o progresso.',
    updated: 'Atualizado em',
    lastMerge: 'Último merge:',
    tabs: {
      simple: { label: 'Simples', hint: 'para todo mundo' },
      advanced: { label: 'Avançado', hint: 'para quem desenvolve' },
    },
    language: 'Idioma',
    skip: 'Pular para o conteúdo',
    discord: 'Comunidade no Discord',
    youtube: 'Assista ao vivo no YouTube',
    prd: 'PRD do VIctory',
    footer: 'Porto é um projeto da comunidade, GPL-3.0. Os repositórios são privados; quem quer contribuir entra pelo Discord.',
    disclaimer:
      'O projeto **não distribui o jogo** nem nenhum arquivo dele, e não tem ligação com o desenvolvedor ou a editora. Para rodar, cada pessoa precisa da **sua própria cópia**.',
  },
  evidence: { measured: 'medido', estimate: 'estimativa', target: 'meta' },
  states: {
    done: 'feita',
    'in-progress': 'em andamento',
    free: 'livre',
    blocked: 'bloqueada',
    'needs-maintainer': 'aguarda decisão',
    open: 'aberta',
  },
  tracks: { bench: 'Bancada (M)', study: 'Estudos (E)', poc: 'Provas no VIctory (V)', core: 'Núcleo do Porto (N)' },
  progress: {
    title: 'Progresso do plano',
    done: 'feito',
    of: 'de',
    tasks: 'tarefas',
    inProgressNow: 'Em andamento agora',
    nothingInProgress: 'nada no momento',
    gatesTitle: 'Portões',
    gatesGreen: 'verdes',
    gateStates: {
      'not started': 'não começou',
      'in progress': 'em andamento',
      'at risk': 'em risco',
      green: 'verde',
      red: 'vermelho',
    },
    note: 'O progresso conta tarefas, não esforço: uma tarefa de estudo e o núcleo inteiro valem 1 cada.',
  },

  simple: {
    hero: {
      eyebrow: 'Porto · port nativo · GPL-3.0',
      title: 'Um jogo de console rodando nativo no PC, sem fingir que o PC é um console.',
      lead:
        'Hoje o jogo roda no PC através do **VIctory**, que imita o console peça por peça. Funciona, mas é lento. O **Porto** ensina o motor do próprio jogo a falar direto com o PC. A meta: **30 fps reais e travados**, em **qualquer placa de vídeo**, gastando **bem menos memória**.',
      ctaAdvanced: 'Ver o plano técnico',
      ctaDiscord: 'Entrar no Discord',
      ctaYoutube: 'Assista ao vivo no YouTube',
    },
    analogy: {
      title: 'A ideia em uma imagem',
      intro: 'O código do jogo já roda direto no processador do PC. O que pesa é a parte gráfica.',
      today: {
        title: 'Hoje: um intérprete para cada frase',
        text:
          'Cada vez que o jogo manda desenhar alguma coisa, um intérprete traduz o pedido do "idioma do console" para o "idioma do PC". São milhares de pedidos por quadro, e o intérprete atende **um por um**. Quanto mais coisa na tela, mais lento.',
      },
      porto: {
        title: 'Porto: o jogo aprende a falar PC',
        text:
          'Em vez de traduzir cada frase, a gente ensina o motor do jogo a pedir as coisas **direto no idioma do PC**. Para isso, trocamos algumas funções do próprio motor por versões nossas, na memória, enquanto o jogo carrega. O arquivo do jogo nunca é alterado.',
      },
      punch: 'Menos intérprete, menos espera: o custo deixa de crescer a cada objeto desenhado.',
    },
    why: {
      title: 'Por que isso é preciso',
      intro: 'Os números de hoje, medidos numa cena de referência (andando em círculos na rua) numa máquina só:',
      stats: [
        { value: '15–16 fps', label: 'na cena de referência, com a emulação atual', evidence: 'measured' },
        { value: '~40 µs', label: 'de processador gastos em cada objeto desenhado, e o custo cresce com a quantidade', evidence: 'measured' },
        { value: '~26,5 GB', label: 'de memória RAM ocupados, porque cada dado existe em duas ou três cópias', evidence: 'measured' },
        { value: '7 tentativas', label: 'de deixar a tradução mais barata terminaram sem ganho', evidence: 'measured' },
      ],
      note: 'Conclusão: a tradução não fica barata o suficiente. É preciso tirá-la do caminho.',
    },
    goals: {
      title: 'O que a gente quer entregar',
      intro: 'As metas do projeto. Elas podem mudar se os resultados mostrarem outro caminho.',
      items: [
        { title: '30 fps reais e travados', text: 'O jogo foi feito para 30 quadros por segundo, e a física depende disso. A meta é 30 estáveis, quadro a quadro, não uma média.', evidence: 'target' },
        { title: 'Qualquer placa de vídeo', text: 'AMD, NVIDIA e Intel. Recursos de uma marca só entram como opcionais.', evidence: 'target' },
        { title: 'Muito menos memória', text: 'De ~26,5 GB para algo perto de 10–13 GB, para caber em máquinas com 16 GB de RAM.', evidence: 'estimate' },
        { title: 'Recursos de PC por cima', text: 'FSR, DLSS e XeSS. Geração de quadros só **acima** de 30, nunca como muleta para chegar a 30.', evidence: 'target' },
        { title: 'Ray tracing de verdade', text: 'No fim, a fidelidade visual do console com ray tracing nas placas que têm. Sem ray tracing, um modo mais leve continua existindo.', evidence: 'target' },
      ],
    },
    road: {
      title: 'Como a gente chega lá',
      intro: 'Antes de construir, a gente **mede e prova** cada ideia. Cada etapa só abre quando a anterior mostra números.',
      stages: [
        { title: 'Bancada', text: 'Arrumar as ferramentas de medição para que muita gente consiga testar do mesmo jeito.', when: 'agora' },
        { title: 'Estudos', text: 'Entender por dentro como o motor do jogo funciona: onde ele desenha, onde guarda memória, como sincroniza.', when: 'agora' },
        { title: 'Provas no VIctory', text: 'Testar cada ideia dentro do VIctory, desligada por padrão, até ela provar que funciona e quanto custa.', when: 'começando' },
        { title: 'Núcleo do Porto', text: 'Com as provas aprovadas, construir o backend nativo de verdade, passo a passo, medindo a cada passo.', when: 'depois dos portões' },
        { title: 'Fidelidade e alcance', text: 'Ray tracing nativo, recursos de PC, perfis para máquinas com pouca memória.', when: 'por último' },
      ],
    },
    expect: {
      title: 'O que esperar, com honestidade',
      intro: 'Sem promessa vazia:',
      items: [
        '**Ainda não dá para jogar com o Porto.** Ele está no começo da execução; o jogo continua rodando pelo VIctory.',
        'A meta pessoal do mantenedor é **1 a 2 meses**, mas quem decide são os números: os documentos técnicos estimam "meses" para as partes mais difíceis.',
        'Se uma medição mostrar que 30 fps não dá numa cena, a meta daquela cena é revista **antes** de gastar meses construindo.',
        'Diferença menor que 5% é ruído. Nada é anunciado como ganho sem medição.',
      ],
    },
    notIs: {
      title: 'O que o Porto não é',
      items: [
        'Não é um download do jogo, nem um executável modificado. Nada do jogo é distribuído, nunca.',
        'Não é um emulador novo: é o contrário, é tirar a emulação do caminho.',
        'Não é geração de quadros disfarçada de desempenho.',
      ],
    },
    help: {
      title: 'Quer ajudar?',
      intro: 'Tem trabalho para muitos perfis, e cada tarefa tem um escopo fechado e um dono por vez.',
      items: [
        { title: 'Testar e medir', text: 'Rodar cenas de teste no seu PC e mandar os números. Quanto mais variedade de hardware, melhor.' },
        { title: 'Engenharia reversa', text: 'Entender as estruturas do motor e documentar o que cada parte faz.' },
        { title: 'Programar', text: 'Rust e D3D12: o motor de ganchos, a memória, os descritores, a apresentação.' },
        { title: 'Revisar e documentar', text: 'Ler propostas, apontar falhas, deixar tudo claro para quem chega.' },
      ],
      cta: 'A porta de entrada é o Discord. Para rodar o jogo de hoje: sua própria cópia (~50 GB) e 32 GB de RAM ou mais; com 16 GB dá para ajudar em engenharia reversa e revisão.',
    },
    faq: {
      title: 'Perguntas frequentes',
      items: [
        { q: 'Por que não usar geração de quadros para chegar a 30?', a: 'Porque ela só inventa quadros intermediários: o jogo continuaria simulando devagar. A meta são 30 quadros reais; a geração entra como extra, acima disso.' },
        { q: 'Por que D3D12 e não Vulkan?', a: 'O jogo foi escrito para uma variante de D3D12, e tudo o que já existe e foi medido é D3D12. Vulkan só depois que o port em D3D12 estiver pronto, e só se uma medição mostrar ganho.' },
        { q: 'Vai funcionar na minha placa?', a: 'A meta é qualquer placa com Shader Model 6.6 e um processador com AVX2. Cada recurso especial (ReBAR, ray tracing) tem um caminho alternativo.' },
        { q: 'O plano pode mudar?', a: 'Sim. O plano é vivo: quando um resultado contradiz o plano, quem muda é o plano, sempre por escrito e com os dados.' },
      ],
    },
  },

  advanced: {
    intro: {
      title: 'O plano técnico',
      lead:
        'O motor do jogo (build de Xbox Series 1.0.2.1) fala direto com um backend de PC, por **ganchos em memória** nas funções do próprio motor, sem emular a memória unificada do console e sem tradução por draw. O plano inteiro é uma spec viva no repositório `porto`; esta aba resume a v3.',
    },
    state: {
      title: 'Onde estamos (medido)',
      intro: 'Cena de referência: andando em círculos na rua, a partir de um save fixo, perfil Series S + FSR, sem limitador e sem geração de quadros. **Uma cena, uma máquina** (Ryzen 7 5700X, RX 9060 XT 16 GB, 64 GB DDR4-2933).',
      rows: [
        { metric: 'fps (`victory-native` main)', value: '~15–16 (61–66 ms por quadro)', evidence: 'measured' },
        { metric: 'centro da cidade (10–12 mil draws)', value: '~8–12 fps', evidence: 'estimate' },
        { metric: 'custo de CPU por draw', value: '~40–45 µs, linear com os draws', evidence: 'measured' },
        { metric: 'tradução (4 workers)', value: '~240–260 thread-ms por quadro, 84–87% do quadro', evidence: 'measured' },
        { metric: 'thread de submissão', value: '~43 ms por quadro, ainda sem quebra', evidence: 'measured' },
        { metric: 'GPU ocupada', value: '~43%', evidence: 'measured' },
        { metric: 'RAM privada / working set', value: '~26,5–27 GB / ~21 GB; 33,6 GB aos 25 min numa cena pesada', evidence: 'measured' },
        { metric: 'VRAM', value: '~10 GB na placa + ~13 GB de memória do sistema lida pela GPU', evidence: 'measured' },
        { metric: 'crash no carregamento', value: '3 de 6 carregamentos de controle (2026-11-30)', evidence: 'measured' },
        { metric: 'ray tracing emulado ligado', value: '4,4–4,8 fps, 108–114 ms de GPU', evidence: 'measured' },
      ],
      note: 'Dos 89,6 thread-ms do custo por draw que já sabemos medir (`mirror`, `keep_ref`, `readable`), só 35% do tempo dos workers está explicado; o resto é contabilidade da tradução, sem quebra.',
    },
    approach: {
      title: 'A abordagem: ganchos em memória',
      intro: 'Um processo só: o nosso executável carrega o do jogo na própria memória, e o código do jogo roda nativo na CPU.',
      points: [
        { title: 'Ganchar onde o estado é consumido', text: 'Os ganchos vão no flush, no draw e no dispatch, onde o motor consome o estado, e não nas ~500 funções que o produzem. O que acontece fora do flush ganha gancho próprio ou fica pass-through.' },
        { title: 'Um motor de ganchos de verdade', text: 'Tabela declarativa, relocador de prólogo que entende instruções `rip`-relativas, área de trampolins reservada cedo a ±2 GB da imagem, telemetria por thread desligada por padrão.' },
        { title: 'Nada do jogo guardado', text: 'Cada gancho confere o **hash** da janela original, nunca os bytes. Build diferente: ganchos desligados e o jogo roda no fallback emulado.' },
        { title: 'Executável modificado só por critério', text: 'Só se um defeito ou custo **medido** exigir mudar código inline em muitos lugares, gerado na máquina de cada um, e depois de uma análise legal. Recompilação, só se indispensável.' },
      ],
    },
    architecture: {
      title: 'Arquitetura do núcleo',
      intro: 'Quatro camadas, com a emulação do VIctory como fallback para o que ainda não é nativo.',
      layers: [
        { name: '0 · Base', what: 'loader, serviços do sistema, tradutor de shaders e cache, formatos, identidade de build', origin: 'reaproveitado do VIctory' },
        { name: '1 · Ganchos', what: 'tabela declarativa, relocador, trampolins, telemetria por thread', origin: 'nasce na prova V1' },
        { name: '2 · Modelo do motor', what: 'as estruturas do motor em Rust, só os campos usados, offsets por build', origin: 'nasce do oráculo (V4)' },
        { name: '3 · Backend nativo', what: 'memória por intenção, recursos e descritores de PC, gravador de comandos, barreiras, filas, apresentação a 30 fps', origin: 'novo' },
      ],
      notes: [
        'Ordem do núcleo: **memória → recursos → descritores → comandos**, com fps medido no fim de cada passo.',
        'Modo híbrido: a posse muda por **lista inteira ou por contexto**, nunca no meio de uma lista; na troca, todos os bits sujos são forçados.',
        'O mapa "endereço do jogo → recurso do host" continua existindo; o que some é a checagem **por draw**.',
        'A interface interna é escrita em conceitos do console, não em objetos D3D12, para Vulkan continuar possível depois.',
      ],
    },
    memory: {
      title: 'Memória: uma cópia só',
      intro: 'Hoje cada byte existe duas ou três vezes. Cada pool vai para onde estão seus leitores, por classe de máquina. Meta (estimativa): RAM privada de ~26,5 para ~10–13 GB.',
      head: ['Pool', 'Quem lê (uma cena)', '16 GB RAM + 8 GB VRAM', '≥ 32 GB + ≥ 12 GB'],
      rows: [
        ['heap de 32 bits e anel (185 MB)', 'CPU e GPU', 'RAM, no lugar', 'igual'],
        ['onion (~2,5 GB)', 'CPU muito, GPU', 'RAM', 'igual'],
        ['garlic (1,28 GB)', 'CPU escreve, GPU lê', 'aberto no lugar', '`GPU_UPLOAD` via ReBAR'],
        ['ST (1,79 GB reservados, ~313 MB vivos)', 'só GPU', 'VRAM, sem páginas na RAM', 'igual'],
        ['page pool + alias (até ~4 GB)', 'só GPU', 'VRAM com orçamento de tiles', 'VRAM cheia'],
      ],
      rules: [
        'Nenhum pool perde páginas na RAM sem rede de segurança, 0 toques da CPU em 5 cenas e um caminho de volta.',
        'O anel e o heap de 32 bits não vão para a placa: a CPU do jogo lê ali.',
        'Toda mudança de memória passa por um soak de 20–30 minutos.',
      ],
    },
    rt: {
      title: 'Ray tracing por hardware',
      intro: 'O jogo não usa uma API de ray tracing: a travessia é compute do próprio jogo, e só o teste de nó é instrução de hardware no console.',
      points: [
        'O builder de BVH do jogo é **tudo ou nada**: rodando pela metade, escreveu limites inválidos e derrubou o jogo.',
        'O plano é ganchar onde o jogo entrega geometria e instâncias ao builder, e construir as estruturas com DXR: BLAS estáticas em cache, dinâmicas com refit, TLAS por quadro, shaders de trace em `RayQuery`.',
        'A referência de correção é coerência física (sombra onde há oclusor, sem vazamento de luz), porque o builder emulado erra muito.',
      ],
      gates: [
        { id: 'R1', text: 'estruturas estáticas sem builder parcial: formato empacotado decodificado, ou etapas de reidratação isoladas sem corromper memória' },
        { id: 'R2', text: '100% das BLAS e instâncias aceitas pelo driver, antes de qualquer número de fps' },
        { id: 'R3', text: 'ray tracing emulado medido nas duas máquinas de teste, e a meta de fps com RT escrita por máquina' },
      ],
    },
    work: {
      title: 'Como o trabalho anda',
      intro: 'Quatro trilhas e cinco estágios. O núcleo só começa com os portões G1–G5 e G8 verdes.',
      tracks: [
        { prefix: 'E', name: 'Estudo', what: 'uma pergunta fechada → um documento ou uma sonda que só conta', where: 'engenharia reversa e sondas no `victory-native`' },
        { prefix: 'V', name: 'Prova de conceito', what: 'uma ideia do núcleo testada no VIctory: liga? quebra? quanto custa? o que prova?', where: '`victory-native`, atrás de uma chave desligada' },
        { prefix: 'N', name: 'Núcleo', what: 'o backend nativo de verdade', where: 'repositório `porto`, só depois dos portões' },
        { prefix: 'M', name: 'Bancada', what: 'o que deixa muita gente trabalhar junto: gates locais, harness, taxa de crash', where: 'os dois repositórios' },
      ],
      stages: [
        { name: '0 · Bancada', what: 'gates locais, decisão de `fmt`, testes instáveis, harness portável, taxa de crash', ends: 'G8 medido e M1–M6 fechadas' },
        { name: '1 · Estudos', what: 'engenharia reversa e sondas (E1–E17)', ends: 'cada estudo pelo seu critério de parada' },
        { name: '2 · Provas no VIctory', what: 'motor de ganchos → ganchos pass-through → piso do jogo e oráculo → um passe nativo', ends: 'G1–G5 + G8 verdes' },
        { name: '3 · Núcleo', what: 'o Porto nasce de um SHA do `victory-native`; backend nativo passo a passo', ends: '30 fps reais na cena de referência pelo backend nativo' },
        { name: '4 · Fidelidade e alcance', what: 'ray tracing nativo, recursos de PC, perfis 16/8 e 6 GB, a ferramenta do usuário', ends: 'segundo os portões R1–R3' },
      ],
    },
    gates: {
      title: 'Portões',
      intro: 'Critérios medidos no VIctory, com logs. Os limiares de imagem são escritos **antes** do run.',
      head: ['Portão', 'O quê', 'Critério', 'Se falhar'],
      items: [
        { id: 'G1', name: 'Cobertura dos ganchos', criterion: '0 chamadas vindas de funções não mapeadas em 5 cenas × 300 s', ifFails: 'mapear os chamadores novos; aquele caminho fica pass-through' },
        { id: 'G2', name: 'Modelo do contexto', criterion: 'oráculo diferencial: 0 divergências draw a draw, 3×300 s por cena', ifFails: 'o grupo que diverge fica pass-through' },
        { id: 'G3', name: 'Ganchos estáveis', criterion: '12 carregamentos + 3×300 s, crash não maior que o controle, fps ±5%', ifFails: 'revisar relocador e trampolins' },
        { id: 'G4', name: 'Piso do jogo', criterion: 'chamadas de lista engolidas: ≤ 25 ms na rua e ≤ 33 ms na cena densa', ifFails: 'a meta de 30 fps é revista antes de qualquer código do núcleo' },
        { id: 'G5', name: 'Um passe de ponta a ponta', criterion: 'um passe de compute e um gráfico gravados por nós; diferença de pixel abaixo do limiar; custo extrapolado < 33 ms', ifFails: 'parar em memória + descritores e reavaliar o núcleo de comandos' },
        { id: 'G6', name: 'Memória', criterion: '0 toques da CPU nas páginas retiradas; soak de 20 min sem device removed', ifFails: 'o pool volta ao caminho antigo com aviso' },
        { id: 'G7', name: 'Descritores', criterion: 'desenho do espelho por registro, versionado por quadro, conferido com o oráculo', ifFails: 'o núcleo desenha descritores do zero' },
        { id: 'G8', name: 'Estabilidade da bancada', criterion: 'crash no carregamento ≤ 1 em 20 no controle', ifFails: 'nenhuma prova é promovida; o crash vira a frente principal' },
        { id: 'G9', name: 'Segundo fabricante', criterion: 'G3 e G5 repetidos na máquina B (NVIDIA)', ifFails: 'o problema do fabricante vira tarefa antes do N4' },
      ],
      rule: 'O núcleo começa com **G1–G5 e G8** verdes. G6, G7 e G9 podem fechar em paralelo com o início do núcleo.',
    },
    path: {
      title: 'Caminho crítico',
      intro: 'O que serializa, e por quê: os ganchos precisam do motor; o oráculo precisa dos ganchos e do significado dos campos; um passe gravado por nós precisa do oráculo; o núcleo precisa dos portões.',
      chain: ['E17 + M9 → E1 (lote 1)', 'E1 → E2 (por grupo)', 'V1 → V2 (pass-through)', 'V2 + E2 → V4 (oráculo)', 'V4 → V5 (compute) → V6 (gráfico)', 'V2 → V3 (piso) → G4', 'M5 → G8', 'portões → N0 → N2 → N3 → N4 → N5 → N6 → N7 → N8'],
      serial: [
        { title: 'Arquivos grandes', text: '`host.rs`, `xmem.rs`, `shadow.rs`, `watch.rs`, `queue.rs`: um escritor por vez, reservado no claim da tarefa.' },
        { title: 'Tradutor de shaders', text: 'Mudanças de binding em janelas anunciadas, com aquecimento do cache em todas as máquinas.' },
        { title: 'A máquina de medição', text: 'Fila FIFO do harness; nenhum build nem Ghidra durante um run.' },
      ],
    },
    tasks: {
      title: 'Todas as tarefas',
      intro: 'Cada tarefa tem um arquivo com escopo fechado e critérios de aceite, e uma issue com o estado ao vivo. Uma tarefa, um dono: o claim é feito por um script que recusa tarefa ocupada ou bloqueada. Os nomes das tarefas estão em inglês, como no repositório.',
      all: 'Todas',
      empty: 'Nenhuma tarefa neste filtro.',
    },
    decisions: {
      title: 'Decisões (ADRs)',
      intro: 'Cada decisão tem um ADR com o raciocínio, as opções e a evidência.',
      items: [
        { id: '0001', title: 'D3D12; Vulkan só depois do port em D3D12, e só com ganho medido' },
        { id: '0002', title: 'Nativo no PC: sem emular a memória unificada, sem tradução por draw' },
        { id: '0003', title: 'Qualquer GPU; recurso de um fabricante só como opcional; piso AVX2 + SM 6.6' },
        { id: '0004', title: '30 fps reais e travados; geração de quadros só acima de 30' },
        { id: '0005', title: 'Ganchos em memória no mesmo processo' },
        { id: '0006', title: 'Nada do jogo é distribuído, nunca' },
        { id: '0009', title: 'Meta final: fidelidade do console com ray tracing por hardware' },
        { id: '0010', title: 'Fim da otimização da tradução por draw (7 tentativas sem ganho)' },
        { id: '0011', title: 'Medir o piso do jogo antes de construir o núcleo de comandos' },
        { id: '0012', title: 'Provar no VIctory antes de construir no Porto' },
        { id: '0013', title: 'Toda mudança de comportamento atrás de uma chave desligada' },
        { id: '0016', title: 'Ordem do núcleo: memória, recursos, descritores, comandos' },
        { id: '0017', title: 'Modo híbrido por lista inteira ou contexto' },
        { id: '0028', title: 'Sem CI hospedado enquanto privado: gates rodam localmente' },
        { id: '0029', title: 'O claim de uma tarefa é uma trava: uma tarefa, um dono' },
        { id: '0021', title: 'Política de `fmt`', proposed: true },
        { id: '0025', title: 'Branches de integração por frente', proposed: true },
      ],
      living: 'Qualquer decisão pode mudar quando os resultados pedirem: a mudança é um ADR novo que substitui o antigo, com os dados.',
    },
    contribute: {
      title: 'Como contribuir',
      intro: 'Os repositórios são privados: quem quer contribuir entra pelo Discord. Lá dentro, o fluxo é este:',
      steps: [
        { title: 'Escolha uma tarefa livre', text: '`pwsh tools/task.ps1 list`, ou a coluna "Free" do quadro de tarefas.' },
        { title: 'Faça o claim antes de tudo', text: '`pwsh tools/task.ps1 claim <ID> -Branch <branch> -Files <arquivos>`. Ele recusa tarefa ocupada, bloqueada, ou que precisa de um arquivo grande de outra pessoa.' },
        { title: 'Trabalhe na sua worktree', text: 'Prova de conceito no `victory-native`, atrás de uma chave desligada, num arquivo novo com uma linha no arquivo grande.' },
        { title: 'Entregue por PR', text: 'Classe A (documento), B (código atrás de chave) ou C (ligar por padrão, com A/B completo). Gates locais verdes, com o resumo colado. Ninguém mergeia o próprio PR.' },
      ],
      rules: [
        'Nada do jogo no repositório: nem assets, nem executável, nem código descompilado, nem strings extraídas.',
        'Sempre contra um controle da `main` na mesma máquina; A/B intercalado, ≥ 3 runs de 300 s por braço; < 5% é ruído.',
        'Nunca rodar o jogo como Administrador.',
        'Tudo no repositório em inglês.',
      ],
    },
    risks: {
      title: 'Riscos principais',
      items: [
        { title: 'Desempenho', text: 'O piso do jogo pode passar de 33 ms em cenas densas (G4). Aí a frente passa a ser a CPU do próprio jogo.' },
        { title: 'Ganchos', text: 'Presos à build 1.0.2.1; relocação de prólogo com casos raros; trampolins disputando a vizinhança da imagem.' },
        { title: 'Barreiras e filas', text: 'A tradução dos estados do console é inferida (B); um erro dá corrupção intermitente ou device removed.' },
        { title: 'Crash no carregamento', text: 'O watchdog do jogo mata o processo depois de ~30 s sem quadro; duas hipóteses vivas.' },
        { title: 'Pessoas', text: 'O mantenedor como ponto único (merge, máquina A, material sob NDA).' },
      ],
    },
    doNot: {
      title: 'Não fazer (aprendido medindo)',
      intro: 'Cada item foi medido ou quebrou alguma coisa. Reabrir um exige dados novos.',
      items: [
        'Otimizar a tradução por draw.',
        '`VICTORY_FRAME_INTERVAL_MS=0`, `SUBMIT_FRAMES=0`, `QUEUE_HOST_TEXTURES=0`, `panic = "abort"`.',
        'Pôr o anel ou o heap de 32 bits na placa; abrir no lugar o que recebe tiles.',
        'Rodar o builder de BVH do jogo pela metade.',
        'Comparar runs com orçamento de VRAM diferente do controle; ler fps com outro jogo, build ou Ghidra rodando.',
        'Testar geração de quadros antes de 30 fps reais.',
      ],
    },
  },
}
