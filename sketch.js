let imgGameOver;
let imgVitoria;
let imgReiniciar;
let imgMenu;
let imgPausado;
let imgPausar;
let imgContinuar;
let fundoFinal;
let fundoFinalCapturado = false;
let cenario;
let backmenu;
let jogador;
let menu;
let fonte;
let estadoJogo = "menu";
let jogoPausado = false;
let imagemPausada = null;
let tempoInicioPausa = 0;
let hitboxesVisiveis = false;
let spritesBotao = [];
let logoFrames = [];
let musicaMenu;
let telasRound = [];
let somTiro;
let gameOverSound;
let vitoriaSound;
let alarmeSound;
let morteTrevor;
let trilhaSonora;
let sprites = {
  baixo: [],
  cima: [],
  direita: [],
  esquerda: [],
};

let tiros = [];

let cavaloSprites = {
  direita: [],
  esquerda: [],
  cima: [],
  baixo: [],
};

let servidor;
let servidorImg;

let cavalos = [];
let bugs = [];
let virus = [];

let tempoInicioJogo;
let tempoUltimoSpawn = 0;
let maxCavalos = 8;
let total_cavalos_criados = 0;

let maxBugs = 8;
let total_bugs_criados = 0;
let tempoUltimoSpawnBug = 0;

let maxVirus = 8;
let total_virus_criados = 0;
let tempoUltimoSpawnVirus = 0;

// FASE FINAL WARNING
let maxInimigosWarning = 8;

let totalCavalosWarning = 0;
let totalBugsWarning = 0;
let totalVirusWarning = 0;

let tempoUltimoSpawnWarning = 0;
let intervaloSpawnWarning = 1800;
let tempoInicioWarning = 0;

let roundAtual = 1;
let estadoRound = "jogando";
let tempoTransicaoRound = 0;

let plantinha;

let mapeamentoTiro = {
  direita: {
    frames: [
      { x: 10, y: 300 },
      { x: 380, y: 300 },
      { x: 710, y: 300 },
      { x: 1060, y: 300 },
      { x: 1410, y: 300 },
    ],
    frameWidth: 350,
    frameHeight: 320,
  },

  esquerda: {
    frames: [
      { x: 20, y: 320 },
      { x: 370, y: 320 },
      { x: 730, y: 320 },
      { x: 1060, y: 320 },
      { x: 1420, y: 320 },
    ],
    frameWidth: 350,
    frameHeight: 320,
  },

  baixo: {
    frames: [
      { x: 330, y: 10 },
      { x: 330, y: 315 },
      { x: 345, y: 620 },
      { x: 335, y: 925 },
      { x: 330, y: 1230 },
    ],
    frameWidth: 360,
    frameHeight: 320,
  },

  cima: {
    frames: [
      { x: 350, y: 10 },
      { x: 350, y: 310 },
      { x: 350, y: 620 },
      { x: 350, y: 935 },
      { x: 350, y: 1240 },
    ],
    frameWidth: 320,
    frameHeight: 310,
  },
};

let tirosSprites = {};
let animacoesTiro = {};

// MAPEAMENTO DOS FRAMES DO BUG
let mapeamentoBug = {
  direita: {
    frames: [
      { x: 10, y: 300 },
      { x: 380, y: 300 },
      { x: 710, y: 300 },
      { x: 1060, y: 300 },
      { x: 1410, y: 300 },
    ],
    frameWidth: 350,
    frameHeight: 320,
  },

  esquerda: {
    frames: [
      { x: 20, y: 320 },
      { x: 370, y: 320 },
      { x: 730, y: 320 },
      { x: 1060, y: 320 },
      { x: 1420, y: 320 },
    ],
    frameWidth: 350,
    frameHeight: 320,
  },

  baixo: {
    frames: [
      { x: 330, y: 10 },
      { x: 330, y: 315 },
      { x: 345, y: 620 },
      { x: 335, y: 925 },
      { x: 330, y: 1230 },
    ],
    frameWidth: 360,
    frameHeight: 320,
  },

  cima: {
    frames: [
      { x: 350, y: 10 },
      { x: 350, y: 310 },
      { x: 350, y: 620 },
      { x: 350, y: 935 },
      { x: 350, y: 1240 },
    ],
    frameWidth: 320,
    frameHeight: 310,
  },
};

let bugSprites = {};
let animacoesBug = {};

// MAPEAMENTO DOS FRAMES DO VÍRUS
let mapeamentoVirus = {
  direita: {
    frames: [
      { x: 0, y: 190 },
      { x: 408, y: 190 },
      { x: 817, y: 190 },
      { x: 1225, y: 190 },
      { x: 1634, y: 190 },
    ],
    frameWidth: 409,
    frameHeight: 390,
  },

  esquerda: {
    frames: [
      { x: 0, y: 190 },
      { x: 408, y: 190 },
      { x: 817, y: 190 },
      { x: 1225, y: 190 },
      { x: 1634, y: 190 },
    ],
    frameWidth: 409,
    frameHeight: 390,
  },

  baixo: {
    frames: [
      { x: 0, y: 0 },
      { x: 373, y: 0 },
      { x: 746, y: 0 },
      { x: 1119, y: 0 },
      { x: 1492, y: 0 },
    ],
    frameWidth: 373,
    frameHeight: 430,
  },

  cima: {
    frames: [
      { x: 0, y: 0 },
      { x: 373, y: 0 },
      { x: 746, y: 0 },
      { x: 1119, y: 0 },
      { x: 1492, y: 0 },
    ],
    frameWidth: 373,
    frameHeight: 430,
  },
};

let virusSprites = {};
let animacoesVirus = {};

class Hitbox {
  constructor(x, y, largura, altura) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.altura = altura;
  }

  mostrar() {
    noFill();
    stroke(255, 0, 0);

    rect(
      this.x * width,
      this.y * height,
      this.largura * width,
      this.altura * height,
    );
  }
}

let hitboxes = [
  new Hitbox(0, 0, 0.05, 1),
  new Hitbox(0.95, 0, 0.05, 1),

  new Hitbox(0, 0, 1, 0.1),
  new Hitbox(0, 0.85, 1, 0.15),

  new Hitbox(0.075, 0.2, 0.075, 0.1),
  new Hitbox(0.85, 0.2, 0.075, 0.1),

  new Hitbox(0.06, 0.68, 0.075, 0.1),
  new Hitbox(0.86, 0.68, 0.075, 0.1),
];

function preload() {
  tirosSprites = {
    direita: loadImage("Assets/Tiro/Tiro - Direita.png"),
    baixo: loadImage("Assets/Tiro/Tiro - Baixo.png"),
  };

  trilhaSonora = loadSound("Assets/audio/trilhaSonora.mp3");

  gameOverSound = loadSound("Assets/audio/gameover.mp3");
  vitoriaSound = loadSound("Assets/audio/vitoria.mp3");
  alarmeSound = loadSound("Assets/audio/alarme.mp3");

  morteTrevor = loadImage("Assets/Personagem/Morte/Morte.png");

  somTiro = loadSound("Assets/audio/tiro.mp3");
  cenario = loadImage("Assets/cenário/cenario.png");

  fonte = loadFont("Assets/font/PixelifySans-VariableFont_wght.ttf");

  backmenu = loadImage("Assets/cenário/menu.png");
  telasRound = [
    null,
    loadImage("Assets/cenário/round_1.png"),
    loadImage("Assets/cenário/round_2.png"),
    loadImage("Assets/cenário/round_3.png"),
  ];

  imgGameOver = loadImage("Assets/cenário/GameOver.png");
  imgVitoria = loadImage("Assets/cenário/Vitória.png");
  imgReiniciar = loadImage("Assets/cenário/Reiniciarbuttom.png");
  imgMenu = loadImage("Assets/cenário/Menubuttom.png");
  imgPausado = loadImage("Assets/cenário/pausado.png");
  imgPausar = loadImage("Assets/cenário/pausar.png");
  imgContinuar = loadImage("Assets/cenário/continuar.png");

  musicaMenu = loadSound("Assets/audio/music_menu.mp3");

  logoFrames = [
    loadImage("Assets/logo/frame_1.png"),
    loadImage("Assets/logo/frame_2.png"),
    loadImage("Assets/logo/frame_3.png"),
    loadImage("Assets/logo/frame_4.png"),
    loadImage("Assets/logo/frame_5.png"),
    loadImage("Assets/logo/frame_6.png"),
    loadImage("Assets/logo/frame_7.png"),
    loadImage("Assets/logo/frame_8.png"),
    loadImage("Assets/logo/frame_9.png"),
    loadImage("Assets/logo/frame_10.png"),
  ];

  spritesBotao = [
    loadImage("Assets/botao_frames_jogar/botao_frame_1_jogar.png"),
    loadImage("Assets/botao_frames_jogar/botao_frame_2_jogar.png"),
    loadImage("Assets/botao_frames_jogar/botao_frame_3_jogar.png"),
    loadImage("Assets/botao_frames_jogar/botao_frame_4_jogar.png"),
    loadImage("Assets/botao_frames_jogar/botao_frame_5_jogar.png"),
  ];

  // Sprites do jogador
  sprites.baixo = [
    loadImage("Assets/Personagem/baixo/parado.png"),
    loadImage("Assets/Personagem/baixo/Passo1.png"),
    loadImage("Assets/Personagem/baixo/Passo2.png"),
  ];

  sprites.cima = [
    loadImage("Assets/Personagem/cima/parado.png"),
    loadImage("Assets/Personagem/cima/passo1.png"),
    loadImage("Assets/Personagem/cima/passo2.png"),
  ];

  sprites.direita = [
    loadImage("Assets/Personagem/direita/Parado.png"),
    loadImage("Assets/Personagem/direita/passo1.png"),
    loadImage("Assets/Personagem/direita/passo2.png"),
  ];

  sprites.esquerda = [
    loadImage("Assets/Personagem/esquerda/Parado.png"),
    loadImage("Assets/Personagem/esquerda/passo1.png"),
    loadImage("Assets/Personagem/esquerda/passo2.png"),
  ];

  // Sprites dos cavalos de Troia
  cavaloSprites.direita = [
    loadImage("Assets/Cavalo De Troia/direita/CT_parado.png"),
    loadImage("Assets/Cavalo De Troia/direita/CT_passo1.png"),
  ];

  cavaloSprites.cima = [
    loadImage("Assets/Cavalo De Troia/cima/CT_cima_parado1.png"),
    loadImage("Assets/Cavalo De Troia/cima/CT_cima_passo1.png"),
  ];

  cavaloSprites.esquerda = [
    loadImage("Assets/Cavalo De Troia/esquerda/CT_parado.png"),
    loadImage("Assets/Cavalo De Troia/esquerda/CT_passo1.png"),
    loadImage("Assets/Cavalo De Troia/esquerda/CT_passo2.png"),
    loadImage("Assets/Cavalo De Troia/esquerda/CT_passo3.png"),
  ];

  cavaloSprites.baixo = [
    loadImage("Assets/Cavalo De Troia/baixo/CT_baixo_parado.png"),
    loadImage("Assets/Cavalo De Troia/baixo/CT_baixo_passo1.png"),
    loadImage("Assets/Cavalo De Troia/baixo/CT_baixo_passo2.png"),
    loadImage("Assets/Cavalo De Troia/baixo/CT_baixo_passo3.png"),
  ];

  // Servidor e decoração
  servidorImg = loadImage("Assets/Servidor/Servidor_frame1.png");

  plantinha = loadImage("Assets/plantinha.png.png");

  // Spritesheets do Bug
  bugSprites = {
    direita: loadImage(
      "Assets/Aranha Robótica/Sprite de Aranha Robótica - Direita.png",
    ),

    esquerda: loadImage(
      "Assets/Aranha Robótica/Sprite de Aranha Robótica - Esquerda.png",
    ),

    baixo: loadImage(
      "Assets/Aranha Robótica/Sprite de Aranha Robótica - Baixo.png",
    ),

    cima: loadImage(
      "Assets/Aranha Robótica/Sprite de Aranha Robótica - Cima.png",
    ),
  };

  // Spritesheets do Vírus
  virusSprites = {
    direita: loadImage("Assets/Vírus/Vírus.png"),

    esquerda: loadImage("Assets/Vírus/Vírus - Esquerda.png"),

    baixo: loadImage("Assets/Vírus/virus_baixo_spritesheet.png"),

    cima: loadImage("Assets/Vírus/virus_costas_spritesheet.png"),
  };

  // Animações do Tiro
  animacoesTiro = {
    direita: new Animacao(mapeamentoTiro.direita, tirosSprites.direita),
    esquerda: new Animacao(mapeamentoTiro.esquerda, tirosSprites.esquerda),
    cima: new Animacao(mapeamentoTiro.cima, tirosSprites.cima),
    baixo: new Animacao(mapeamentoTiro.baixo, tirosSprites.baixo),
  };

  // Animações do Bug
  animacoesBug = {
    direita: new Animacao(mapeamentoBug.direita, bugSprites.direita),

    esquerda: new Animacao(mapeamentoBug.esquerda, bugSprites.esquerda),

    baixo: new Animacao(mapeamentoBug.baixo, bugSprites.baixo),

    cima: new Animacao(mapeamentoBug.cima, bugSprites.cima),
  };

  // Animações do Vírus
  animacoesVirus = {
    direita: new Animacao(mapeamentoVirus.direita, virusSprites.direita),

    esquerda: new Animacao(mapeamentoVirus.esquerda, virusSprites.esquerda),

    baixo: new Animacao(mapeamentoVirus.baixo, virusSprites.baixo),

    cima: new Animacao(mapeamentoVirus.cima, virusSprites.cima),
  };
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  if (somTiro && somTiro.isLoaded()) {
    somTiro.playMode("restart");
  }

  menu = new Menu(backmenu, spritesBotao, logoFrames, fonte);

  jogador = new Jogador(width / 2, height * 0.65, sprites);

  posicionarServidor();
}

function posicionarServidor() {
  let xServidor = width * 0.5 - 60;
  let yServidor = height * 0.43 - 55;

  if (!servidor) {
    servidor = new Servidor(xServidor, yServidor, servidorImg);
  } else {
    servidor.x = xServidor;
    servidor.y = yServidor;
  }
}

function atirar() {
  const centroX = jogador.x + jogador.largura / 2;
  const centroY = jogador.y + jogador.altura / 2 + 6;
  const recuo = 12;
  let x = centroX;
  let y = centroY;

  // O projétil nasce junto à borda do personagem voltada para o disparo.
  if (jogador.direcao === "cima") y = jogador.y + recuo + 6;
  if (jogador.direcao === "baixo") y = jogador.y + jogador.altura - recuo + 6;
  if (jogador.direcao === "esquerda") x = jogador.x + recuo;
  if (jogador.direcao === "direita") x = jogador.x + jogador.largura - recuo;

  let tiro = new Tiro(x, y, jogador.direcao, tirosSprites, animacoesTiro);

  tiros.push(tiro);

  if (somTiro && somTiro.isLoaded() && !somTiro.isPlaying()) {
    somTiro.setVolume(0.3);
    somTiro.play();
  }
}

// CRIAR CAVALO DE TROIA
function criarCavalo() {
  let locaisSpawn = [
    { x: 0, y: height * 0.27 },
    { x: 0, y: height * 0.3 },
    { x: 0, y: height * 0.33 },

    { x: width, y: height * 0.27 },
    { x: width, y: height * 0.3 },
    { x: width, y: height * 0.33 },

    { x: width * 0.47, y: 0 },
    { x: width * 0.5, y: 0 },
    { x: width * 0.53, y: 0 },

    { x: width * 0.47, y: height },
    { x: width * 0.5, y: height },
    { x: width * 0.53, y: height },
  ];

  let local = random(locaisSpawn);

  cavalos.push(new Inimigo(local.x, local.y, cavaloSprites));
}

// CRIAR BUG
function criarBug() {
  console.log("Função criarBug foi chamada!");

  let locaisSpawn = [
    { x: 0, y: height * 0.27 },
    { x: 0, y: height * 0.3 },
    { x: 0, y: height * 0.33 },

    { x: width, y: height * 0.27 },
    { x: width, y: height * 0.3 },
    { x: width, y: height * 0.33 },

    { x: width * 0.47, y: 0 },
    { x: width * 0.5, y: 0 },
    { x: width * 0.53, y: 0 },

    { x: width * 0.47, y: height },
    { x: width * 0.5, y: height },
    { x: width * 0.53, y: height },
  ];

  let local = random(locaisSpawn);

  bugs.push(new Inimigo(local.x, local.y, null, animacoesBug));
}

// CRIAR VÍRUS
function criarVirus() {
  let locaisSpawn = [
    { x: 0, y: height * 0.27 },
    { x: 0, y: height * 0.3 },
    { x: 0, y: height * 0.33 },

    { x: width, y: height * 0.27 },
    { x: width, y: height * 0.3 },
    { x: width, y: height * 0.33 },

    { x: width * 0.47, y: 0 },
    { x: width * 0.5, y: 0 },
    { x: width * 0.53, y: 0 },

    { x: width * 0.47, y: height },
    { x: width * 0.5, y: height },
    { x: width * 0.53, y: height },
  ];

  let local = random(locaisSpawn);

  virus.push(new Inimigo(local.x, local.y, null, animacoesVirus));

  console.log("Quantidade de Vírus:", virus.length);
}

function draw() {
  musicaJogando()
  if (estadoJogo === "menu") {
    if (menu) {
      menu.mostrar();
    }
    return;
  }

  if (estadoJogo === "jogando" && jogoPausado) {
    if (imagemPausada) image(imagemPausada, 0, 0, width, height);
    mostrarOverlayPausa();
    mostrarBotaoPausa();
    return;
  }

  if (estadoJogo === "jogando" && jogador.vida <= 0) {
    capturarFundoFinal();
    jogador.iniciarMorte();
    estadoJogo = "morrendo";
  } else if (estadoJogo === "jogando" && servidor.foiDestruido()) {
    finalizarGameOver();
  }

  if (
    estadoJogo === "jogando" &&
    roundAtual === 3 &&
    estadoRound === "round3" &&
    total_virus_criados >= maxVirus &&
    virus.length === 0
  ) {
    estadoRound = "aguardandoWarning";

    totalCavalosWarning = 0;
    totalBugsWarning = 0;
    totalVirusWarning = 0;

    tempoInicioWarning = millis();
  }

  if (
    estadoJogo === "jogando" &&
    estadoRound === "warning" &&
    totalCavalosWarning >= maxInimigosWarning &&
    totalBugsWarning >= maxInimigosWarning &&
    totalVirusWarning >= maxInimigosWarning &&
    cavalos.length === 0 &&
    bugs.length === 0 &&
    virus.length === 0
  ) {
    finalizarVitoria();
  }

  if (estadoJogo === "jogando") {
    jogar();

    // Fim da rodada 1: todos os cavalos foram derrotados.
    if (
      roundAtual === 1 &&
      total_cavalos_criados >= maxCavalos &&
      cavalos.length === 0 &&
      estadoRound === "jogando"
    ) {
      estadoRound = "transicao";
      tempoTransicaoRound = millis();
    }

    // Fim da rodada 2: todos os Bugs foram derrotados.
    if (
      roundAtual === 2 &&
      total_bugs_criados >= maxBugs &&
      bugs.length === 0 &&
      estadoRound === "round2"
    ) {
      estadoRound = "transicao";
      tempoTransicaoRound = millis();
    }

    // Espera 5 segundos antes de anunciar a próxima rodada.
    if (estadoRound === "transicao" && millis() - tempoTransicaoRound >= 5000) {
      roundAtual++;

      estadoRound = "anunciando";
      tempoTransicaoRound = millis();
    }

    // Mostra o anúncio e inicia a próxima rodada após 5 segundos.
    if (
      estadoRound === "anunciando" &&
      millis() - tempoTransicaoRound >= 5000
    ) {
      if (roundAtual === 1) {
        estadoRound = "jogando";
        tempoInicioJogo = millis();
        tempoUltimoSpawn = millis();
      } else if (roundAtual === 2) {
        estadoRound = "round2";
        tempoUltimoSpawnBug = millis();
      } else if (roundAtual === 3) {
        estadoRound = "round3";
        tempoUltimoSpawnVirus = millis();
      }
    }

    // Surgimento gradual dos cavalos na rodada 1.
    if (
      roundAtual === 1 &&
      estadoRound === "jogando" &&
      millis() - tempoInicioJogo >= 10000 &&
      millis() - tempoUltimoSpawn >= 5000 &&
      total_cavalos_criados < maxCavalos
    ) {
      criarCavalo();

      total_cavalos_criados++;
      tempoUltimoSpawn = millis();
    }

    // Surgimento gradual dos Bugs na rodada 2.
    if (
      roundAtual === 2 &&
      estadoRound === "round2" &&
      total_bugs_criados < maxBugs &&
      millis() - tempoUltimoSpawnBug >= 5000
    ) {
      criarBug();

      total_bugs_criados++;
      tempoUltimoSpawnBug = millis();
    }

    // Surgimento gradual dos Vírus na rodada 3.
    if (
      roundAtual === 3 &&
      estadoRound === "round3" &&
      total_virus_criados < maxVirus &&
      millis() - tempoUltimoSpawnVirus >= 5000
    ) {
      criarVirus();

      total_virus_criados++;
      tempoUltimoSpawnVirus = millis();
    }

    // Surgimento dos inimigos durante a fase WARNING.
    if (
      estadoRound === "warning" &&
      millis() - tempoUltimoSpawnWarning >= intervaloSpawnWarning
    ) {
      let tiposDisponiveis = [];

      if (totalCavalosWarning < maxInimigosWarning) {
        tiposDisponiveis.push("cavalo");
      }

      if (totalBugsWarning < maxInimigosWarning) {
        tiposDisponiveis.push("bug");
      }

      if (totalVirusWarning < maxInimigosWarning) {
        tiposDisponiveis.push("virus");
      }

      if (tiposDisponiveis.length > 0) {
        let tipoEscolhido = random(tiposDisponiveis);

        if (tipoEscolhido === "cavalo") {
          criarCavalo();
          cavalos[cavalos.length - 1].velocidade = 2.2;
          totalCavalosWarning++;
        }

        if (tipoEscolhido === "bug") {
          criarBug();
          bugs[bugs.length - 1].velocidade = 2.2;
          totalBugsWarning++;
        }

        if (tipoEscolhido === "virus") {
          criarVirus();
          virus[virus.length - 1].velocidade = 2.2;
          totalVirusWarning++;
        }
      }

      tempoUltimoSpawnWarning = millis();
    }

    // Espera 3 segundos antes de mostrar o WARNING.
    if (
      estadoRound === "aguardandoWarning" &&
      millis() - tempoInicioWarning >= 3000
    ) {
      estadoRound = "avisoWarning";
      tempoInicioWarning = millis();
      tocarAlarmeFinal();
    }

    // Mantém o aviso piscando durante 5 segundos.
    if (
      estadoRound === "avisoWarning" &&
      millis() - tempoInicioWarning >= 5000
    ) {
      estadoRound = "warning";
      tempoUltimoSpawnWarning = millis();
    }

    // Atualiza e desenha os cavalos.
    for (let cavalo of cavalos) {
      let distanciaJogador = dist(
        cavalo.x + cavalo.largura / 2,
        cavalo.y + cavalo.altura / 2,
        jogador.x + jogador.largura / 2,
        jogador.y + jogador.altura / 2,
      );

      if (distanciaJogador <= 200) {
        cavalo.mover(jogador);
        cavalo.atacar(jogador);
      } else {
        cavalo.mover(servidor);
        cavalo.atacar(servidor);
      }

      cavalo.animar();
      cavalo.mostrar();
      cavalo.mostrarVida();
    }

    // Atualiza e desenha os Bugs.
    for (let bug of bugs) {
      let distanciaJogador = dist(
        bug.x + bug.largura / 2,
        bug.y + bug.altura / 2,
        jogador.x + jogador.largura / 2,
        jogador.y + jogador.altura / 2,
      );

      if (distanciaJogador <= 200) {
        bug.mover(jogador);
        bug.atacar(jogador);
      } else {
        bug.mover(servidor);
        bug.atacar(servidor);
      }

      bug.animar();
      bug.mostrar();
      bug.mostrarVida();
    }

    // Atualiza e desenha os Vírus.
    for (let inimigoVirus of virus) {
      let distanciaJogador = dist(
        inimigoVirus.x + inimigoVirus.largura / 2,
        inimigoVirus.y + inimigoVirus.altura / 2,
        jogador.x + jogador.largura / 2,
        jogador.y + jogador.altura / 2,
      );

      if (distanciaJogador <= 200) {
        inimigoVirus.mover(jogador);
        inimigoVirus.atacar(jogador);
      } else {
        inimigoVirus.mover(servidor);
        inimigoVirus.atacar(servidor);
      }

      inimigoVirus.animar();
      inimigoVirus.mostrar();
      inimigoVirus.mostrarVida();
    }

    if (servidor.foiDestruido()) {
      finalizarGameOver();
    }
  }

  if (estadoJogo === "jogando" && estadoRound === "anunciando") {
    mostrarAnuncioRound();
  }

  if (estadoJogo === "jogando" && hitboxesVisiveis) {
    mostrarHitboxes();
  }

  if (estadoJogo === "morrendo") {
    if (jogador.morteConcluida) {
      finalizarGameOver();
    } else {
      image(fundoFinal, 0, 0, width, height);
      jogador.animarMorte();
      jogador.mostrarMorte(morteTrevor);
    }
  }

  if (estadoJogo === "gameover" || estadoJogo === "vitoria") {
    telaFinal();
  }

  if (estadoJogo === "jogando" && estadoRound === "warning") {
    mostrarWarning();
  }

  if (estadoJogo === "jogando") {
    mostrarBotaoPausa();
  }
}

function mostrarWarning() {
  let pulsacao = (sin(millis() / 250) + 1) / 2;
  let transparencia = map(pulsacao, 0, 1, 35, 100);

  push();

  // Pulso vermelho sem escurecer a tela.
  noStroke();
  fill(255, 0, 0, transparencia);
  rect(0, 0, width, height);

  // Texto WARNING.
  textAlign(CENTER, CENTER);
  textFont(fonte);
  textStyle(BOLD);
  textSize(Math.min(width * 0.09, 90));

  fill(255, 255, 255);
  text("WARNING", width / 2, height * 0.13);

  pop();
}

function mostrarHitboxes() {
  push();
  noFill();
  strokeWeight(2);

  // Obstáculos do cenário.
  for (let hitbox of hitboxes) {
    hitbox.mostrar();
  }

  // Jogador: caixa efetiva usada por checarColisao().
  const caixaJogador = jogador.hitbox();
  stroke(0, 255, 0);
  rect(
    caixaJogador.x,
    caixaJogador.y,
    caixaJogador.largura,
    caixaJogador.altura,
  );

  // Servidor.
  let caixaServidor = servidor.serverHitbox();
  stroke(255, 220, 0);
  rect(
    caixaServidor.x,
    caixaServidor.y,
    caixaServidor.largura,
    caixaServidor.altura,
  );

  // Inimigos atingidos pelos tiros.
  stroke(255, 0, 255);
  for (let lista of [cavalos, bugs, virus]) {
    for (let inimigo of lista) {
      let caixa = inimigo.inimigoHitbox();
      rect(caixa.x, caixa.y, caixa.largura, caixa.altura);
    }
  }

  pop();
}

function dimensoesBotaoPausa() {
  const tamanho = 38;
  return {
    x: width - tamanho - 18,
    y: 18,
    largura: tamanho,
    altura: tamanho
  };
}

function mostrarBotaoPausa() {
  const b = dimensoesBotaoPausa();

  image(
    imgPausar,
    b.x,
    b.y,
    b.largura,
    b.altura
  );
}


function botoesPausa() {
  const largura = width * 0.25;
  const altura = height * 0.11;
  const centroX = width / 2;

  return {
    continuar: { x: centroX, y: height * 0.56, largura, altura },
    reiniciar: { x: centroX, y: height * 0.69, largura, altura },
    menu: { x: centroX, y: height * 0.82, largura, altura },
  };
}

function mostrarOverlayPausa() {
  const botoes = botoesPausa();

  push();
  noStroke();
  fill(0, 0, 0, 145);
  rect(0, 0, width, height);

  imageMode(CENTER);
  image(imgPausado, width / 2, height * 0.27, width * 0.4, height * 0.32);
  image(imgContinuar, botoes.continuar.x, botoes.continuar.y, botoes.continuar.largura, botoes.continuar.altura);
  image(imgReiniciar, botoes.reiniciar.x, botoes.reiniciar.y, botoes.reiniciar.largura, botoes.reiniciar.altura);
  image(imgMenu, botoes.menu.x, botoes.menu.y, botoes.menu.largura, botoes.menu.altura);
  pop();
}

function pausarJogo() {
  if (estadoJogo !== "jogando" || jogoPausado) return;

  imagemPausada = get();
  tempoInicioPausa = millis();
  jogoPausado = true;

  const contextoAudio = getAudioContext();
  if (contextoAudio.state === "running") contextoAudio.suspend();
}

function retomarJogo() {
  if (!jogoPausado) return;

  const duracaoPausa = millis() - tempoInicioPausa;
  if (Number.isFinite(tempoInicioJogo)) tempoInicioJogo += duracaoPausa;
  if (Number.isFinite(tempoUltimoSpawn)) tempoUltimoSpawn += duracaoPausa;
  if (Number.isFinite(tempoUltimoSpawnBug)) tempoUltimoSpawnBug += duracaoPausa;
  if (Number.isFinite(tempoUltimoSpawnVirus)) tempoUltimoSpawnVirus += duracaoPausa;
  if (Number.isFinite(tempoUltimoSpawnWarning)) tempoUltimoSpawnWarning += duracaoPausa;
  if (Number.isFinite(tempoInicioWarning)) tempoInicioWarning += duracaoPausa;
  if (Number.isFinite(tempoTransicaoRound)) tempoTransicaoRound += duracaoPausa;

  jogoPausado = false;
  imagemPausada = null;
  userStartAudio();
}

function clicouBotaoPausaMenu(acao) {
  const b = botoesPausa()[acao];
  return mouseX >= b.x - b.largura / 2 &&
    mouseX <= b.x + b.largura / 2 &&
    mouseY >= b.y - b.altura / 2 &&
    mouseY <= b.y + b.altura / 2;
}

function clicouBotaoContinuarPausa() {
  return clicouBotaoPausaMenu("continuar");
}

function clicouBotaoReiniciarPausa() {
  return clicouBotaoPausaMenu("reiniciar");
}

function clicouBotaoMenuPausa() {
  return clicouBotaoPausaMenu("menu");
}

function alternarPausa() {
  if (jogoPausado) retomarJogo();
  else pausarJogo();
}

function clicouBotaoPausa() {
  const b = dimensoesBotaoPausa();
  return mouseX >= b.x && mouseX <= b.x + b.largura &&
    mouseY >= b.y && mouseY <= b.y + b.altura;
}

function ativarAudioSeNecessario() {
  const contextoAudio = getAudioContext();
  if (contextoAudio.state !== "running") {
    userStartAudio();
  }
}

  function mousePressed() {
  if (estadoJogo === "jogando" && jogoPausado) {
    if (clicouBotaoContinuarPausa()) {
      retomarJogo();
    } else if (clicouBotaoReiniciarPausa()) {
      iniciarJogo();
    } else if (clicouBotaoMenuPausa()) {
      voltarMenu();
    }

    return false;
  }


  ativarAudioSeNecessario();

  if (estadoJogo === "jogando" && clicouBotaoPausa()) {
    pausarJogo();
    return false;
  }

  if (estadoJogo === "gameover" || estadoJogo === "vitoria") {
    if (clicouBotaoFinal("reiniciar")) {
      iniciarJogo();
    } else if (clicouBotaoFinal("menu")) {
      estadoJogo = "menu";
    }
    return;
  }

  if (estadoJogo === "menu") {
    if (!menu) {
      return;
    }


    if (!menu.clicouJogar()) {
      if (!musicaMenu.isPlaying()) {
        musicaMenu.setVolume(0.31);
        musicaMenu.loop();
      }
    } else {
      if (musicaMenu.isPlaying()) {
        musicaMenu.stop();
      }

      iniciarJogo();
    }
  }
  if (estadoJogo === "jogando" && mouseButton === LEFT) {
    atirar();
    return false;
  }
}

function voltarMenu() {
  jogoPausado = false;
  imagemPausada = null;
  tempoInicioPausa = 0;
  estadoJogo = "menu";
  userStartAudio();
}

function iniciarJogo() {
  userStartAudio();
  jogoPausado = false;
  imagemPausada = null;
  tempoInicioPausa = 0;

  if (alarmeSound && alarmeSound.isLoaded()) alarmeSound.stop();
  if (vitoriaSound && vitoriaSound.isLoaded()) vitoriaSound.stop();
  if (gameOverSound && gameOverSound.isLoaded()) gameOverSound.stop();

  fundoFinal = null;
  fundoFinalCapturado = false;
  cavalos.length = 0;
  bugs.length = 0;
  virus.length = 0;
  tiros.length = 0;
  totalCavalosWarning = 0;
  totalBugsWarning = 0;
  totalVirusWarning = 0;
  tempoUltimoSpawnWarning = 0;
  tempoInicioWarning = 0;

  jogador.x = width / 2;
  jogador.y = height * 0.65;
  jogador.vida = jogador.vidaMaxima;
  jogador.direcao = "baixo";
  jogador.andando = false;
  jogador.frameAtual = 0;
  jogador.tempoFrame = 0;
  jogador.iniciarMorte();

  servidor.vida = servidor.vidaMaxima;
  posicionarServidor();

  total_cavalos_criados = 0;
  total_bugs_criados = 0;
  total_virus_criados = 0;
  roundAtual = 1;
  estadoRound = "anunciando";

  tempoInicioJogo = millis();
  tempoUltimoSpawn = tempoInicioJogo;
  tempoUltimoSpawnBug = tempoInicioJogo;
  tempoUltimoSpawnVirus = tempoInicioJogo;
  tempoTransicaoRound = tempoInicioJogo;

  estadoJogo = "jogando";
}

function dimensoesBotoesFinais() {
  let largura = Math.min(220, (width - 48) / 2);
  let altura = 58;
  let espacamento = 16;
  let y = height / 2 + 34;
  let xReiniciar = (width - largura * 2 - espacamento) / 2;

  return {
    reiniciar: { x: xReiniciar, y, largura, altura },
    menu: { x: xReiniciar + largura + espacamento, y, largura, altura },
  };
}

function clicouBotaoFinal(acao) {
  let botao = dimensoesBotoesFinais()[acao];

  return (
    mouseX >= botao.x &&
    mouseX <= botao.x + botao.largura &&
    mouseY >= botao.y &&
    mouseY <= botao.y + botao.altura
  );
}

function tocarAlarmeFinal() {
  if (alarmeSound && alarmeSound.isLoaded()) {
    alarmeSound.stop();
    alarmeSound.setVolume(1.5);
    alarmeSound.play();
  }
}

function finalizarVitoria() {
  if (estadoJogo === "vitoria") return;

  capturarFundoFinal();
  estadoJogo = "vitoria";

  if (alarmeSound && alarmeSound.isLoaded()) {
    alarmeSound.stop();
  }

  if (vitoriaSound && vitoriaSound.isLoaded()) {
    vitoriaSound.stop();
    vitoriaSound.setVolume(0.5);
    vitoriaSound.play();
  }
}

function finalizarGameOver() {
  if (estadoJogo === "gameover") return;

  capturarFundoFinal();
  estadoJogo = "gameover";

  if (alarmeSound && alarmeSound.isLoaded()) {
    alarmeSound.stop();
  }

  if (gameOverSound && gameOverSound.isLoaded()) {
    gameOverSound.stop();
    gameOverSound.setVolume(0.5);
    gameOverSound.play();
  }
}

function telaFinal() {
  if (fundoFinal) {
    image(fundoFinal, 0, 0, width, height);
  } else {
    background(0);
  }

  noStroke();
  fill(0, 0, 0, 145);
  rect(0, 0, width, height);

  let imagemTitulo;

  if (estadoJogo === "gameover") {
    imagemTitulo = imgGameOver;
  } else {
    imagemTitulo = imgVitoria;
  }

  let larguraTitulo = Math.min(width * 0.65, 700);
  let alturaTitulo = (larguraTitulo * imagemTitulo.height) / imagemTitulo.width;

  image(
    imagemTitulo,
    (width - larguraTitulo) / 2,
    height * 0.18,
    larguraTitulo,
    alturaTitulo,
  );

  let botoes = dimensoesBotoesFinais();

  image(
    imgReiniciar,
    botoes.reiniciar.x,
    botoes.reiniciar.y,
    botoes.reiniciar.largura,
    botoes.reiniciar.altura,
  );

  image(
    imgMenu,
    botoes.menu.x,
    botoes.menu.y,
    botoes.menu.largura,
    botoes.menu.altura,
  );
}


function musicaJogando() {
  if (!trilhaSonora || !trilhaSonora.isLoaded()) return;

  if (estadoJogo === "jogando" && !trilhaSonora.isPlaying()) {
    trilhaSonora.setVolume(1.0);
    trilhaSonora.loop();
  } else if (estadoJogo !== "jogando" && trilhaSonora.isPlaying()) {
    trilhaSonora.stop();
  }
}


function mostrarAnuncioRound() {
  let imagemRound = telasRound[roundAtual];

  if (!imagemRound || imagemRound.width === 0) {
    return;
  }

  push();
  fill(0, 0, 0, 180);
  noStroke();
  rect(0, 0, width, height);

  let proporcao = imagemRound.width / imagemRound.height;
  let largura = Math.min(width * 0.48, height * 1.5);
  let altura = largura / proporcao;
  let progresso = constrain((millis() - tempoTransicaoRound) / 5000, 0, 1);
  let x = width - progresso * (width + largura);
  let y = (height - altura) / 2;

  image(imagemRound, x, y, largura, altura);
  pop();
}

function jogar() {
  image(cenario, 0, 0, width, height);

  let xAnterior = jogador.x;
  let yAnterior = jogador.y;

  jogador.mover();

  let hitboxServidor = servidor.serverHitbox();

  if (jogador.checarColisao(hitboxServidor)) {
    jogador.x = xAnterior;
    jogador.y = yAnterior;
  }

  for (let hitbox of hitboxes) {
    let hitboxPixels = {
      x: hitbox.x * width,
      y: hitbox.y * height,
      largura: hitbox.largura * width,
      altura: hitbox.altura * height,
    };

    if (jogador.checarColisao(hitboxPixels)) {
      jogador.x = xAnterior;
      jogador.y = yAnterior;
    }
  }

  servidor.mostrar();
  servidor.mostrarVida();

  jogador.animar();
  jogador.mostrar();
  jogador.mostrarVida();

  atualizarTiros();

  // Plantinhas decorativas.
  image(plantinha, width * 0.065, height * 0.2, 60, 60);

  image(plantinha, width * 0.05, height * 0.67, 60, 60);
}
function tocarTiro() {
  if (somTiro?.isLoaded() && !somTiro.isPlaying()) {
    somTiro.setVolume(0.3);
    somTiro.play();
  }
}

function keyPressed() {
  if (estadoJogo === "jogando" && (key.toLowerCase() === "p" || key === "Escape")) {
    alternarPausa();
    return false;
  }

  if (estadoJogo === "jogando" && jogoPausado) return false;

  ativarAudioSeNecessario();

  if (estadoJogo === "gameover" || estadoJogo === "vitoria") {
    if (key.toLowerCase() === "r") {
      iniciarJogo();
    } else if (key.toLowerCase() === "m") {
      estadoJogo = "menu";
    }
    return;
  }

  if (estadoJogo === "jogando") {
    if (key.toLowerCase() === "h") {
      hitboxesVisiveis = !hitboxesVisiveis;
      return;
    }

    if (key === "RButton" || key === " ") {
      atirar();
    }
  }
}

function atualizarTiros() {
  for (let i = tiros.length - 1; i >= 0; i--) {
    let tiro = tiros[i];

    tiro.mover();

    let acertou = false;

    // Os tiros podem acertar cavalos, Bugs e Vírus.
    let listasInimigos = [cavalos, bugs, virus];

    for (let lista of listasInimigos) {
      for (let j = lista.length - 1; j >= 0; j--) {
        let inimigo = lista[j];
        let hitbox = inimigo.inimigoHitbox();

        if (tiro.checarColisao(hitbox)) {
          inimigo.receberDano(tiro.dano);
          acertou = true;

          if (inimigo.estaMorto()) {
            lista.splice(j, 1);
          }

          break;
        }
      }

      if (acertou) {
        break;
      }
    }

    if (acertou || tiro.saiuDaTela()) {
      tiros.splice(i, 1);
    } else {
      tiro.mostrar();
    }
  }

  // Luz lilás perto do servidor.
  push();
  noStroke();

  fill(180, 100, 255, 15);
  ellipse(width * 0.5, height * 0.43, 260, 200);

  fill(180, 100, 255, 25);
  ellipse(width * 0.5, height * 0.43, 180, 140);

  fill(180, 100, 255, 35);
  ellipse(width * 0.5, height * 0.43, 100, 80);

  pop();
}

function capturarFundoFinal() {
  if (!fundoFinalCapturado) {
    fundoFinal = get();
    fundoFinal.filter(BLUR, 4);
    fundoFinalCapturado = true;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  posicionarServidor();
}
