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
  "/pricing": {
    "label": "Preços",
    "title": "Preços da plataforma",
    "heading": "Comece pequeno. Cresça sem limites.",
    "description": "Conheça os preços aproximados da ProcessSpark por módulo e por usuário e peça um orçamento para a sua empresa.",
    "message": "Quanto custa para a minha empresa?",
    "rows": [["Usuários incluídos", "3"], ["Módulos", "À sua escolha"]],
    "stages": ["Módulos", "Usuários", "Orçamento"],
    steps: ["Escolha os módulos de que precisa.", "Acrescente usuários conforme a equipe cresce.", "Receba um orçamento por escrito."],
    "question": "O preço inclui implantação?",
    "answer": "Não. A implantação, os impostos e o consumo adicional de IA são orçados à parte."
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
    "title": "Sobre a ProcessSpark",
    "heading": "Automação que começa com a rotina da sua equipe.",
    "description": "Trabalhamos na Austrália e na Espanha e reunimos mais de 40 anos de experiência em manufatura, engenharia de processos e tecnologia da informação.",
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
    "label": "Conferência de notas fiscais",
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
  "/solutions/estimating-bids": {
    "label": "Estimativas e licitações",
    "title": "Orçamentos para licitações e projetos",
    "heading": "Calcule o custo antes de assumir o compromisso.",
    "description": "Organize escopo, horas de trabalho, materiais e cotações de terceiros para comparar cenários antes de enviar uma proposta.",
    "message": "O cliente mudou o escopo.",
    "rows": [
      [
        "Escopo",
        "Concluído"
      ],
      [
        "Custos",
        "Em análise"
      ]
    ],
    "stages": [
      "Escopo",
      "Custos",
      "Revisão"
    ],
    "steps": [
      "Liste entregas, exclusões e premissas a partir do pedido do cliente.",
      "Separe horas, materiais e serviços externos para identificar o que mais pesa na margem.",
      "Confira quais valores precisam de atualização e valide a proposta com o responsável comercial."
    ],
    "question": "E se faltar uma cotação?",
    "answer": "Registre a pendência e identifique a estimativa usada. Antes de enviar, confira o valor real ou deixe explícita a premissa da proposta."
  },
  "/solutions/crm-manufacturers": {
    "label": "CRM industrial",
    "title": "CRM para indústrias e vendas técnicas",
    "heading": "Saiba qual orçamento precisa de atenção hoje.",
    "description": "Reúna contatos, desenhos, propostas e próximos passos de cada negociação para a equipe comercial retomar o atendimento sem perder o contexto.",
    "message": "Já enviamos a revisão do desenho?",
    "rows": [
      [
        "Oportunidade",
        "Concluído"
      ],
      [
        "Proposta",
        "Em análise"
      ]
    ],
    "stages": [
      "Oportunidade",
      "Proposta",
      "Pedido"
    ],
    "steps": [
      "Associe a solicitação à empresa e ao contato que pediu a cotação.",
      "Registre a revisão enviada, a data de retorno e o responsável pela negociação.",
      "Quando o cliente aceitar, encaminhe à operação o escopo e as condições aprovadas."
    ],
    "question": "Como evitar que um orçamento fique esquecido?",
    "answer": "Ao enviar a proposta, defina a próxima ação com data e responsável. Consulte as ações vencidas antes da reunião de vendas."
  },
  "/solutions/social-media": {
    "label": "Redes sociais",
    "title": "Gestão de redes sociais para empresas",
    "heading": "Prepare uma publicação e adapte para cada canal.",
    "description": "Organize textos, imagens, revisão e publicação nas redes sociais da empresa com permissões para cada pessoa da equipe.",
    "message": "O vídeo já pode sair?",
    "rows": [
      [
        "Conteúdo",
        "Concluído"
      ],
      [
        "Canais",
        "Em análise"
      ]
    ],
    "stages": [
      "Conteúdo",
      "Canais",
      "Publicação"
    ],
    "steps": [
      "Prepare o texto e escolha o material aprovado para divulgação.",
      "Ajuste a mensagem para o público de cada rede e confira a prévia.",
      "Defina quem pode publicar sem compartilhar a senha da conta com toda a equipe."
    ],
    "question": "Todos precisam ter acesso à conta da empresa?",
    "answer": "Não. Separe o trabalho de preparar o conteúdo da permissão de publicar nos canais conectados."
  },
  "/solutions/customer-portal": {
    "label": "Portal do cliente",
    "title": "Portal do cliente para pedidos e documentos",
    "heading": "Deixe o cliente consultar o pedido sem ligar para vendas.",
    "description": "Disponibilize atualizações e documentos em um portal do cliente com acesso às informações que sua equipe decidir compartilhar.",
    "message": "Onde encontro a última proposta?",
    "rows": [
      [
        "Acesso",
        "Concluído"
      ],
      [
        "Documentos",
        "Em análise"
      ]
    ],
    "stages": [
      "Acesso",
      "Documentos",
      "Atendimento"
    ],
    "steps": [
      "Convide os contatos autorizados de cada cliente.",
      "Organize os arquivos e identifique a versão liberada para consulta.",
      "Receba solicitações com a referência do pedido para facilitar a resposta."
    ],
    "question": "O cliente vê as notas internas?",
    "answer": "Defina quais informações podem ser compartilhadas. Teste a visão de um usuário externo antes de liberar o portal."
  },
  "/solutions/contractor-portal": {
    "label": "Gestão de terceirizados",
    "title": "Gestão de terceiros e prestadores de serviço",
    "heading": "Confira a documentação antes de agendar a equipe externa.",
    "description": "Organize documentos dos prestadores de serviço, acompanhe vencimentos e identifique pendências antes da mobilização para o trabalho.",
    "message": "A equipe pode começar amanhã?",
    "rows": [
      [
        "Cadastro",
        "Concluído"
      ],
      [
        "Documentação",
        "Em análise"
      ]
    ],
    "stages": [
      "Cadastro",
      "Documentação",
      "Liberação"
    ],
    "steps": [
      "Relacione a empresa contratada e os profissionais que executarão o serviço.",
      "Solicite os documentos necessários para a atividade e confira a validade.",
      "Encaminhe as pendências para análise de quem autoriza a entrada."
    ],
    "question": "O envio de um arquivo já libera o prestador?",
    "answer": "A equipe responsável deve conferir o conteúdo e decidir sobre a liberação segundo as regras da empresa."
  },
  "/solutions/job-management": {
    "label": "Ordens de serviço",
    "title": "Gestão de ordens de serviço e equipes",
    "heading": "Do chamado ao encerramento, acompanhe o serviço.",
    "description": "Distribua ordens de serviço, reúna instruções e acompanhe horas, materiais e pendências sem procurar informações em várias conversas.",
    "message": "Quem vai atender o cliente?",
    "rows": [
      [
        "Planejamento",
        "Concluído"
      ],
      [
        "Execução",
        "Em análise"
      ]
    ],
    "stages": [
      "Planejamento",
      "Execução",
      "Encerramento"
    ],
    "steps": [
      "Defina o escopo, o local, a data e a equipe que vai executar o trabalho.",
      "Registre as horas, as peças utilizadas e as evidências do atendimento.",
      "Confira o que foi concluído e documente se será necessária outra visita."
    ],
    "question": "Como organizar um retorno ao cliente?",
    "answer": "Registre o motivo da visita adicional e a peça ou autorização que falta. A próxima equipe pode consultar o atendimento anterior."
  },
  "/solutions/sensors-iot": {
    "label": "Sensores e IoT",
    "title": "Monitoramento de máquinas com sensores IoT",
    "heading": "Identifique a mudança de comportamento da máquina.",
    "description": "Reúna dados dos sensores, acompanhe tendências e avise a equipe de manutenção quando uma medição sair da faixa definida.",
    "message": "A temperatura começou a subir.",
    "rows": [
      [
        "Medição",
        "Concluído"
      ],
      [
        "Limites",
        "Em análise"
      ]
    ],
    "stages": [
      "Medição",
      "Limites",
      "Resposta"
    ],
    "steps": [
      "Escolha um equipamento e um sinal que ajude a identificar uma falha conhecida.",
      "Combine a faixa esperada com a equipe técnica e teste como tratar picos passageiros.",
      "Encaminhe o alerta ao responsável e registre o resultado da inspeção."
    ],
    "question": "Posso aproveitar os sensores que já tenho?",
    "answer": "Avaliamos os sinais, protocolos e condições de conexão disponíveis antes de definir a integração."
  },
  "/solutions/health-safety": {
    "label": "Segurança do trabalho",
    "title": "Gestão de riscos e segurança do trabalho",
    "heading": "Avise sobre o risco e acompanhe a providência.",
    "description": "Registre perigos e incidentes com localização e fotos, encaminhe para avaliação e acompanhe ações de segurança até a verificação.",
    "message": "Há um vazamento no corredor.",
    "rows": [
      [
        "Registro",
        "Concluído"
      ],
      [
        "Avaliação",
        "Em análise"
      ]
    ],
    "stages": [
      "Registro",
      "Avaliação",
      "Verificação"
    ],
    "steps": [
      "Depois das medidas imediatas previstas no procedimento local, documente o ocorrido.",
      "Encaminhe as evidências à equipe responsável pela avaliação do risco.",
      "Registre as ações tomadas e confirme se a situação foi resolvida."
    ],
    "question": "O registro substitui o procedimento de emergência?",
    "answer": "Não. Em uma emergência, siga o procedimento do local. O registro permite acompanhar as providências e manter o histórico."
  },
  "/solutions/employee-service-desk": {
    "label": "Atendimento interno",
    "title": "Portal de atendimento ao colaborador",
    "heading": "Dê à equipe um lugar para pedir ajuda e acompanhar a resposta.",
    "description": "Centralize dúvidas, solicitações e aprovações de colaboradores com responsáveis definidos e histórico de atendimento.",
    "message": "Como acompanho meu pedido de férias?",
    "rows": [
      [
        "Solicitação",
        "Concluído"
      ],
      [
        "Triagem",
        "Em análise"
      ]
    ],
    "stages": [
      "Solicitação",
      "Triagem",
      "Retorno"
    ],
    "steps": [
      "O colaborador informa o que precisa e inclui os dados necessários.",
      "Encaminhe o pedido ao setor responsável de acordo com o assunto.",
      "Informe a decisão e mantenha a resposta disponível para consulta."
    ],
    "question": "Quais assuntos podem entrar no portal?",
    "answer": "Comece com pedidos recorrentes, como férias, dúvidas sobre procedimentos e solicitações de documentos."
  },
  "/solutions/talk-to-your-documents": {
    "label": "Consulta a documentos",
    "title": "Consulta a manuais e contratos com IA",
    "heading": "Encontre a resposta e confira o trecho original.",
    "description": "Faça perguntas em português sobre manuais, contratos e procedimentos e consulte a fonte antes de tomar uma decisão.",
    "message": "Qual é o prazo de garantia?",
    "rows": [
      [
        "Fontes",
        "Concluído"
      ],
      [
        "Pergunta",
        "Em análise"
      ]
    ],
    "stages": [
      "Fontes",
      "Pergunta",
      "Conferência"
    ],
    "steps": [
      "Organize os documentos e identifique as versões em vigor.",
      "Informe o equipamento ou contrato e a condição que precisa esclarecer.",
      "Abra o trecho indicado e verifique se ele se aplica ao seu caso."
    ],
    "question": "E se o documento não trouxer a resposta?",
    "answer": "Peça a referência da informação e encaminhe a dúvida ao responsável quando não houver base suficiente para responder."
  },
  "/solutions/talk-to-your-data": {
    "label": "Consulta a dados",
    "title": "Análise de dados empresariais com IA",
    "heading": "Pergunte quais equipamentos deram mais trabalho.",
    "description": "Consulte dados de manutenção, vendas e produção em linguagem natural e confira os registros usados para entender o resultado.",
    "message": "Qual máquina teve mais paradas?",
    "rows": [
      [
        "Dados",
        "Concluído"
      ],
      [
        "Pergunta",
        "Em análise"
      ]
    ],
    "stages": [
      "Dados",
      "Pergunta",
      "Análise"
    ],
    "steps": [
      "Escolha a fonte e defina como identificar cada equipamento.",
      "Especifique o período e se deseja contar ocorrências ou somar horas de parada.",
      "Confira as ordens relacionadas antes de decidir onde concentrar a manutenção."
    ],
    "question": "Por que o período faz diferença?",
    "answer": "Uma máquina pode liderar em número de paradas no mês e outra em horas perdidas no trimestre. Defina o critério antes da comparação."
  },
  "/industries/accounting-firms": {
    "label": "Escritórios contábeis",
    "title": "Automação para escritórios de contabilidade",
    "heading": "Saiba de quais clientes ainda faltam documentos.",
    "description": "Organize o recebimento de documentos, acompanhe pendências por cliente e concentre a conferência contábil nas exceções.",
    "message": "Quem ainda não enviou os arquivos?",
    "rows": [
      [
        "Competência",
        "Concluído"
      ],
      [
        "Recebimento",
        "Em análise"
      ]
    ],
    "stages": [
      "Competência",
      "Recebimento",
      "Fechamento"
    ],
    "steps": [
      "Liste os documentos esperados por cliente e período.",
      "Reúna os arquivos e identifique itens incompletos ou repetidos.",
      "Solicite somente o que falta e deixe a análise contábil com a equipe responsável."
    ],
    "question": "Preciso mudar de sistema contábil?",
    "answer": "Comece pela coleta e conferência dos documentos. Avalie a integração com o sistema contábil depois de definir os dados de entrada."
  },
  "/services": {
    "label": "Serviços",
    "title": "Serviços de automação e integração",
    "heading": "Escolha o apoio de que sua equipe precisa.",
    "description": "Conheça os serviços de consultoria em inteligência artificial, implantação, integração de sistemas e desenvolvimento de software sob medida.",
    "message": "Onde vale a pena investir primeiro?",
    "rows": [
      [
        "Diagnóstico",
        "Concluído"
      ],
      [
        "Teste",
        "Em análise"
      ]
    ],
    "stages": [
      "Diagnóstico",
      "Teste",
      "Implantação"
    ],
    "steps": [
      "Identifique uma tarefa repetitiva e estime o custo do retrabalho.",
      "Escolha um caso com resultado observável e valide o fluxo com quem executa a tarefa.",
      "Combine quem fará a configuração, a migração e a orientação da equipe."
    ],
    "question": "É possível começar em um setor?",
    "answer": "Sim. Um piloto com uma equipe permite ajustar o processo antes de levá-lo a outras áreas."
  },
  "/services/ai-consulting": {
    "label": "Consultoria em IA",
    "title": "Consultoria em inteligência artificial",
    "heading": "Descubra onde a IA pode poupar trabalho.",
    "description": "Avalie tarefas repetitivas, compare regras simples com inteligência artificial e teste os resultados com exemplos da sua operação.",
    "message": "Vale usar IA nesta etapa?",
    "rows": [
      [
        "Seleção",
        "Concluído"
      ],
      [
        "Comparação",
        "Em análise"
      ]
    ],
    "stages": [
      "Seleção",
      "Comparação",
      "Avaliação"
    ],
    "steps": [
      "Liste tarefas que exigem interpretar texto, imagens ou documentos variados.",
      "Separe as decisões que dependem de interpretação dos cálculos que seguem regras fixas.",
      "Compare os resultados com a revisão humana e registre erros, tempo e custo."
    ],
    "question": "Quando uma regra simples funciona melhor?",
    "answer": "Para comparar totais ou verificar limites conhecidos, um cálculo costuma ser suficiente. A IA pode ajudar a localizar os valores em documentos diferentes."
  },
  "/services/implementation": {
    "label": "Implantação",
    "title": "Implantação de software para PMEs",
    "heading": "Comece com uma equipe e um processo.",
    "description": "Planeje a configuração, a migração de dados e o treinamento dos usuários com o nível de apoio que faz sentido para sua empresa.",
    "message": "Quem cuida da migração?",
    "rows": [
      [
        "Faça você mesmo",
        "Concluído"
      ],
      [
        "Faça conosco",
        "Em análise"
      ]
    ],
    "stages": [
      "Faça você mesmo",
      "Faça conosco",
      "Deixe conosco"
    ],
    "steps": [
      "Sua equipe configura a plataforma, importa os dados e orienta os usuários.",
      "Dividimos a configuração, a migração e o treinamento com sua equipe.",
      "A ProcessSpark conduz as três etapas e sua equipe valida os resultados."
    ],
    "question": "O que levar para a primeira conversa?",
    "answer": "Um exemplo sem dados confidenciais, a lista de pessoas envolvidas e uma descrição de como você avalia se o trabalho ficou correto."
  },
  "/services/integration": {
    "label": "Integração",
    "title": "Integração de sistemas e ERP",
    "heading": "Pare de digitar o mesmo pedido em vários sistemas.",
    "description": "Conecte o ERP às ferramentas da equipe e defina quando trocar dados por API, arquivo ou atualização programada.",
    "message": "Qual sistema tem o preço certo?",
    "rows": [
      [
        "Origem",
        "Concluído"
      ],
      [
        "Troca",
        "Em análise"
      ]
    ],
    "stages": [
      "Origem",
      "Troca",
      "Exceções"
    ],
    "steps": [
      "Defina qual sistema mantém cada dado e como identificar o mesmo item nos dois lados.",
      "Escolha a frequência e o método conforme a necessidade e as interfaces disponíveis.",
      "Teste duplicidades, falhas de conexão e registros incompletos antes de liberar."
    ],
    "question": "Preciso de uma integração em tempo real?",
    "answer": "Uma atualização diária pode atender ao cadastro de produtos. Já a disponibilidade de estoque pode exigir uma consulta no momento do pedido."
  },
  "/services/custom-software": {
    "label": "Software sob medida",
    "title": "Desenvolvimento de software sob medida",
    "heading": "Transforme a planilha que sustenta a operação em um aplicativo.",
    "description": "Preserve as regras do seu negócio e substitua o envio de planilhas por uma aplicação web com permissões e histórico de alterações.",
    "message": "Quem alterou a fórmula?",
    "rows": [
      [
        "Mapeamento",
        "Concluído"
      ],
      [
        "Protótipo",
        "Em análise"
      ]
    ],
    "stages": [
      "Mapeamento",
      "Protótipo",
      "Transição"
    ],
    "steps": [
      "Identifique os cálculos, as aprovações e os relatórios que precisam ser preservados.",
      "Teste uma parte do trabalho com os usuários e compare o resultado com a planilha.",
      "Confira a migração de dados e defina quando retirar a versão anterior."
    ],
    "question": "É preciso refazer tudo de uma vez?",
    "answer": "Não. Comece pela etapa mais sujeita a erros e mantenha uma forma de comparar os resultados durante a transição."
  },
  "/partners": {
    "label": "Parceiros",
    "title": "Programa de parceiros ProcessSpark",
    "heading": "Ajude seus clientes a automatizar o trabalho.",
    "description": "Conheça as modalidades de parceria para consultores e profissionais que indicam empresas com processos manuais ou informações dispersas.",
    "message": "Posso continuar atendendo o cliente?",
    "rows": [
      [
        "Indicação",
        "Concluído"
      ],
      [
        "Consultoria",
        "Em análise"
      ]
    ],
    "stages": [
      "Indicação",
      "Consultoria",
      "Acordo"
    ],
    "steps": [
      "Peça autorização ao cliente para apresentar a oportunidade à ProcessSpark.",
      "Continue assessorando a empresa na escolha dos processos e na adoção da solução.",
      "Combine o escopo, as responsabilidades e as condições de remuneração antes da indicação."
    ],
    "question": "Como funciona a comissão?",
    "answer": "As condições dependem do envolvimento do parceiro e são combinadas antes do início do trabalho. O consultor mantém a relação com seu cliente."
  },
  "/problems": {
    "label": "Problemas que resolvemos",
    "title": "Como reduzir o retrabalho na empresa",
    "heading": "Qual destes problemas acontece na sua empresa?",
    "description": "Identifique onde o trabalho trava, desde orçamentos atrasados até dados duplicados, e conheça formas práticas de melhorar cada processo.",
    "message": "Estamos digitando tudo de novo.",
    "rows": [
      [
        "Observe",
        "Concluído"
      ],
      [
        "Localize",
        "Em análise"
      ]
    ],
    "stages": [
      "Observe",
      "Localize",
      "Priorize"
    ],
    "steps": [
      "Escolha uma tarefa recorrente e acompanhe um caso completo.",
      "Anote onde a informação se perde ou precisa ser digitada novamente.",
      "Comece pelo ponto que mais afeta o cliente ou consome tempo da equipe."
    ],
    "question": "Como escolher entre dois problemas?",
    "answer": "Compare a frequência, o impacto de cada erro e a facilidade de testar uma mudança pequena."
  },
  "/problems/know-how-in-heads": {
    "label": "Conhecimento da equipe",
    "title": "Gestão do conhecimento na empresa",
    "heading": "A resposta está sempre com a mesma pessoa?",
    "description": "Organize instruções, manuais e decisões para que a equipe encontre respostas mesmo quando o profissional mais experiente estiver ausente.",
    "message": "Só o Paulo sabe ajustar a máquina.",
    "rows": [
      [
        "Perguntas",
        "Concluído"
      ],
      [
        "Procedimentos",
        "Em análise"
      ]
    ],
    "stages": [
      "Perguntas",
      "Procedimentos",
      "Teste"
    ],
    "steps": [
      "Anote as dúvidas que interrompem o especialista toda semana.",
      "Documente a resposta com o contexto, a versão e os limites de uso.",
      "Peça a outra pessoa que encontre a informação e indique o que ficou pouco claro."
    ],
    "question": "Como manter as instruções atualizadas?",
    "answer": "Atribua um responsável por documento e revise o conteúdo sempre que o processo mudar."
  },
  "/problems/retyping-paper": {
    "label": "Digitação repetida",
    "title": "Como reduzir a digitação de formulários",
    "heading": "O técnico preenche no papel e alguém digita tudo outra vez?",
    "description": "Capture os dados no local do serviço e aproveite as informações no relatório sem repetir a digitação no escritório.",
    "message": "Esta ficha já foi lançada?",
    "rows": [
      [
        "Origem",
        "Concluído"
      ],
      [
        "Coleta",
        "Em análise"
      ]
    ],
    "stages": [
      "Origem",
      "Coleta",
      "Destino"
    ],
    "steps": [
      "Identifique quem observa e registra cada informação.",
      "Use campos estruturados para medidas, códigos e datas.",
      "Envie os dados conferidos para o relatório ou para o sistema de destino."
    ],
    "question": "Como começar sem integração?",
    "answer": "Teste a ficha digital com uma equipe e confira a exportação dos campos antes de conectar outro sistema."
  },
  "/problems/slow-quotes": {
    "label": "Orçamentos atrasados",
    "title": "Como responder a cotações mais rápido",
    "heading": "O cliente ainda está esperando o orçamento?",
    "description": "Descubra onde os pedidos de cotação ficam parados e prepare propostas mais rápido sem abrir mão da revisão de preço e prazo.",
    "message": "O cliente já ligou duas vezes.",
    "rows": [
      [
        "Entrada",
        "Concluído"
      ],
      [
        "Preparação",
        "Em análise"
      ]
    ],
    "stages": [
      "Entrada",
      "Preparação",
      "Envio"
    ],
    "steps": [
      "Registre quando chegou a solicitação e verifique se os itens estão claros.",
      "Consulte os preços vigentes e destaque referências sem correspondência.",
      "Defina quem aprova e acompanhe o tempo até a resposta ao cliente."
    ],
    "question": "O que medir primeiro?",
    "answer": "Separe o tempo gasto trabalhando na proposta do tempo de espera por informações ou aprovação."
  },
  "/problems/invoice-mismatch": {
    "label": "Divergências em compras",
    "title": "Divergências em notas fiscais de fornecedores",
    "heading": "O valor da nota não bate com o pedido?",
    "description": "Localize diferenças entre o pedido, o recebimento e a nota fiscal antes de autorizar o pagamento ao fornecedor.",
    "message": "Recebemos dez, mas cobraram doze.",
    "rows": [
      [
        "Compare",
        "Concluído"
      ],
      [
        "Investigue",
        "Em análise"
      ]
    ],
    "stages": [
      "Compare",
      "Investigue",
      "Resolva"
    ],
    "steps": [
      "Confira a unidade de medida, o preço e a quantidade em cada documento.",
      "Verifique se houve entrega parcial, frete adicional ou alteração do pedido.",
      "Encaminhe a divergência com as evidências e registre a decisão tomada."
    ],
    "question": "Como tratar uma cobrança repetida?",
    "answer": "Consulte o fornecedor, a referência e os valores dos registros anteriores antes de liberar um novo pagamento."
  },
  "/problems/spreadsheet-few-people": {
    "label": "Planilhas críticas",
    "title": "Alternativas às planilhas compartilhadas",
    "heading": "Só duas pessoas entendem a planilha da empresa?",
    "description": "Documente regras, proteja cálculos e reduza a dependência de uma única pessoa para manter o trabalho em andamento.",
    "message": "Qual arquivo é o mais recente?",
    "rows": [
      [
        "Inventário",
        "Concluído"
      ],
      [
        "Controle",
        "Em análise"
      ]
    ],
    "stages": [
      "Inventário",
      "Controle",
      "Validação"
    ],
    "steps": [
      "Liste as abas, fórmulas e fontes que sustentam o processo.",
      "Defina quem pode editar cada informação e quais alterações precisam de revisão.",
      "Compare um ciclo completo de resultados antes de substituir a planilha."
    ],
    "question": "Toda planilha precisa virar um sistema?",
    "answer": "Não. Priorize arquivos com muitos usuários, versões conflitantes ou decisões importantes sem histórico."
  },
  "/problems/forms-not-filled": {
    "label": "Fichas incompletas",
    "title": "Como evitar formulários incompletos",
    "heading": "A equipe só descobre o campo em branco no escritório?",
    "description": "Peça as informações certas durante o atendimento e reduza os retornos ao cliente por falta de fotos, medidas ou assinaturas.",
    "message": "Faltou a foto da placa.",
    "rows": [
      [
        "Simplifique",
        "Concluído"
      ],
      [
        "Oriente",
        "Em análise"
      ]
    ],
    "stages": [
      "Simplifique",
      "Oriente",
      "Confira"
    ],
    "steps": [
      "Retire perguntas que ninguém usa para tomar uma decisão.",
      "Mostre os campos de acordo com o serviço realizado.",
      "Verifique as evidências necessárias antes de encerrar a visita."
    ],
    "question": "O que fazer quando a medição não se aplica?",
    "answer": "Ofereça uma opção com justificativa para distinguir um caso legítimo de um esquecimento."
  },
  "/problems/chasing-suppliers": {
    "label": "Documentos de fornecedores",
    "title": "Como cobrar documentos de fornecedores",
    "heading": "Você ainda procura certificados em e-mails antigos?",
    "description": "Centralize os documentos dos fornecedores e saiba quem precisa enviar uma atualização antes da próxima compra.",
    "message": "O certificado vence amanhã.",
    "rows": [
      [
        "Organize",
        "Concluído"
      ],
      [
        "Acompanhe",
        "Em análise"
      ]
    ],
    "stages": [
      "Organize",
      "Acompanhe",
      "Solicite"
    ],
    "steps": [
      "Liste o que cada categoria de fornecedor precisa apresentar.",
      "Registre a validade e o responsável pela renovação.",
      "Peça apenas o documento pendente e confira a nova versão recebida."
    ],
    "question": "Qual documento priorizar?",
    "answer": "Comece pelos vencimentos que podem interromper uma entrega ou impedir a realização de um serviço."
  },
  "/problems/machine-stops": {
    "label": "Paradas de máquina",
    "title": "Como investigar paradas de máquinas",
    "heading": "A máquina parou e ninguém encontra o histórico?",
    "description": "Relacione falhas, manuais e serviços anteriores ao equipamento para orientar a investigação da equipe de manutenção.",
    "message": "Isso já aconteceu no mês passado.",
    "rows": [
      [
        "Identifique",
        "Concluído"
      ],
      [
        "Consulte",
        "Em análise"
      ]
    ],
    "stages": [
      "Identifique",
      "Consulte",
      "Registre"
    ],
    "steps": [
      "Confirme o ativo, o código da falha e as condições em que ocorreu.",
      "Compare as intervenções anteriores com as instruções vigentes.",
      "Documente a causa confirmada e a ação tomada para a próxima equipe."
    ],
    "question": "Como distinguir uma falha recorrente?",
    "answer": "Agrupe as ocorrências por ativo e sintoma. Confira se a causa foi a mesma antes de somar os casos."
  },
  "/privacy": {
    "label": "Privacidade",
    "title": "Política de privacidade",
    "heading": "Política de privacidade",
    "description": "Saiba quais dados pessoais a ProcessSpark coleta neste site, como os utiliza e como alterar suas preferências de cookies.",
    "message": "Privacidade",
    "rows": [
      [
        "Dados",
        "Concluído"
      ],
      [
        "Cookies",
        "Em análise"
      ]
    ],
    "stages": [
      "Dados",
      "Cookies",
      "Contato"
    ],
    "steps": [
      "Dados de contato.",
      "Preferências do site.",
      "Solicitações sobre dados."
    ],
    "question": "Como entrar em contato?",
    "answer": "Escreva para info@ProcessSpark.com."
  },
  "/resources": {
    "label": "Recursos",
    "title": "Recursos para automação de processos",
    "heading": "Veja um exemplo antes de mudar sua rotina.",
    "description": "Explore demonstrações, artigos e guias práticos de automação para a indústria e consulte as informações de segurança da ProcessSpark.",
    "message": "Quero ver um pedido realista.",
    "rows": [
      [
        "Assista",
        "Concluído"
      ],
      [
        "Compare",
        "Em análise"
      ]
    ],
    "stages": [
      "Assista",
      "Compare",
      "Experimente"
    ],
    "steps": [
      "Escolha uma demonstração e acompanhe uma tarefa do início ao fim.",
      "Use os artigos para identificar as diferenças em relação à sua rotina.",
      "Baixe um guia e converse com a equipe que executa o trabalho."
    ],
    "question": "Preciso informar meu e-mail?",
    "answer": "Não. Os guias e as demonstrações estão disponíveis sem cadastro."
  },
  "/resources/downloads": {
    "label": "Guias gratuitos",
    "title": "Guias gratuitos para o chão de fábrica",
    "heading": "Leve um guia para a próxima reunião de produção.",
    "description": "Baixe materiais em português sobre rastreabilidade, troca de turno, conhecimento técnico e redução de papel na indústria.",
    "message": "O que ficou para o próximo turno?",
    "rows": [
      [
        "Escolha",
        "Concluído"
      ],
      [
        "Observe",
        "Em análise"
      ]
    ],
    "stages": [
      "Escolha",
      "Observe",
      "Registre"
    ],
    "steps": [
      "Identifique a dificuldade mais comum da equipe.",
      "Acompanhe uma ordem durante um turno.",
      "Use as perguntas do guia para combinar um primeiro teste."
    ],
    "question": "Os guias são gratuitos?",
    "answer": "Sim. Você pode baixar os arquivos e compartilhar com a equipe sem preencher formulários."
  },
  "/resources/cybersecurity": {
    "label": "Segurança da informação",
    "title": "Segurança dos dados na ProcessSpark",
    "heading": "E se alguém importar a tabela de preços errada?",
    "description": "Conheça as opções de controle de acesso, proteção de dados e recuperação de informações da plataforma ProcessSpark.",
    "message": "Importei os preços do ano passado.",
    "rows": [
      [
        "Identificação",
        "Concluído"
      ],
      [
        "Recuperação",
        "Em análise"
      ]
    ],
    "stages": [
      "Identificação",
      "Recuperação",
      "Conferência"
    ],
    "steps": [
      "Anote o horário da alteração e os registros que foram afetados.",
      "Solicite à nossa equipe a recuperação para o instante anterior ao erro dentro da janela de 35 dias.",
      "Valide os registros recuperados e verifique o que foi alterado depois daquele instante."
    ],
    "question": "A ProcessSpark possui ISO 27001 ou SOC 2?",
    "answer": "Não. Se sua empresa exige controles específicos, envie o questionário de segurança para análise antes da contratação."
  },
  "/demos": {
    "label": "Demonstrações",
    "title": "Demonstrações interativas da ProcessSpark",
    "heading": "Escolha uma tarefa e veja como funciona.",
    "description": "Acompanhe exemplos interativos em português de orçamentos, compras, manutenção, qualidade, produção e atendimento à equipe.",
    "message": "Como conferir um pedido?",
    "rows": [
      [
        "Escolha",
        "Concluído"
      ],
      [
        "Inicie",
        "Em análise"
      ]
    ],
    "stages": [
      "Escolha",
      "Inicie",
      "Revise"
    ],
    "steps": [
      "Selecione uma tarefa na lista.",
      "Clique em Iniciar demonstração.",
      "Pause ou volte para conferir cada etapa."
    ],
    "question": "Os dados são de clientes?",
    "answer": "Não. Os exemplos usam situações simuladas e não alteram nenhum registro da sua empresa."
  },
  "/resources/articles": {
    "label": "Artigos",
    "title": "Artigos sobre automação na indústria",
    "heading": "Comece pela dúvida da sua equipe.",
    "description": "Leia guias de automação industrial sobre orçamentos, notas fiscais, manutenção, gestão da qualidade, IA e rastreabilidade.",
    "message": "O que podemos automatizar primeiro?",
    "rows": [
      [
        "Diagnóstico",
        "Concluído"
      ],
      [
        "Exemplo",
        "Em análise"
      ]
    ],
    "stages": [
      "Diagnóstico",
      "Exemplo",
      "Teste"
    ],
    "steps": [
      "Escolha uma tarefa recorrente.",
      "Compare a situação descrita com um caso da sua empresa.",
      "Defina uma medida de sucesso e experimente uma mudança por vez."
    ],
    "question": "Como escolher o primeiro artigo?",
    "answer": "Comece pelo problema mais frequente do último mês. Leve um exemplo para discutir com quem executa o trabalho."
  },
  "/resources/articles/automate-rfqs": {
    "label": "Automação de cotações",
    "title": "Como automatizar pedidos de cotação",
    "heading": "Como reduzir o tempo entre a cotação e a proposta",
    "description": "Aprenda a organizar solicitações de orçamento recebidas por e-mail e separar as propostas simples das que exigem análise técnica.",
    "message": "O cliente quer o preço hoje.",
    "rows": [
      [
        "Meça o tempo de espera",
        "Concluído"
      ],
      [
        "Defina o mínimo para cotar",
        "Em análise"
      ]
    ],
    "stages": [
      "Meça o tempo de espera",
      "Defina o mínimo para cotar",
      "Teste com o catálogo vigente"
    ],
    "steps": [
      "Pegue os dez últimos pedidos e anote chegada, primeira leitura, consulta de preço e envio. Se quase todo o atraso ocorre antes da leitura, centralizar a entrada pode ajudar mais do que gerar o PDF automaticamente.",
      "Para uma válvula, o diâmetro sozinho pode ser insuficiente. Material, conexão e classe de pressão podem mudar a referência. Marque o que falta e prepare uma pergunta objetiva para o comprador antes de calcular o preço.",
      "Reprocesse os dez pedidos com a tabela de preços correta para cada data. Confira código, unidade, desconto e validade. Compare a proposta sugerida com a enviada e investigue toda diferença antes de automatizar outra etapa."
    ],
    "question": "O que deve continuar com o vendedor?",
    "answer": "Condições especiais, prazos fora do padrão e referências ambíguas precisam de uma decisão comercial ou técnica. Registre a justificativa da alteração."
  },
  "/resources/articles/digital-maintenance-inspections": {
    "label": "Inspeções digitais",
    "title": "Como digitalizar inspeções de manutenção",
    "heading": "Da inspeção no equipamento à ordem de serviço",
    "description": "Transforme uma ficha de inspeção em um formulário digital que registre medições e encaminhe desvios ao técnico responsável.",
    "message": "Onde anoto uma leitura anormal?",
    "rows": [
      [
        "Observe uma visita completa",
        "Concluído"
      ],
      [
        "Defina as exceções com a engenharia",
        "Em análise"
      ]
    ],
    "stages": [
      "Observe uma visita completa",
      "Defina as exceções com a engenharia",
      "Atribua cada pendência"
    ],
    "steps": [
      "Acompanhe o técnico, inclusive quando ele está com luvas ou com pouca luz. Coloque a identificação do equipamento no início da ficha e ordene os campos conforme o caminho real da inspeção.",
      "Registre a unidade junto ao valor e use os limites aprovados para aquele modelo. Uma foto pode ajudar a explicar uma anomalia, mas não substitui a medição. Preveja uma justificativa para os itens que não puderam ser verificados.",
      "Uma leitura fora da faixa deve chegar ao responsável com equipamento, horário e evidência. Registre a providência, a data prevista e quem fará a verificação. Antes de ampliar o uso, confira quantos desvios ficaram sem retorno."
    ],
    "question": "Qual é o papel da IA?",
    "answer": "Ela pode localizar o manual e preparar um resumo das intervenções. O diagnóstico e a decisão técnica continuam com a equipe qualificada."
  },
  "/resources/articles/digital-production-traceability": {
    "label": "Rastreabilidade industrial",
    "title": "Rastreabilidade digital na produção",
    "heading": "Como rastrear um lote da entrada à entrega",
    "description": "Veja como relacionar lotes, ordens de produção, operações e entregas para identificar o alcance de um problema de qualidade.",
    "message": "Em quais pedidos entrou este lote?",
    "rows": [
      [
        "Comece pela pergunta do cliente",
        "Concluído"
      ],
      [
        "Teste um lote dividido",
        "Em análise"
      ]
    ],
    "stages": [
      "Comece pela pergunta do cliente",
      "Teste um lote dividido",
      "Simule uma investigação"
    ],
    "steps": [
      "Escolha uma entrega e tente descobrir qual lote de matéria-prima foi utilizado. Depois faça o caminho inverso. Se a resposta depender da memória do operador, anote em qual etapa a referência deixou de ser registrada.",
      "Imagine que 60 peças do lote A foram para a ordem 101 e 40 para a ordem 102. Registre o consumo real em cada ordem, inclusive perdas e devoluções. Se uma ordem também recebeu o lote B, preserve as duas referências.",
      "Peça a alguém de outro turno que localize os produtos em estoque e as entregas afetadas. Compare o total localizado com a quantidade recebida. Registre o tempo da busca e corrija os vínculos ausentes."
    ],
    "question": "Preciso serializar todas as peças?",
    "answer": "A granularidade depende do produto, do risco e dos requisitos do cliente. Defina quando o lote é suficiente e quando é necessário identificar cada unidade."
  },
  "/resources/articles/digitise-non-conformance-management": {
    "label": "Não conformidades",
    "title": "Como digitalizar não conformidades",
    "heading": "Do desvio de qualidade à ação eficaz",
    "description": "Veja como registrar contenção, disposição, análise de causa e verificação de eficácia em um relatório de não conformidade.",
    "message": "O diâmetro ficou fora do desenho.",
    "rows": [
      [
        "Descreva o desvio",
        "Concluído"
      ],
      [
        "Separe as decisões",
        "Em análise"
      ]
    ],
    "stages": [
      "Descreva o desvio",
      "Separe as decisões",
      "Verifique se funcionou"
    ],
    "steps": [
      "Registre a revisão do desenho, a tolerância, o valor medido, o instrumento e o lote. Separe o material suspeito e identifique outras ordens que possam ter usado a mesma condição de processo.",
      "Segregar o lote é contenção. Definir o destino das peças é disposição. Retrabalhar uma peça pode corrigir o defeito, mas ainda é preciso investigar o motivo do desvio. Compare os registros de ajuste e desgaste antes de concluir a causa.",
      "Se a causa confirmada for o desgaste, atribua a revisão do critério de troca a uma pessoa e defina o prazo. Combine quais lotes serão conferidos depois e o resultado necessário para considerar a ação eficaz."
    ],
    "question": "Toda reclamação exige uma ação corretiva?",
    "answer": "Registre e avalie a reclamação. Verifique se houve descumprimento de um requisito e avalie a necessidade de agir sobre a causa conforme o risco e a recorrência."
  },
  "/resources/articles/automate-supplier-invoice-verification": {
    "label": "Conferência de notas",
    "title": "Como conferir notas fiscais de fornecedores",
    "heading": "Como conferir a nota fiscal antes do pagamento",
    "description": "Monte uma conferência entre pedido, recebimento e nota fiscal para identificar cobranças repetidas e diferenças de preço ou quantidade.",
    "message": "O fornecedor cobrou a entrega inteira.",
    "rows": [
      [
        "Preserve o documento recebido",
        "Concluído"
      ],
      [
        "Compare três registros",
        "Em análise"
      ]
    ],
    "stages": [
      "Preserve o documento recebido",
      "Compare três registros",
      "Defina quem decide"
    ],
    "steps": [
      "Associe o arquivo original ao fornecedor, à data de recebimento e ao pedido. Antes de abrir um novo lançamento, procure a mesma referência para evitar processar duas vezes um documento reenviado.",
      "Considere um pedido de 100 unidades, um recebimento de 80 e uma cobrança de 100. O preço pode estar correto e ainda haver 20 unidades a conferir. Consulte entregas parciais e unidades de medida antes de contestar.",
      "O almoxarifado confirma o recebimento, compras esclarece o preço e o financeiro revisa o pagamento. Registre a decisão e anexe a evidência para que a mesma dúvida não precise ser reconstruída no fechamento."
    ],
    "question": "Essa comparação comprova a validade fiscal?",
    "answer": "Não. A conferência comercial complementa as rotinas fiscais e contábeis da empresa."
  },
  "/resources/articles/ai-business-process-automation-guide": {
    "label": "IA em processos",
    "title": "Guia de automação de processos com IA",
    "heading": "Quando usar IA e quando usar uma regra simples",
    "description": "Escolha uma tarefa para automatizar, estime o benefício com dados reais e defina onde a equipe precisa revisar as decisões da IA.",
    "message": "Precisamos de IA para somar os itens?",
    "rows": [
      [
        "Comece pela frequência",
        "Concluído"
      ],
      [
        "Separe interpretação e cálculo",
        "Em análise"
      ]
    ],
    "stages": [
      "Comece pela frequência",
      "Separe interpretação e cálculo",
      "Calcule o ganho líquido"
    ],
    "steps": [
      "Registre o volume semanal, o esforço por caso e quantas vezes há retrabalho. Prefira uma tarefa com entrada e resultado bem definidos. Um piloto de leitura de pedidos é mais fácil de avaliar que uma proposta genérica de automatizar vendas.",
      "A IA pode localizar quantidades em e-mails com formatos variados. Multiplicar quantidade pelo preço aprovado é uma regra. Deixe explícito o que acontece quando falta a unidade ou quando duas referências parecem possíveis.",
      "Se a equipe economizar cinco minutos em 60 pedidos, são cinco horas por semana antes das revisões. Desconte o tempo de correção, a manutenção e o custo da ferramenta. Compare também a quantidade e a gravidade dos erros."
    ],
    "question": "Quando interromper o teste?",
    "answer": "Defina antecipadamente quais erros tornam o resultado inaceitável. Se o processo expuser dados indevidos ou liberar decisões sem revisão obrigatória, suspenda o fluxo e investigue."
  },
  "/resources/articles/manufacturing-processes-to-automate": {
    "label": "Automação na fábrica",
    "title": "Processos industriais para automatizar",
    "heading": "Por onde começar a automação na fábrica",
    "description": "Compare oportunidades em vendas, compras, produção e qualidade e escolha um primeiro projeto de automação industrial com resultado mensurável.",
    "message": "Qual processo dá mais retorno?",
    "rows": [
      [
        "Antes da produção",
        "Concluído"
      ],
      [
        "Durante o turno",
        "Em análise"
      ]
    ],
    "stages": [
      "Antes da produção",
      "Durante o turno",
      "Depois de um desvio"
    ],
    "steps": [
      "Compare o tempo de preparar cotações simples com o tempo de conferir notas de fornecedores. Nas cotações, meça o prazo de resposta. Nas compras, conte divergências encontradas antes da aprovação e o tempo gasto para esclarecê-las.",
      "Registre as quantidades no posto e confira a habilitação do operador antes da tarefa. Avalie também inspeções e registros de parada. Escolha uma linha e compare o que o supervisor consegue ver durante o turno com o relatório anterior.",
      "Relacione o lote à ocorrência, registre a contenção e acompanhe as ações. Se o gargalo for localizar o histórico, priorize a rastreabilidade. Se for a demora em agir, comece pela distribuição das tarefas."
    ],
    "question": "Como comparar projetos tão diferentes?",
    "answer": "Use frequência, tempo, risco e dificuldade de implantação. Escolha um indicador por piloto e confira o resultado com os usuários antes de avançar."
  },
  "/resources/articles/iso-9001-2026-changes": {
    "label": "Revisão da ISO 9001",
    "title": "ISO 9001:2026 e a gestão da qualidade",
    "heading": "Como preparar a revisão do sistema de qualidade",
    "description": "Organize a análise das mudanças da ISO 9001, identifique processos afetados e prepare evidências para discutir com a certificadora.",
    "message": "Precisamos reescrever o manual?",
    "rows": [
      [
        "Confirme a referência",
        "Concluído"
      ],
      [
        "Compare requisito por requisito",
        "Em análise"
      ]
    ],
    "stages": [
      "Confirme a referência",
      "Compare requisito por requisito",
      "Teste antes da auditoria"
    ],
    "steps": [
      "Consulte a edição oficial aplicável e confirme o calendário com o organismo certificador. Registre a versão analisada e os prazos acordados. Evite alterar documentos com base apenas em resumos ou versões preliminares.",
      "Para cada ponto, indique o processo envolvido, a evidência atual, o responsável e a lacuna observada. Se o controle existente já atende à necessidade, registre a justificativa. Quando faltar evidência, identifique onde ela deve ser gerada na rotina.",
      "Escolha uma ordem concluída e confira se é possível recuperar a instrução utilizada, a habilitação do operador e o tratamento dos desvios. Use as falhas encontradas para priorizar ações e verifique o resultado em uma auditoria interna."
    ],
    "question": "Um sistema digital garante a certificação?",
    "answer": "Não. Ele pode facilitar o registro e a recuperação das evidências. A avaliação do sistema de gestão cabe à organização e ao organismo certificador."
  },
};
