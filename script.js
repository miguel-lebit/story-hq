var heroi = {
    nome: "Herói",
    poder: "Lâmina de Plasma",
    origem: "",
    svg: "",
    energia: 100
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

function atualizarHUD(faseTexto) {
    if (heroi.energia < 0) heroi.energia = 0;
    document.getElementById("hud-vida").innerText = heroi.energia + "%";
    if (faseTexto) {
        document.getElementById("hud-fase").innerText = faseTexto;
    }
}

function iniciarJogo() {
    var nomeDigitado = document.getElementById("input-nome").value.trim();
    var poderDigitado = document.getElementById("input-poder").value.trim();
    var pele = document.getElementById("select-pele").value;
    var roupa = document.getElementById("select-roupa").value;
    var acessorio = document.getElementById("select-acessorio").value;
    var origem = document.getElementById("select-origem").value;

    heroi.nome = nomeDigitado !== "" ? nomeDigitado : "Kael Sombrio";
    heroi.poder = poderDigitado !== "" ? poderDigitado : "Lâmina de Plasma";
    heroi.origem = origem;
    heroi.svg = desenharAvatar(pele, roupa, acessorio);
    heroi.energia = 100;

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

    // Se a energia acabar em qualquer momento, vai para derrota
    if (heroi.energia <= 0 && cena !== "game_over") {
        carregarCena("game_over");
        return;
    }

    if (cena === "origem") {
        atualizarHUD("Prólogo");
        efeitoEl.innerText = "DESTINO!! ⚡";
        textoEl.innerText = heroi.origem + " Diante dos portões de ferro da Cidadela Subterrânea, " + heroi.nome + " prepara [" + heroi.poder + "]. Um erro aqui pode custar tudo.";
        criarBotao("▶ Descer pelo abismo até a entrada", function() { carregarCena("fase1"); });
    }
    // FASE 1: A PONTE DE LAVA E AS TORRES SENTINELA
    else if (cena === "fase1") {
        atualizarHUD("1 / 4");
        efeitoEl.innerText = "SHING!! 🔥";
        textoEl.innerText = "Você chega a uma ponte estreita sobre um rio de magma. Duas Torres Sentinela miram lasers vermelhos no seu peito. O portão do outro lado está trancado por uma trava magnética.";
        criarBotao("1. Correr em zigue-zague para desviar dos tiros", function() {
            heroi.energia -= 35;
            atualizarHUD("1 / 4");
            carregarCena("fase1_ferido");
        });
        criarBotao("2. Usar os pilares quebrados como cobertura e avançar devagar", function() {
            carregarCena("fase2");
        });
        criarBotao("3. [PODER: " + heroi.poder + "] Destruir o gerador central da ponte!", function() {
            carregarCena("fase2_bonus");
        }, true);
    }
    else if (cena === "fase1_ferido") {
        efeitoEl.innerText = "ZAP!! 💥";
        textoEl.innerText = "Você conseguiu cruzar a ponte, mas um disparo acertou seu ombro (-35% de energia)! Você força a trava magnética e entra no salão interno.";
        criarBotao("Seguir para o Labirinto de Espelhos", function() { carregarCena("fase2"); });
    }
    else if (cena === "fase2_bonus") {
        atualizarHUD("2 / 4");
        efeitoEl.innerText = "KA-BOOM!! ⚡";
        textoEl.innerText = "Golpe perfeito! A explosão do gerador desativou todas as defesas da entrada e abriu uma passagem secreta direto para o Santuário Interno!";
        criarBotao("Avançar pelo atalho secreto", function() { carregarCena("fase3"); });
    }
    // FASE 2: O LABIRINTO DE ESPELHOS E A CHARADA DO GUARDIÃO
    else if (cena === "fase2") {
        atualizarHUD("2 / 4");
        efeitoEl.innerText = "ECHO!! 👁️";
        textoEl.innerText = "No Salão dos Espelhos, uma voz metálica ecoa: 'Três portas estão à sua frente. Uma leva ao abismo, outra às chamas eternas, e a terceira guarda um leão que não come há três anos. Qual você escolhe?'";
        criarBotao("Porta 1: O Abismo sem Fundo", function() {
            heroi.energia -= 60;
            atualizarHUD("2 / 4");
            carregarCena("fase2_erro");
        });
        criarBotao("Porta 2: As Chamas Eternas", function() {
            heroi.energia -= 60;
            atualizarHUD("2 / 4");
            carregarCena("fase2_erro");
        });
        criarBotao("Porta 3: O Leão faminto há 3 anos", function() {
            carregarCena("fase3");
        });
    }
    else if (cena === "fase2_erro") {
        efeitoEl.innerText = "ARGH!! 💀";
        textoEl.innerText = "Armadilha! Você sofreu dano grave (-60% de energia) e foi jogado de volta para a entrada do salão! (Dica: um leão sem comer há 3 anos já morreu de fome!)";
        criarBotao("Voltar e escolher a porta certa", function() { carregarCena("fase2"); });
    }
    // FASE 3: O GUARDIÃO DO NÚCLEO (CHEFE - ETAPA 1)
    else if (cena === "fase3") {
        atualizarHUD("3 / 4");
        efeitoEl.innerText = "ROOOAR!! 🤖";
        textoEl.innerText = "Você entra no Santuário! O Titã de Obsidiana — um guerreiro blindado de 4 metros — protege o Cristal do Núcleo. Ele ergue um escudo de energia impenetrável e prepara um golpe sísmico!";
        criarBotao("1. Atacar o escudo de frente com força total", function() {
            heroi.energia -= 50;
            atualizarHUD("3 / 4");
            carregarCena("fase3_contraataque");
        });
        criarBotao("2. Saltar para as vigas do teto e atacar pelas costas", function() {
            carregarCena("fase4");
        });
        criarBotao("3. [PODER: " + heroi.poder + "] Sobrecarregar o escudo dele!", function() {
            carregarCena("fase4");
        }, true);
    }
    else if (cena === "fase3_contraataque") {
        efeitoEl.innerText = "CRASH!! 🛡️";
        textoEl.innerText = "O escudo refletiu seu ataque (-50% de energia)! O Titã avança para o golpe final, mas deixou as costas expostas!";
        criarBotao("Esquivar e contra-atacar agora!", function() { carregarCena("fase4"); });
    }
    // FASE 4: BATALHA FINAL (CHEFE - ETAPA 2)
    else if (cena === "fase4") {
        atualizarHUD("4 / 4 - FINAL");
        efeitoEl.innerText = "OVERLOAD!! 🔥";
        textoEl.innerText = "O escudo do Titã quebrou! Furioso, ele começa a absorver a energia do Cristal para destruir toda a Cidadela em 5 segundos! Você só tem uma chance!";
        criarBotao("1. Arrancar o Cristal do Núcleo antes que exploda", function() {
            carregarCena("vitoria_suprema");
        });
        criarBotao("2. [PODER: " + heroi.poder + "] Canalizar tudo em um único golpe final!", function() {
            carregarCena("vitoria_lendaria");
        }, true);
        criarBotao("3. Tentar fugir da Cidadela antes da explosão", function() {
            carregarCena("final_fuga");
        });
    }
    // FINAIS
    else if (cena === "vitoria_lendaria") {
        efeitoEl.innerText = "LENDÁRIO!! 🏆";
        textoEl.innerText = "COM UM IMPACTO COLOSSAL DE [" + heroi.poder + "], " + heroi.nome + " estilhaça a armadura do Titã e estabiliza o Cristal! Com " + heroi.energia + "% de energia restante, você conquista a Cidadela!";
        criarBotao("🔄 Jogar Novamente", function() { location.reload(); });
    }
    else if (cena === "vitoria_suprema") {
        efeitoEl.innerText = "VITÓRIA!! 💎";
        textoEl.innerText = "No último milésimo de segundo, " + heroi.nome + " arranca o Cristal do pedestal! O Titã desliga imediatamente e o poder da Cidadela agora pertence a você!";
        criarBotao("🔄 Jogar Novamente", function() { location.reload(); });
    }
    else if (cena === "final_fuga") {
        efeitoEl.innerText = "BOOOOM!! 🌋";
        textoEl.innerText = "Você escapou com vida, mas a Cidadela desabou e o Cristal se perdeu nas profundezas. Uma vitória incompleta para " + heroi.nome + ".";
        criarBotao("🔄 Tentar Conquistar o Cristal Novamente", function() { location.reload(); });
    }
    else if (cena === "game_over") {
        atualizarHUD("DERROTA");
        efeitoEl.innerText = "GAME OVER!! 💀";
        textoEl.innerText = "Sua energia chegou a 0%! Os desafios da Cidadela Subterrânea foram implacáveis demais desta vez.";
        criarBotao("🔄 Tentar a Missão Novamente", function() { location.reload(); });
    }
}

function criarBotao(texto, acao, especial) {
    var btn = document.createElement("button");
    btn.className = especial ? "btn-hq btn-opcao btn-especial" : "btn-hq btn-opcao";
    btn.innerText = texto;
    btn.onclick = acao;
    document.getElementById("container-opcoes").appendChild(btn);
}