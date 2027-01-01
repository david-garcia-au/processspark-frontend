import type { BrPath } from "./br-paths";

type Copy = {
  label: string; title: string; heading: string; description: string;
  message: string; rows: [string, string][]; stages: string[]; steps: string[];
  question: string; answer: string;
};

export const commercial: Record<BrPath, Copy> = {
  "/": {
    "label": "Início",
    "title": "Automação de processos com IA para PMEs",
    "heading": "Do primeiro orçamento à entrega, saiba o que falta fazer.",
    "description": "Transforme e-mails em orçamentos, confira notas fiscais e acompanhe a produção em uma só plataforma para pequenas e médias empresas.",
    "message": "Precisamos de 40 peças até sexta.",
    "rows": [
      [
        "Pedido de cotação",
        "40 peças"
      ],
      [
        "Prazo solicitado",
        "Sexta-feira"
      ]
    ],
    "stages": ["Cotação", "Conferência", "Entrega"],
    steps: [
      "Prepare o orçamento com os dados do e-mail e os preços do catálogo.",
      "Confira as condições antes de enviar a proposta ao cliente.",
      "Acompanhe o pedido na fábrica e identifique atrasos antes da entrega."
    ],
    "question": "Por onde começar?",
    "answer": "Escolha uma tarefa que se repete toda semana. Compare o tempo gasto hoje e a quantidade de correções com os resultados de um primeiro teste."
  },
  "/platform": {
    "label": "Plataforma",
    "title": "Plataforma de automação empresarial com IA",
    "heading": "Uma plataforma para vendas, compras e produção.",
    "description": "Conecte pedidos, documentos e tarefas no ProcessSpark. Cada equipe recebe o que precisa para trabalhar e registra o que fez.",
    "message": "Quem está cuidando deste pedido?",
    "rows": [
      [
        "Pedido 814",
        "Aprovado"
      ],
      [
        "Produção",
        "A programar"
      ]
    ],
    "stages": ["Dados do pedido", "Regras de encaminhamento", "Histórico"],
    steps: [
      "Defina quais dados passam de vendas para a produção quando o cliente confirma o pedido.",
      "Configure responsáveis e regras para encaminhar as exceções a quem pode decidir.",
      "Consulte o histórico para saber quem fez cada alteração e quando."
    ],
    "question": "Preciso substituir meu ERP?",
    "answer": "Primeiro identificamos quais dados devem permanecer no ERP. A troca de informações depende das interfaces disponíveis e do escopo de integração."
  },
  "/solutions": {
    "label": "Soluções",
    "title": "Soluções de automação para empresas",
    "heading": "Qual tarefa mais atrasa a sua equipe?",
    "description": "Explore soluções para preparar orçamentos, conferir compras, registrar não conformidades e organizar o trabalho no chão de fábrica.",
    "message": "Ainda falta conferir esta compra.",
    "rows": [
      [
        "Pedido 182",
        "20 unidades"
      ],
      [
        "Nota fiscal",
        "22 unidades"
      ]
    ],
    "stages": ["Diagnóstico", "Revisão humana", "Teste"],
    steps: [
      "Selecione um processo e identifique onde há digitação repetida.",
      "Defina quais informações a IA pode extrair e quais decisões exigem revisão.",
      "Teste casos comuns e exceções com a equipe que executa a tarefa."
    ],
    "question": "Posso contratar uma solução por vez?",
    "answer": "Você pode começar com um processo específico e planejar as próximas etapas conforme os resultados e as necessidades de integração."
  },
  "/industries": {
    "label": "Setores",
    "title": "Automação para indústria e manutenção",
    "heading": "Da fábrica ao atendimento em campo.",
    "description": "Organize ordens de produção e de serviço, disponibilize instruções atualizadas e acompanhe o trabalho de operadores e técnicos.",
    "message": "A bomba já voltou a funcionar?",
    "rows": [
      [
        "Equipamento",
        "Bomba 04"
      ],
      [
        "Inspeção",
        "Concluída"
      ]
    ],
    "stages": ["Na fábrica", "Em campo", "Na próxima visita"],
    steps: [
      "Na fábrica, acompanhe as quantidades concluídas em cada operação.",
      "Em campo, registre a falha, o serviço executado e as evidências da inspeção.",
      "Use o histórico do equipamento para preparar a próxima intervenção."
    ],
    "question": "As equipes precisam usar o mesmo formulário?",
    "answer": "Não. Uma inspeção de manutenção pode pedir fotos e medições, enquanto uma operação de montagem registra quantidades e desvios."
  },
  "/about": {
    "label": "Sobre nós",
    "title": "Sobre a ProcessSpark no Brasil",
    "heading": "Automação que começa com a rotina da sua equipe.",
    "description": "Conheça a ProcessSpark e veja como trabalhamos com empresas que querem reduzir tarefas manuais em vendas, compras e operações.",
    "message": "Podemos começar com uma planilha?",
    "rows": [
      [
        "Processo atual",
        "Planilha"
      ],
      [
        "Primeiro teste",
        "Um pedido"
      ]
    ],
    "stages": ["Primeira conversa", "Implantação", "Avaliação"],
    steps: [
      "Mostre à nossa equipe um exemplo sem dados confidenciais e explique onde há retrabalho.",
      "Escolha se prefere configurar a plataforma, trabalhar conosco ou delegar a implantação.",
      "Revise o resultado com os usuários antes de ampliar o uso para outras áreas."
    ],
    "question": "Como funciona a primeira conversa?",
    "answer": "Você apresenta o problema e o resultado esperado. Avaliamos com você quais etapas podem ser automatizadas e quais devem continuar sob decisão humana."
  },
  "/industries/manufacturing": {
    "label": "Indústria",
    "title": "Software para gestão da produção industrial",
    "heading": "Veja onde a produção parou e por quê.",
    "description": "Acompanhe ordens de produção, treinamentos e desvios de qualidade no chão de fábrica sem depender da planilha do fim do turno.",
    "message": "Ainda faltam 12 peças para a montagem.",
    "rows": [
      [
        "Ordem 425",
        "60 peças"
      ],
      [
        "Concluídas",
        "48 peças"
      ]
    ],
    "stages": ["Roteiro", "Habilitação", "Qualidade"],
    steps: [
      "Organize a sequência das operações e as instruções de cada posto.",
      "Confira a habilitação do operador antes de liberar uma tarefa com treinamento obrigatório.",
      "Registre desvios durante a fabricação para que a qualidade investigue o lote afetado."
    ],
    "question": "Dá para testar em uma única linha?",
    "answer": "Sim. Escolha uma família de produtos, cadastre o roteiro de fabricação e acompanhe um turno antes de ampliar o uso."
  },
  "/industries/equipment-maintenance": {
    "label": "Manutenção",
    "title": "Software de manutenção de equipamentos",
    "heading": "Cada ordem de serviço com o histórico do equipamento.",
    "description": "Planeje a manutenção preventiva, atribua ordens de serviço aos técnicos e consulte inspeções, manuais e falhas anteriores em um só lugar.",
    "message": "A bomba voltou a vibrar.",
    "rows": [
      [
        "Ativo",
        "Bomba 12"
      ],
      [
        "Última troca",
        "Rolamento"
      ]
    ],
    "stages": ["Abertura da ordem", "Inspeção", "Histórico do ativo"],
    steps: [
      "Abra uma ordem com o equipamento, o sintoma e a prioridade do atendimento.",
      "Consulte intervenções anteriores e siga o checklist da inspeção no local.",
      "Registre medições, fotos e pendências para orientar a próxima visita."
    ],
    "question": "Como investigar uma falha recorrente?",
    "answer": "Consulte as ordens do mesmo ativo e compare sintomas, datas e intervenções. O técnico pode usar esses registros para decidir o que verificar primeiro."
  },
  "/solutions/quotes-rfqs": {
    "label": "Orçamentos",
    "title": "Sistema de orçamentos e propostas comerciais",
    "heading": "Transforme pedidos de cotação em orçamentos prontos para revisar.",
    "description": "Use IA para extrair itens e quantidades de e-mails, consultar o catálogo e preparar propostas comerciais para aprovação da equipe de vendas.",
    "message": "Qual o preço de 25 válvulas DN50?",
    "rows": [
      [
        "Válvula DN50",
        "25 unidades"
      ],
      [
        "Preço unitário",
        "R$ 180,00"
      ]
    ],
    "stages": ["Leitura do pedido", "Conferência dos itens", "Envio da proposta"],
    steps: [
      "Extraia a descrição, a quantidade e o prazo solicitado no e-mail do cliente.",
      "Compare os itens com o catálogo e revise referências ambíguas antes de definir o preço.",
      "Confira o total de R$ 4.500,00 e as condições de entrega antes do envio."
    ],
    "question": "E se o cliente usar outro código de produto?",
    "answer": "A equipe pode conferir a descrição e escolher a referência correta. Uma correspondência incerta precisa de revisão antes de virar proposta."
  },
  "/solutions/quality-management": {
    "label": "Qualidade",
    "title": "Não conformidades e ações corretivas",
    "heading": "Da não conformidade à verificação da eficácia.",
    "description": "Registre desvios de qualidade, contenha o problema e acompanhe ações corretivas com responsáveis, prazos e evidências por ocorrência.",
    "message": "O diâmetro ficou fora da tolerância.",
    "rows": [
      [
        "Lote 32",
        "Segregado"
      ],
      [
        "Análise de causa",
        "Pendente"
      ]
    ],
    "stages": ["Contenção", "Ação corretiva", "Verificação de eficácia"],
    steps: [
      "Identifique o lote afetado e documente a contenção imediata para evitar novas entregas.",
      "Investigue a causa e atribua as ações corretivas com prazo e responsável.",
      "Registre o resultado da verificação antes de encerrar a não conformidade."
    ],
    "question": "Separar o lote já resolve a não conformidade?",
    "answer": "A segregação contém o problema. Se a causa for uma ferramenta desgastada, por exemplo, revise o critério de troca e confira os lotes seguintes."
  },
  "/solutions/training-skills": {
    "label": "Treinamentos",
    "title": "Matriz de competências e treinamentos",
    "heading": "Saiba quem está habilitado para cada operação.",
    "description": "Organize a matriz de competências, acompanhe vencimentos e confira treinamentos obrigatórios antes de iniciar uma operação na fábrica.",
    "message": "Posso iniciar a soldagem?",
    "rows": [
      [
        "Treinamento",
        "Soldagem"
      ],
      [
        "Habilitação",
        "Vencida"
      ]
    ],
    "stages": ["Requisitos", "Avaliação", "Liberação"],
    steps: [
      "Relacione cada operação aos treinamentos exigidos para executá-la.",
      "Registre a conclusão, a avaliação prática e a validade da habilitação.",
      "Bloqueie o início da operação quando faltar uma qualificação obrigatória."
    ],
    "question": "Como planejar a próxima escala?",
    "answer": "Consulte a matriz por operação e confira quem tem a habilitação válida para o período. Programe as reciclagens antes do vencimento."
  },
  "/solutions/supplier-portal": {
    "label": "Portal do fornecedor",
    "title": "Portal do fornecedor e gestão de documentos",
    "heading": "Veja quais fornecedores estão com documentos vencidos.",
    "description": "Centralize o cadastro de fornecedores, acompanhe certificados e organize a avaliação de desempenho antes da próxima compra.",
    "message": "O certificado já foi renovado?",
    "rows": [
      [
        "Fornecedor",
        "Metal Sul"
      ],
      [
        "Certificado",
        "Vencido"
      ]
    ],
    "stages": ["Cadastro", "Renovação", "Avaliação"],
    steps: [
      "Defina os documentos exigidos para cada tipo de fornecimento.",
      "Solicite a atualização pelo portal e acompanhe os prazos de validade.",
      "Confira a documentação e consulte a avaliação do fornecedor antes de emitir um novo pedido."
    ],
    "question": "Um certificado vencido bloqueia a compra?",
    "answer": "O alerta sinaliza a pendência. Sua equipe define como tratar o caso de acordo com o processo de qualificação adotado."
  },
  "/solutions/production-tracking": {
    "label": "Controle de produção",
    "title": "Controle de produção no chão de fábrica",
    "heading": "Acompanhe cada ordem de produção durante o turno.",
    "description": "Registre o avanço das operações, compare quantidades previstas e realizadas e identifique ordens paradas antes da troca de turno.",
    "message": "Quanto falta para terminar o lote?",
    "rows": [
      [
        "Planejado",
        "100 peças"
      ],
      [
        "Produzido",
        "76 peças"
      ]
    ],
    "stages": ["Ordem de produção", "Apontamento", "Troca de turno"],
    steps: [
      "Abra a ordem no posto de trabalho com a sequência e as instruções da operação.",
      "Registre o início, as interrupções e a quantidade concluída pelo operador.",
      "Confira as 24 peças restantes e repasse as pendências à próxima equipe."
    ],
    "question": "O que a supervisão consegue consultar?",
    "answer": "A supervisão acompanha o que foi registrado em cada etapa. Se a equipe atualizar os dados durante o turno, não precisa esperar a consolidação diária."
  },
  "/solutions/purchasing": {
    "label": "Compras",
    "title": "Sistema de pedidos de compra e aprovações",
    "heading": "Saiba o que foi comprado, por quem e por quanto.",
    "description": "Organize solicitações, aprove pedidos de compra e compare preços e quantidades com os documentos enviados pelos fornecedores.",
    "message": "Quem aprovou a compra dos motores?",
    "rows": [
      [
        "Solicitação",
        "8 motores"
      ],
      [
        "Aprovação",
        "Gerência"
      ]
    ],
    "stages": ["Solicitação", "Aprovação", "Conferência"],
    steps: [
      "Registre o item, o fornecedor e a quantidade solicitada pela operação.",
      "Encaminhe o pedido para aprovação conforme as regras de compra da empresa.",
      "Use o pedido aprovado como referência na conferência da nota fiscal."
    ],
    "question": "Como tratar uma mudança de preço?",
    "answer": "Compare o novo preço com o pedido original e encaminhe a diferença ao responsável para decidir se é preciso renegociar ou aprovar a alteração."
  },
  "/solutions/invoice-bookkeeping": {
    "label": "Notas fiscais",
    "title": "Conferência de notas fiscais com pedidos",
    "heading": "Encontre divergências antes de aprovar o pagamento.",
    "description": "Compare itens, preços e totais das notas fiscais com os pedidos de compra e sinalize possíveis duplicidades para o financeiro.",
    "message": "Este valor está diferente do pedido.",
    "rows": [
      [
        "Pedido",
        "R$ 1.200,00"
      ],
      [
        "Nota fiscal",
        "R$ 1.320,00"
      ]
    ],
    "stages": ["Leitura da nota", "Comparação", "Análise da divergência"],
    steps: [
      "Extraia os dados do documento recebido e localize o pedido de compra correspondente.",
      "Destaque diferenças de quantidade, preço ou soma dos itens e possíveis duplicidades.",
      "Encaminhe a diferença de R$ 120,00 para análise antes de liberar o pagamento."
    ],
    "question": "A conferência substitui a validação fiscal na SEFAZ?",
    "answer": "Não. O foco é conferir a compra e identificar divergências comerciais. A autorização fiscal e as rotinas tributárias ficam a cargo dos sistemas e profissionais responsáveis."
  },
  "/solutions/time-attendance": {
    "label": "Horas e presença",
    "title": "Controle de horas e presença por equipe",
    "heading": "Confira as horas trabalhadas antes de fechar o período.",
    "description": "Acompanhe entradas, saídas e registros incompletos por equipe. Encaminhe ajustes aos responsáveis e consulte o histórico de alterações.",
    "message": "Esqueci de registrar a saída.",
    "rows": [
      [
        "Entrada",
        "07:30"
      ],
      [
        "Saída",
        "Pendente"
      ]
    ],
    "stages": ["Marcações", "Correções", "Fechamento"],
    steps: [
      "Reúna os registros de entrada e saída por pessoa e período.",
      "Identifique marcações incompletas e solicite a correção ao responsável.",
      "Confira os ajustes e consulte o histórico antes de consolidar as horas."
    ],
    "question": "Posso substituir meu sistema de ponto eletrônico?",
    "answer": "Esta página descreve o acompanhamento operacional. Antes de substituir o sistema de ponto ou integrar a folha, confirme os requisitos aplicáveis com seu departamento pessoal."
  },
  "/solutions/email-automation": {
    "label": "E-mails com IA",
    "title": "Automação de e-mails com IA",
    "heading": "Cada e-mail na equipe certa, com uma resposta para revisar.",
    "description": "Classifique mensagens com IA, encaminhe solicitações e prepare respostas com base nos documentos internos da sua empresa.",
    "message": "Quando minha peça será entregue?",
    "rows": [
      [
        "Assunto",
        "Entrega"
      ],
      [
        "Equipe",
        "Atendimento"
      ]
    ],
    "stages": ["Classificação", "Rascunho", "Acompanhamento"],
    steps: [
      "Diferencie pedidos de cotação, dúvidas de entrega e reclamações na caixa de entrada.",
      "Encaminhe a mensagem à equipe responsável com uma sugestão de resposta baseada nas fontes disponíveis.",
      "Acompanhe quais mensagens receberam resposta e quais continuam pendentes."
    ],
    "question": "A IA precisa enviar a resposta sozinha?",
    "answer": "Não. A equipe pode revisar o rascunho, conferir os dados e completar o que faltar antes de responder ao cliente."
  },
  "/solutions/digitise-paperwork": {
    "label": "Formulários digitais",
    "title": "Formulários digitais e checklists de inspeção",
    "heading": "Registre a inspeção onde o trabalho acontece.",
    "description": "Substitua fichas de papel por formulários digitais com campos obrigatórios, fotos e responsáveis pelo acompanhamento das pendências.",
    "message": "Encontrei um vazamento na inspeção.",
    "rows": [
      [
        "Checklist",
        "Hidráulica"
      ],
      [
        "Evidência",
        "Foto anexada"
      ]
    ],
    "stages": ["Configuração", "Inspeção", "Pendências"],
    steps: [
      "Escolha uma ficha usada em campo e transforme cada verificação em um campo do formulário.",
      "Peça medições, fotos ou observações de acordo com o tipo de inspeção.",
      "Direcione as pendências à equipe responsável e mantenha as evidências junto ao registro."
    ],
    "question": "Preciso mudar o modelo que já uso?",
    "answer": "Você pode começar com os mesmos campos da ficha atual. Aproveite o teste para identificar informações que faltam e eliminar perguntas repetidas."
  },
  "/solutions/iso-9001": {
    "label": "ISO 9001",
    "title": "Gestão da qualidade e registros para ISO 9001",
    "heading": "Encontre as evidências da qualidade antes da auditoria.",
    "description": "Reúna registros de treinamento, versões de documentos e ações corretivas para apoiar o sistema de gestão da qualidade da sua empresa.",
    "message": "Qual instrução estava em uso naquele lote?",
    "rows": [
      [
        "Instrução",
        "IT-07"
      ],
      [
        "Revisão",
        "03"
      ]
    ],
    "stages": ["Controle de versão", "Competências", "Evidências"],
    steps: [
      "Identifique a versão da instrução usada pela equipe na operação.",
      "Consulte os treinamentos dos envolvidos e os registros de qualidade do lote.",
      "Recupere o histórico de alterações e as evidências de verificação das ações."
    ],
    "question": "A plataforma garante a certificação ISO 9001?",
    "answer": "Não. O ProcessSpark ajuda a organizar registros e acompanhar processos. A empresa continua responsável por implementar e avaliar seu sistema de gestão da qualidade."
  },
};
