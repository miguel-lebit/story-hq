var heroi = {
    nome: "Herói",
    poder: "Super Força",
    origem: "",
    svg: ""
};

function desenharAvatar(pele, roupa, acessorio) {
    var extra = "";
    if (acessorio === "fones") {
        extra = '<rect x="22" y="35" width="8" height="18" rx="4" fill="#ef4444" stroke="#000" stroke-width="2"/>' +
                '<rect x="70" y="35" width="8" height="18" rx="4" fill="#ef4444" stroke="#000" stroke-width="2"/>';
    } else if (acessorio === "visor") {
        extra = '<rect x="32" y="38" width="36" height="11" rx="3" fill="#38bdf8" stroke="#000" stroke-width="2"/>';
    } else if (acessorio === "mascara") {
        extra = '<rect x="30" y="38" width="40" height="10" rx="2" fill="#000"/>' +
                '<circle cx="43" cy="43" r="2.5" fill="#fff"/><circle cx="57" cy="43" r="2.5" fill="#fff"/>';
    }

    return '<svg viewBox="0 0 100 100" width="130" height="130">' +
        '<rect width="100" height="100" fill="#e0f2fe"/>' +
        '<circle cx="50" cy="45" r="22" fill="' + pele + '" stroke="#000" stroke-width="3"/>' +
        '<path d="M28 38 Q50 15 72 38" fill="#1e293b" stroke="#000" stroke-width="3"/>' +
        '<circle cx="43" cy="45" r="3" fill="#000"/><circle cx="57" cy="45" r="3" fill="#000"/>' +
        extra +
        '<path d="M44 55 Q50 61 56 55" fill="none" stroke="#000" stroke-width="3"/>' +
        '<path d="M25 95 Q50 68 75 95 Z" fill="' + roupa + '" stroke="#000" stroke-width="3"/>' +
    '</svg>';
}

function atualizarPreview() {
    var pele = document.getElementById("select-pele").value;
    var roupa = document.getElementById("select-roupa").value;
    var acessorio = document.getElementById("select-acessorio").value;
    document.getElementById("preview-avatar").innerHTML = desenharAvatar(pele, roupa, acessorio);
}

atualizarPreview();

function iniciarJogo() {
    var nomeDigitado = document.getElementById("input-nome").value.trim();
    var poderDigitado = document.getElementById("input-poder").value.trim();
    var pele = document.getElementById("select-pele").value;
    var roupa = document.getElementById("select-roupa").value;
    var acessorio = document.getElementById("select-acessorio").value;
    var origem = document.getElementById("select-origem").value;

    heroi.nome = nomeDigitado !== "" ? nomeDigitado : "Sombra Neon";
    heroi.poder = poderDigitado !== "" ? poderDigitado : "Golpe Relâmpago";
    heroi.origem = origem;
    heroi.svg = desenharAvatar(pele, roupa, acessorio);

    document.getElementById("tela-criador").classList.add("escondido");
    document.getElementById("tela-historia").classList.remove("escondido");
    document.getElementById("avatar-cena").innerHTML = heroi.svg;
    document.getElementById("nome-cena").innerText = heroi.nome;

    carregarCena("origem");
}

function carregarCena(cena) {
    var textoEl = document.getElementById("texto-cena");
    var efeitoEl = document.getElementById("efeito-sonoro");
    var opcoesEl = document.getElementById("container-opcoes");
    opcoesEl.innerHTML = "";

    if (cena === "origem") {
        efeitoEl.innerText = "ORIGEM!! ⚡";
        textoEl.innerText = heroi.origem + " Hoje à noite, com o poder [" + heroi.poder + "], " + heroi.nome + " precisa salvar a metrópole de uma ameaça gigante!";
        criarBotao("▶ Saltar para o topo da Torre Central", function() { carregarCena("inicio"); });
    }
    else if (cena === "inicio") {
        efeitoEl.innerText = "KRA-KOOM!! 💥";
        textoEl.innerText = "Um Colosso Mecânico de 30 metros agarrou o reator no topo da torre e está sugando toda a energia da cidade! Ele dispara um raio laser na sua direção!";
        criarBotao("1. Saltar pelos cabos de aço para chegar às costas dele", function() { carregarCena("cabos"); });
        criarBotao("2. Usar os refletores da torre para cegar os sensores dele", function() { carregarCena("refletores"); });
        criarBotao("3. [PODER: " + heroi.poder + "] Partir para o ataque direto!", function() { carregarCena("poder"); }, true);
    }
    else if (cena === "cabos") {
        efeitoEl.innerText = "SWOOSH!! 🌪️";
        textoEl.innerText = "Você desliza pelos cabos em alta velocidade e pousa bem em cima da armadura do Colosso, onde fica o núcleo de energia exposto!";
        criarBotao("Arrancar o núcleo de energia agora!", function() { carregarCena("fim_epico"); });
        criarBotao("Sabotar os propulsores antes", function() { carregarCena("fim_estrategia"); });
    }
    else if (cena === "refletores") {
        efeitoEl.innerText = "FLASH!! ✨";
        textoEl.innerText = "A luz intensa deixa o robô desorientado! Ele começa a girar sem controle e abre uma brecha na guarda, mas prepara um pulso elétrico!";
        criarBotao("Aproveitar a brecha e atingir o peito do robô", function() { carregarCena("fim_epico"); });
        criarBotao("Ficar parado esperando ele parar de girar", function() { carregarCena("fim_derrota"); });
    }
    else if (cena === "poder") {
        efeitoEl.innerText = "ZAP-POW!! ⚡";
        textoEl.innerText = heroi.nome + " concentra toda a energia de [" + heroi.poder + "] e atravessa o raio laser, atingindo em cheio o centro do Colosso Mecânico!";
        criarBotao("Ver o desfecho da batalha!", function() { carregarCena("fim_epico"); });
    }
    else if (cena === "fim_epico") {
        efeitoEl.innerText = "VITÓRIA!! 🏆";
        textoEl.innerText = "BOOOOM!! O Colosso desmorona em faíscas e a energia volta para toda a cidade! Os telões mostram o rosto de " + heroi.nome + " como o maior herói da metrópole!";
        criarBotao("🔄 Jogar com Outro Herói", function() { location.reload(); });
    }
    else if (cena === "fim_estrategia") {
        efeitoEl.innerText = "LENDÁRIO!! 🔥";
        textoEl.innerText = "Sem propulsores, o Colosso perde o equilíbrio e cai direto no oceano sem destruir um único prédio! Uma vitória perfeita de " + heroi.nome + "!";
        criarBotao("🔄 Jogar com Outro Herói", function() { location.reload(); });
    }
    else if (cena === "fim_derrota") {
        efeitoEl.innerText = "BZZZT!! 💫";
        textoEl.innerText = "O pulso elétrico atingiu a torre e derrubou você na rede de proteção! O Colosso ainda está de pé!";
        criarBotao("↩ Voltar para a luta!", function() { carregarCena("inicio"); });
    }
}

function criarBotao(texto, acao, especial) {
    var btn = document.createElement("button");
    btn.className = especial ? "btn-hq btn-opcao btn-especial" : "btn-hq btn-opcao";
    btn.innerText = texto;
    btn.onclick = acao;
    document.getElementById("container-opcoes").appendChild(btn);
}