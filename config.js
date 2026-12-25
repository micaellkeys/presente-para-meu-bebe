/* ============================================================
   TUDO QUE VOCÊ PODE QUERER TROCAR ESTÁ AQUI.
   Mude só o que está entre aspas, salve e publique de novo.
   ============================================================ */
const CONFIG = {
  apelido: "Moh",

  // Código do presente (4 dígitos). Cada fase entrega um deles, na ordem.
  codigo: "2512",

  // O prêmio escondido na raspadinha
  vale: {
    titulo: "Vale R$ 50",
    texto: "Pra você gastar no que quiser!",
    assinatura: "Seu Papai Noel ❤️",
    recado: "Tira um print e me manda pra resgatar 😘"
  },

  perguntas: [
    { pergunta: "Onde foi nosso primeiro beijo?",
      opcoes: ["No shopping", "Na praia", "Na sua casa"], certa: "Na sua casa",
      zoeira: "Errou o NOSSO primeiro beijo?? Vou fingir que não vi 😒" },
    { pergunta: "Em que mês a gente se conheceu?",
      opcoes: ["Setembro", "Agosto", "Outubro"], certa: "Setembro",
      zoeira: "Nem o Papai Noel acreditou nessa resposta 🎅" },
    { pergunta: "Quantas vezes a gente já foi no cinema juntos?",
      opcoes: ["1", "2", "3"], certa: "2",
      zoeira: "Foi com quem essa aí, hein? 🤨" },
    { pergunta: "Qual a data do meu aniversário?",
      opcoes: ["24 de abril", "18 de janeiro", "22 de abril", "26 de abril"], certa: "26 de abril",
      zoeira: "Seu presente acabou de perder 10 reais 💸" },
    { pergunta: "Que dia da semana era quando te pedi em namoro?",
      opcoes: ["Sábado", "Sexta", "Quarta"], certa: "Quarta",
      zoeira: "Eu nervosão naquele dia e você nem lembra 😭" }
  ],

  // Foto e legenda liberadas no fim de cada fase
  premios: [
    { foto: "fotos/premio1.jpg", legenda: "Você é meu orgulho bebe ❤️" },
    { foto: "fotos/premio2.jpg", legenda: "meus dias são muito mais felizes com você meu bem hihihi❤️" },
    { foto: "fotos/premio3.jpg", legenda: "Nós dois no seu primeiro dia de aula hehehehe 😊" },
    { foto: "fotos/premio4.jpg", legenda: "De todos os presentes, você é o meu preferido 🌹" }
  ],

  // Fotos quadradas do jogo da memória: cada uma vira um par.
  fotosMemoria: ["fotos/par1.jpg", "fotos/par2.jpg", "fotos/par3.jpg",
                 "fotos/par4.jpg", "fotos/par5.jpg", "fotos/par6.jpg",
                 "fotos/par7.jpg", "fotos/par8.jpg", "fotos/par9.jpg"],

  // Fotos que passam no céu do trenó aos 5, 10, 15 e 20 pontos
  fotosVoo: ["fotos/voo1.jpg", "fotos/voo2.jpg", "fotos/voo3.jpg", "fotos/voo4.jpg"],

  // Quanto precisa fazer para vencer
  metaPresentes: 30,
  metaTreno: 30,

  frasesCarvao: [
    "Três carvões! Já anotei seu nome aqui 📝",
    "Isso era carvão, amor, não brigadeiro 😂",
    "O saco pediu demissão. Bora de novo?"
  ],
  frasesBatida: [
    "A chaminé tava parada, viu? 😂",
    "CNH de trenó: reprovada 🛷",
    "As renas pediram pra descer 🦌",
    "Quem colocou essa chaminé aí?!",
    "Fechei até os olhos nessa 🙈",
    "Foi o vento. Com certeza foi o vento 🌬️",
    "O seguro do trenó não cobre isso 💸"
  ],

  // A carta. O botão "AMÉM 🙏" aparece no fim da primeira parte.
  carta: [
`HIHIHI PARABÉNS VOCÊ GANHOU MEU AMOOORRR!!! ❤️❤️🥳🥳

FELIZ NATAL ❤️

Eu te amo muito MUITO MUITO, obrigado por tudo q faz por mim, sou grato de verdade por Deus ter mandado você pra minha vida e q essa data possa se repetir por muitos anos.. ja consigo imaginar nossos filhos correndo na sala e brincando enquanto a gente ta organizando alguma coisa na cozinha pro almoço de Natal em familia, ouvi um AMÉM??`,
` Que Jesus possa abençoar nossa união e q tbm nao venhamos nunca esquecer q Ele deve ser prioridade em nossas vidas.

Feliz aniversário Jesus, nós te amamos ♥️

Eu te amo meu amor ♥️`
  ]
};
