document.addEventListener("DOMContentLoaded", () => {

    // Função que monta o SVG dinamicamente
    window.gerarAvatarSVG = function(pele, roupa, acessorio) {
        let svgAcessorio = "";
        
        if (acessorio === "fones") {
            svgAcessorio = `
                <rect x="22" y="35" width="8" height="18" rx="4" fill="#ef4444" stroke="#000" stroke-width="2"/>
                <rect x="70" y="35" width="8" height="18" rx="4" fill="#ef4444" stroke="#000" stroke-width="2"/>
            `;
        } else if (acessorio === "visor") {
            svgAcessorio = `
                <rect x="32" y="38" width="36" height="11" rx="3" fill="#38bdf8" stroke="#000" stroke-width="2"/>
            `;
        } else if (acessorio === "mascara") {
            svgAcessorio = `
                <rect x="30" y="38" width="40" height="10" rx="2" fill="#000000"/>
                <circle cx="43" cy="43" r="2.5" fill="#ffffff"/>
                <circle cx="57" cy="43" r="2.5" fill="#ffffff"/>
            `;
        }

        return `<svg viewBox="0 0 100 100" width="120" height="120">
            <rect width="100" height="100" fill="#e0f2fe"/>
            <circle cx="50" cy="45" r="22" fill="${pele}" stroke="#000" stroke-width="3"/>
            <path d="M28 38 Q50 15 72 38" fill="#1e293b" stroke="#000" stroke-width="3"/>
            <circle cx="43" cy="45" r="3" fill="#000"/><circle cx="57" cy="45" r="3" fill="#000"/>
            ${svgAcessorio}
            <path d="M44 55 Q50 61 56 55" fill="none" stroke="#000" stroke-width="3"/>
            <path d="M25 95 Q50 68 75 95 Z" fill="${roupa}" stroke="#000" stroke-width="3"/>
        </svg>`;
    };

    const heroisProntos = [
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

    const svg0 = document.getElementById("svg-0");
    const svg1 = document.getElementById("svg-1");
    if (svg0) svg0.innerHTML = heroisProntos[0].svg;
    if (svg1) svg1.innerHTML = heroisProntos[1].svg;

    let heroiAtual = null;

    window.selecionarHeroiPronto = function(indice, elementoCard) {
        heroiAtual = heroisProntos[indice];
        document.querySelectorAll('.card-heroi').forEach(c => c.classList.remove('selecionado'));
        elementoCard.classList.add('selecionado');

        const btn = document.getElementById('btn-iniciar');
        btn.disabled = false;
        btn.innerText = "▶ JOGAR COM " + heroiAtual.nome.toUpperCase();
    };

    window.abrirCriador = function() {
        document.getElementById('tela-selecao').classList.add('escondido');
        document.getElementById('tela-criador').classList.remove('escondido');
        atualizarPreview();
    };

    window.voltarSelecao = function() {
        document.getElementById('tela-criador').classList.add('escondido');
        document.getElementById('tela-selecao').classList.remove('escondido');
    };

    window.atualizarPreview = function() {
        const pele = document.getElementById('select-pele').value;
        const roupa = document.getElementById('select-roupa').value;
        const acessorio = document.getElementById('select-acessorio').value;
        document.getElementById('preview-avatar').innerHTML = gerarAvatarSVG(pele, roupa, acessorio);
    };

    window.verificarOrigemCustom = function() {
        const select = document.getElementById('select-origem');
        const customBox = document.getElementById('input-origem-custom');
        if (select.value === "custom") {
            customBox.classList.remove('escondido');
        } else {
            customBox.classList.add('escondido');
        }
    };

    window.salvarPersonagemCriado = function() {
        const nome = document.getElementById('input-nome').value.trim() || "Herói Misterioso";
        const poder = document.getElementById('input-poder').value.trim() || "Coragem Absoluta";
        const pele = document.getElementById('select-pele').value;
        const roupa = document.getElementById('select-roupa').value;
        const acessorio = document.getElementById('select-acessorio').value;
        
        const selectOrigem = document.getElementById('select-origem').value;
        let origem = selectOrigem;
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
    };

    window.iniciarJogo = function() {
        if (!heroiAtual) return;
        document.getElementById('tela-selecao').classList.add('escondido');
        document.getElementById('tela-historia').classList.remove('escondido');
        document.getElementById('avatar-cena').innerHTML = heroiAtual.svg;
        document.getElementById('nome-cena').innerText = heroiAtual.nome;
        carregarCena('intro_origem');
    };

    window.carregarCena = function(idCena) {
        const textoEl = document.getElementById('texto-cena');
        const efeitoEl = document.getElementById('efeito-sonoro');
        const opcoesEl = document.getElementById('container-opcoes');
        opcoesEl.innerHTML = '';

        if (idCena === 'intro_origem') {
            efeitoEl.innerText = "ORIGEM!! 📖";
            textoEl.innerText = `${heroiAtual.origem} Agora, usando o poder [${heroiAtual.poder}], ${heroiAtual.nome} está prestes a enfrentar um mistério na escola!`;
            criarBotao("▶ Começar a aventura!", () => carregarCena('inicio'));
        }
        else if (idCena === 'inicio') {
            efeitoEl.innerText = "BZZZT!!";
            textoEl.innerText = "As luzes da sala começam a piscar! Na lousa, um código secreto aparece brilhando: '2 + 2 x 2 = ?'. A porta se tranca sozinha. O que você faz?";

            criarBotao("1. Tocar no quadro negro para investigar", () => carregarCena('tocar_quadro'));
            criarBotao("2. Gritar para avisar toda a turma", () => carregarCena('avisar_turma'));
            criarBotao("3. [PODER: " + heroiAtual.poder + "] Usar minha habilidade!", () => carregarCena('usar_poder'), true);
        }
        else if (idCena === 'tocar_quadro') {
            efeitoEl.innerText = "WHOOSH!!";
            textoEl.innerText = "Ao encostar no quadro, uma passagem secreta se abre atrás da estante de livros! Lá dentro há um laboratório cheio de computadores antigos.";
            criarBotao("Entrar no laboratório secreto", () => carregarCena('final_laboratorio'));
            criarBotao("Voltar para a sala", () => carregarCena('inicio'));
        }
        else if (idCena === 'avisar_turma') {
            efeitoEl.innerText = "CRASH!!";
            textoEl.innerText = "O código na lousa começa uma contagem regressiva: 10... 9... 8... Qual é a resposta certa?";
            criarBotao("Responder 6 (multiplicação primeiro!)", () => carregarCena('final_heroi'));
            criarBotao("Responder 8", () => carregarCena('final_erro'));
        }
        else if (idCena === 'usar_poder') {
            efeitoEl.innerText = "ZAP!! ⚡";
            textoEl.innerText = `Com [${heroiAtual.poder}], ${heroiAtual.nome} analisa o sistema, percebe que 2 + (2 x 2) = 6 e desativa a armadilha com estilo!`;
            criarBotao("Ver final de herói!", () => carregarCena('final_heroi'));
        }
        else if (idCena === 'final_laboratorio') {
            efeitoEl.innerText = "FIM - PARTE 1";
            textoEl.innerText = `Você encontrou o servidor central da escola! ${heroiAtual.nome} descobriu um novo mundo de aventuras.`;
            criarBotao("🔄 Jogar Novamente", () => location.reload());
        }
        else if (idCena === 'final_heroi') {
            efeitoEl.innerText = "VITÓRIA!! 🏆";
            textoEl.innerText = `A resposta 6 destrancou todas as portas! ${heroiAtual.nome} salvou o dia usando [${heroiAtual.poder}]!`;
            criarBotao("🔄 Jogar Novamente", () => location.reload());
        }
        else if (idCena === 'final_erro') {
            efeitoEl.innerText = "POOF!! 💨";
            textoEl.innerText = "Ops! Na matemática, fazemos 2 x 2 primeiro (4) e depois somamos 2 (total 6). Uma fumaça colorida encheu a sala!";
            criarBotao("↩ Tentar novamente", () => carregarCena('avisar_turma'));
        }
    };

    window.enviarAcaoLivre = function() {
        const input = document.getElementById('input-acao-livre');
        const textoDigitado = input.value.trim();
        if (!textoDigitado) return;

        const acaoMinuscula = textoDigitado.toLowerCase();
        const textoEl = document.getElementById('texto-cena');
        const efeitoEl = document.getElementById('efeito-sonoro');
        const opcoesEl = document.getElementById('container-opcoes');
        
        input.value = "";
        opcoesEl.innerHTML = "";

        if (acaoMinuscula.includes("6") || acaoMinuscula.includes("seis")) {
            efeitoEl.innerText = "DING!! 💡";
            textoEl.innerText = `${heroiAtual.nome} age rápido: "${textoDigitado}". A lousa pisca em verde aceitando a resposta 6!`;
            criarBotao("Avançar para a vitória!", () => carregarCena('final_heroi'));
        } 
        else if (acaoMinuscula.includes("poder") || acaoMinuscula.includes("atacar") || acaoMinuscula.includes("quebrar")) {
            efeitoEl.innerText = "KABOOM!! 💥";
            textoEl.innerText = `${heroiAtual.nome} decide: "${textoDigitado}". Usando [${heroiAtual.poder}], uma faísca de energia revela uma passagem secreta na parede!`;
            criarBotao("Entrar na passagem secreta", () => carregarCena('final_laboratorio'));
        }
        else if (acaoMinuscula.includes("gritar") || acaoMinuscula.includes("falar") || acaoMinuscula.includes("ajuda")) {
            efeitoEl.innerText = "ECO!! 📢";
            textoEl.innerText = `${heroiAtual.nome} exclama: "${textoDigitado}". O som da sua voz faz o sistema da lousa reagir e pedir a senha numérica!`;
            criarBotao("Responder o enigma (6)", () => carregarCena('final_heroi'));
            criarBotao("Voltar a observar a sala", () => carregarCena('inicio'));
        }
        else {
            efeitoEl.innerText = "AÇÃO!! ✨";
            textoEl.innerText = `${heroiAtual.nome} faz o seguinte: "${textoDigitado}". A sala inteira fica em silêncio observando sua atitude ousada, enquanto a lousa continua piscando '2 + 2 x 2 = ?'!`;
            criarBotao("Continuar investigando a lousa", () => carregarCena('tocar_quadro'));
            criarBotao("Usar poder agora!", () => carregarCena('usar_poder'), true);
        }
    };

    const inputLivre = document.getElementById('input-acao-livre');
    if (inputLivre) {
        inputLivre.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                enviarAcaoLivre();
            }
        });
    }

    function criarBotao(texto, acao, especial = false) {
        const btn = document.createElement('button');
        btn.className = especial ? 'btn-hq btn-opcao btn-especial' : 'btn-hq btn-opcao';
        btn.innerText = texto;
        btn.onclick = acao;
        document.getElementById('container-opcoes').appendChild(btn);
    }

});