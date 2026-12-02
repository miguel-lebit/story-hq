document.addEventListener("DOMContentLoaded", function() {

    function gerarAvatarSVG(pele, roupa, acessorio) {
        var svgAcessorio = "";
        if (acessorio === "fones") {
            svgAcessorio = '<rect x="22" y="35" width="8" height="18" rx="4" fill="#ef4444" stroke="#000" stroke-width="2"/><rect x="70" y="35" width="8" height="18" rx="4" fill="#ef4444" stroke="#000" stroke-width="2"/>';
        } else if (acessorio === "visor") {
            svgAcessorio = '<rect x="32" y="38" width="36" height="11" rx="3" fill="#38bdf8" stroke="#000" stroke-width="2"/>';
        } else if (acessorio === "mascara") {
            svgAcessorio = '<rect x="30" y="38" width="40" height="10" rx="2" fill="#000000"/><circle cx="43" cy="43" r="2.5" fill="#ffffff"/><circle cx="57" cy="43" r="2.5" fill="#ffffff"/>';
        }

        return '<svg viewBox="0 0 100 100" width="120" height="120">' +
            '<rect width="100" height="100" fill="#e0f2fe"/>' +
            '<circle cx="50" cy="45" r="22" fill="' + pele + '" stroke="#000" stroke-width="3"/>' +
            '<path d="M28 38 Q50 15 72 38" fill="#1e293b" stroke="#000" stroke-width="3"/>' +
            '<circle cx="43" cy="45" r="3" fill="#000"/><circle cx="57" cy="45" r="3" fill="#000"/>' +
            svgAcessorio +
            '<path d="M44 55 Q50 61 56 55" fill="none" stroke="#000" stroke-width="3"/>' +
            '<path d="M25 95 Q50 68 75 95 Z" fill="' + roupa + '" stroke="#000" stroke-width="3"/>' +
        '</svg>';
    }

    var heroisProntos = [
        {
            nome: "Leo Urbano",
            poder: "Mente Rápida",
            origem: "Um gênio dos enigmas que nunca tira seus fones de ouvido.",
            svg: gerarAvatarSVG("#fed7aa", "#ef4444", "fones")
        },
        {
            nome: "Nova Cyber",
            poder: "Hacker de Código",
            origem: "Veio de uma escola futurista e consegue conversar com qualquer computador.",
            svg: gerarAvatarSVG("#fde68a", "#3b82f6", "visor")
        }
    ];

    document.getElementById("svg-0").innerHTML = heroisProntos[0].svg;
    document.getElementById("svg-1").innerHTML = heroisProntos[1].svg;

    var heroiAtual = null;

    function selecionarHeroi(indice, cardEl) {
        heroiAtual = heroisProntos[indice];
        var cards = document.querySelectorAll('.card-heroi');
        for (var i = 0; i < cards.length; i++) {
            cards[i].classList.remove('selecionado');
        }
        cardEl.classList.add('selecionado');

        var btn = document.getElementById('btn-iniciar');
        btn.disabled = false;
        btn.innerText = "▶ JOGAR COM " + heroiAtual.nome.toUpperCase();
    }

    document.getElementById('card-0').addEventListener('click', function() {
        selecionarHeroi(0, this);
    });

    document.getElementById('card-1').addEventListener('click', function() {
        selecionarHeroi(1, this);
    });

    document.getElementById('card-criar').addEventListener('click', function() {
        document.getElementById('tela-selecao').classList.add('escondido');
        document.getElementById('tela-criador').classList.remove('escondido');
        atualizarPreview();
    });

    document.getElementById('btn-voltar').addEventListener('click', function() {
        document.getElementById('tela-criador').classList.add('escondido');
        document.getElementById('tela-selecao').classList.remove('escondido');
    });

    function atualizarPreview() {
        var pele = document.getElementById('select-pele').value;
        var roupa = document.getElementById('select-roupa').value;
        var acessorio = document.getElementById('select-acessorio').value;
        document.getElementById('preview-avatar').innerHTML = gerarAvatarSVG(pele, roupa, acessorio);
    }

    document.getElementById('select-pele').addEventListener('change', atualizarPreview);
    document.getElementById('select-roupa').addEventListener('change', atualizarPreview);
    document.getElementById('select-acessorio').addEventListener('change', atualizarPreview);

    document.getElementById('select-origem').addEventListener('change', function() {
        var customBox = document.getElementById('input-origem-custom');
        if (this.value === "custom") {
            customBox.classList.remove('escondido');
        } else {
            customBox.classList.add('escondido');
        }
    });

    document.getElementById('btn-salvar-heroi').addEventListener('click', function() {
        var nome = document.getElementById('input-nome').value.trim() || "Herói Misterioso";
        var poder = document.getElementById('input-poder').value.trim() || "Coragem Absoluta";
        var pele = document.getElementById('select-pele').value;
        var roupa = document.getElementById('select-roupa').value;
        var acessorio = document.getElementById('select-acessorio').value;
        
        var selectOrigem = document.getElementById('select-origem').value;
        var origem = selectOrigem;
        if (selectOrigem === "custom") {
            origem = document.getElementById('input-origem-custom').value.trim() || "Um herói de origem desconhecida.";
        }

        heroiAtual = {
            nome: nome,
            poder: poder,
            origem: origem,
            svg: gerarAvatarSVG(pele, roupa, acessorio)
        };

        document.getElementById('tela-criador').classList.add('escondido');
        iniciarJogo();
    });

    document.getElementById('btn-iniciar').addEventListener('click', iniciarJogo);

    function iniciarJogo() {
        if (!heroiAtual) return;
        document.getElementById('tela-selecao').classList.add('escondido');
        document.getElementById('tela-historia').classList.remove('escondido');
        document.getElementById('avatar-cena').innerHTML = heroiAtual.svg;
        document.getElementById('nome-cena').innerText = heroiAtual.nome;
        carregarCena('intro_origem');
    }

    function carregarCena(idCena) {
        var textoEl = document.getElementById('texto-cena');
        var efeitoEl = document.getElementById('efeito-sonoro');
        var opcoesEl = document.getElementById('container-opcoes');
        opcoesEl.innerHTML = '';

        if (idCena === 'intro_origem') {
            efeitoEl.innerText = "ORIGEM!! 📖";
            textoEl.innerText = heroiAtual.origem + " Agora, usando o poder [" + heroiAtual.poder + "], " + heroiAtual.nome + " está prestes a enfrentar um mistério na escola!";
            criarBotao("▶ Começar a aventura!", function() { carregarCena('inicio'); });
        }
        else if (idCena === 'inicio') {
            efeitoEl.innerText = "BZZZT!!";
            textoEl.innerText = "As luzes da sala começam a piscar! Na lousa, um código secreto aparece brilhando: '2 + 2 x 2 = ?'. A porta se tranca sozinha. O que você faz?";

            criarBotao("1. Tocar no quadro negro para investigar", function() { carregar