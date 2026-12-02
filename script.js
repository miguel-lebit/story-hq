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

// Desenha o boneco inicial assim que a página abre
atualizarPreview();

function iniciarJogo() {
    var nomeDigitado = document.getElementById("input-nome").value.trim();
    var poderDigitado = document.getElementById("input-poder").value.trim();
    var pele = document.getElementById("select-pele").value;
    var roupa = document.getElementById("select-roupa").value;
    var acessorio = document.getElementById("select-acessorio").value;
    var origem = document.getElementById("select-origem").value;

    heroi.nome = nomeDigitado !== "" ? nomeDigitado : "Herói Misterioso";
    heroi.poder = poderDigitado !== "" ? poderDigitado : "Coragem";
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
        efeitoEl.innerText = "ORIGEM!! 📖";
        textoEl.innerText = heroi.origem + " Agora, com o poder [" + heroi.poder + "], " + heroi.nome + " está pronto para a ação!";
        criarBotao("▶ Ir para a sala de aula", function() { carregarCena("inicio"); });
    }
    else if (cena === "inicio") {
        efeitoEl.innerText = "BZZZT!!";
        textoEl.innerText = "As luzes piscam e um código aparece na lousa: '2 + 2 x 2 = ?'. A porta se tranca! O que você faz?";
        criarBotao("1. Tocar no quadro negro para investigar", function() { carregarCena("quadro"); });
        criarBotao("2. Gritar para avisar a turma", function() { carregarCena("turma"); });
        criarBotao("3. [PODER: " + heroi.poder + "] Usar minha habilidade!", function() { carregarCena("poder"); }, true);
    }
    else if (cena === "quadro") {
        efeitoEl.innerText = "WHOOSH!!";
        textoEl.innerText = "Uma passagem secreta se abre atrás da estante revelando um laboratório antigo!";
        criarBotao("Entrar no laboratório", function() { carregarCena("fim_lab"); });
        criarBotao("Voltar para a sala", function() { carregarCena("inicio"); });
    }
    else if (cena === "turma") {
        efeitoEl.innerText = "CRASH!!";
        textoEl.innerText = "O código inicia uma contagem regressiva: 10... 9... 8... Qual é a resposta?";
        criarBotao("Responder 6 (multiplicação primeiro!)", function() { carregarCena("fim_vitoria"); });
        criarBotao("Responder 8", function() { carregarCena("fim_erro"); });
    }
    else if (cena === "poder") {
        efeitoEl.innerText = "ZAP!! ⚡";
        textoEl.innerText = "Usando [" + heroi.poder + "], " + heroi.nome + " resolve que 2 + (2 x 2) = 6 e desativa a armadilha!";
        criarBotao("Ver final de herói!", function() { carregarCena("fim_vitoria"); });
    }
    else if (cena === "fim_lab") {
        efeitoEl.innerText = "FIM - PARTE 1";
        textoEl.innerText = heroi.nome + " encontrou o servidor secreto da escola. A aventura está só começando!";
        criarBotao("🔄 Criar Novo Personagem", function() { location.reload(); });
    }
    else if (cena === "fim_vitoria") {
        efeitoEl.innerText = "VITÓRIA!! 🏆";
        textoEl.innerText = "A resposta 6 destrancou a sala! " + heroi.nome + " salvou o dia usando [" + heroi.poder + "]!";
        criarBotao("🔄 Criar Novo Personagem", function() { location.reload(); });
    }
    else if (cena === "fim_erro") {
        efeitoEl.innerText = "POOF!! 💨";
        textoEl.innerText = "Ops! Primeiro fazemos 2 x 2 (4) e depois + 2 (total 6).";
        criarBotao("↩ Tentar novamente", function() { carregarCena("turma"); });
    }
}

function criarBotao(texto, acao, especial) {
    var btn = document.createElement("button");
    btn.className = especial ? "btn-hq btn-opcao btn-especial" : "btn-hq btn-opcao";
    btn.innerText = texto;
    btn.onclick = acao;
    document.getElementById("container-opcoes").appendChild(btn);
}