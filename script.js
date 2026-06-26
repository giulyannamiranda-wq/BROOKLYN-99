// ==========================================================================
// DADOS DAS TEMPORADAS (Com ganchos e episódios marcantes para o público)
// ==========================================================================
const seasons = [
    {
        title: "1ª Temporada: O Começo de Tudo",
        desc: "Apresenta o choque de realidade entre o detetive talentoso e indisciplinado Jake Peralta e o recém-chegado Capitão Holt. A dinâmica engata de imediato com competições absurdas e o nascimento das piadas mais famosas da série.",
        highlight: "Episódio Imperdível: Ep. 6 'Halloween' — O início da lendária tradição anual de roubos da delegacia."
    },
    {
        title: "2ª Temporada: Sentimentos e Identidades",
        desc: "A rivalidade profissional entre Jake e Amy começa a ganhar contornos de faísca romântica. Enquanto isso, o Capitão Holt precisa lidar com sua arqui-inimiga histórica, a Chefe Adjunta Madeline Wuntch, rendendo os melhores insultos da TV.",
        highlight: "Episódio Imperdível: Ep. 23 'Johnny and Dora' — O clima esquenta de vez em uma missão sob disfarce."
    },
    {
        title: "3ª Temporada: Mudanças no Comando",
        desc: "Após reviravoltas chocantes, a delegacia enfrenta novos e bizarros capitães temporários enquanto Holt é realocado. A dinâmica do grupo é testada ao limite em investigações de alto escalão e o romance oficialmente entra em jogo.",
        highlight: "Episódio Imperdível: Ep. 5 'The Oolong Slayer' — Holt e Peralta trabalham em um caso totalmente às escondidas."
    },
    {
        title: "4ª Temporada: Proteção à Testemunha",
        desc: "Jake e Holt começam a temporada escondidos na Flórida sob o programa de proteção à testemunha, vivendo vidas suburbanas hilárias antes de conseguirem retomar o controle da amada 99.",
        highlight: "Episódio Imperdível: Ep. 11/12 'The Fugitive' — Uma caçada épica a fugitivos com direito a apostas internas."
    },
    {
        title: "5ª Temporada: O Auge da Série",
        desc: "Considerada por muitos a melhor temporada. Vemos Jake lidando com as consequências de uma prisão injusta, o amadurecimento dos personagens e o épico e emocionante centésimo episódio da série.",
        highlight: "Episódio Imperdível: Ep. 14 'The Box' — Um episódio focado inteiramente na sala de interrogatório, aclamado pela crítica."
    },
    {
        title: "6ª Temporada: Nova Emissora, Mesma Energia",
        desc: "O distrito luta contra o novo comissário corrupto para salvar a própria delegacia do fechamento. Gina Linetti se despede com chave de ouro e temos mais vislumbres do passado hilário de Hitchcock e Scully.",
        highlight: "Episódio Imperdível: Ep. 2 'Hitchcock & Scully' — Descubra como os dois maiores preguiçosos já foram os astros da NYPD."
    },
    {
        title: "7ª Temporada: Velhos Hábitos, Novos Desafios",
        desc: "Holt precisa lidar com uma temporária e dolorosa rebaixamento de cargo, trabalhando como guarda de rua, enquanto a delegacia enfrenta novas dinâmicas familiares e profissionais em ritmo acelerado.",
        highlight: "Episódio Imperdível: Ep. 11 'Valloweaster' — Três feriados diferentes fundidos em uma única e insana disputa de roubo."
    },
    {
        title: "8ª Temporada: O Desfecho Perfeito",
        desc: "A temporada final amarra o destino de cada detetive com respeito à evolução de suas carreiras e vidas pessoais. Um encerramento emocionante, engraçado e satisfatório que fecha com chave de ouro o lema 'Nine-Nine!'",
        highlight: "Episódio Imperdível: Ep. 9/10 'The Last Day' — O adeus definitivo em formato do maior roubo de todos os tempos."
    }
];

const characters = [
    { name: "Jake Peralta", role: "O Detetive Prodígio", desc: "Mente infantil, mas instinto de detetive impecável. Transforma qualquer caso sério em um filme de ação dos anos 80." },
    { name: "Amy Santiago", role: "A Rainha da Organização", desc: "Sua obsessão por arquivos, aprovação e tabelas de dados é o motor que mantém o distrito nos trilhos." },
    { name: "Capitão Raymond Holt", role: "O Líder Imperturbável", desc: "Dono da melhor cara de pôquer do mundo. Suas regras rígidas escondem o mentor mais leal e protetor que existe." },
    { name: "Terry Jeffords", role: "O Gigante Protetor", desc: "Destrói paredes musculares com a mesma facilidade com que demonstra amor por iogurte e sensibilidade com seus detetives." },
    { name: "Rosa Diaz", role: "A Força Intimidadora", desc: "Motoqueira misteriosa e durona. Ninguém se atreve a questionar seus métodos ou tentar descobrir seu passado." },
    { name: "Charles Boyle", role: "O Parceiro Incondicional", desc: "Melhor amigo de Jake, especialista em gastronomia exótica e o fã número um de todas as histórias de amor da delegacia." }
];

// Injeção Dinâmica do Acordeão (Temporadas)
function renderSeasons() {
    const container = document.getElementById("seasons-accordion");
    if (!container) return;

    container.innerHTML = seasons.map((season, index) => `
        <div class="accordion-item">
            <button class="accordion-trigger" aria-expanded="false" aria-controls="content-s${index}">
                <span>${season.title}</span>
                <span class="icon" aria-hidden="true">&#9662;</span>
            </button>
            <div id="content-s${index}" class="accordion-content">
                <p>${season.desc}</p>
                <span class="ep-highlight">${season.highlight}</span>
            </div>
        </div>
    `).join('');

    // Lógica Funcional do Acordeão
    const triggers = document.querySelectorAll('.accordion-trigger');
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
            const content = trigger.nextElementSibling;

            // Fecha todos antes de abrir o atual (comportamento clássico)
            triggers.forEach(t => {
                t.setAttribute('aria-expanded', 'false');
                t.nextElementSibling.style.maxHeight = null;
                t.nextElementSibling.style.padding = "0 2rem";
            });

            if (!isExpanded) {
                trigger.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 30 + "px";
                content.style.padding = "1rem 2rem";
            }
        });
    });
}

// Injeção Dinâmica dos Cards dos Personagens
function renderCharacters() {
    const container = document.getElementById("characters-container");
    if (!container) return;

    container.innerHTML = characters.map(char => `
        <article class="char-card">
            <h3 class="char-name">${char.name} <span class="badge">${char.role}</span></h3>
            <p>${char.desc}</p>
        </article>
    `).join('');
}

// Controle do Sistema de Abas
function initTabs() {
    const tabs = document.querySelectorAll('[role="tab"]');
    const panels = document.querySelectorAll('[role="tabpanel"]');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetPanelId = tab.getAttribute('aria-controls');

            tabs.forEach(t => {
                t.setAttribute('aria-selected', 'false');
                t.setAttribute('tabindex', '-1');
            });
            tab.setAttribute('aria-selected', 'true');
            tab.setAttribute('tabindex', '0');

            panels.forEach(panel => {
                if (panel.id === targetPanelId) {
                    panel.removeAttribute('hidden');
                } else {
                    panel.setAttribute('hidden', true);
                }
            });
        });
    });
}

// Ferramentas de Acessibilidade
function initAccessibility() {
    let currentScale = 100;
    const body = document.body;

    document.getElementById("btn-contrast").addEventListener("click", () => {
        body.classList.toggle("high-contrast");
    });

    document.getElementById("btn-font-increase").addEventListener("click", () => {
        if (currentScale < 130) {
            currentScale += 10;
            body.style.fontSize = `${currentScale / 100}rem`;
        }
    });

    document.getElementById("btn-font-decrease").addEventListener("click", () => {
        if (currentScale > 90) {
            currentScale -= 10;
            body.style.fontSize = `${currentScale / 100}rem`;
        }
    });
}

// Scroll Reveal
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    function checkScroll() {
        const triggerBottom = window.innerHeight * 0.9;
        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;
            if (revealTop < triggerBottom) {
                reveal.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', checkScroll);
    checkScroll();
}

// Inicializa tudo
document.addEventListener("DOMContentLoaded", () => {
    renderSeasons();
    renderCharacters();
    initTabs();
    initAccessibility();
    initScrollReveal();
});