
let isEditing = false;

// ==========================================
// CONVERSOR UNIVERSAL DE EMOJI PARA GLIFO DE TEXTO (\uFE0E)
// ==========================================
function forcarSimbolosDeTextoNoDOM(root = document.body) {
    if (!root) return;
    const regexAstro = /([♈♉♊♋♌♍♎♏♐♑♒♓☉☽☿♀♂♃♄♅♆⚳⚷☊☋])\uFE0F?/g;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
        if (regexAstro.test(node.nodeValue)) {
            node.nodeValue = node.nodeValue.replace(/([♈♉♊♋♌♍♎♏♐♑♒♓☉☽☿♀♂♃♄♅♆⚳⚷☊☋])[\uFE0E\uFE0F]?/g, '$1\uFE0E');
        }
    });
}

// ==========================================
// MÁSCARAS DE FORMATAÇÃO PADRONIZADA (DATA E HORA)
// ==========================================
function mascaraData(input) {
    let v = input.value.replace(/\D/g, '').slice(0, 8);
    if (v.length >= 5) {
        input.value = `${v.slice(0, 2)}/${v.slice(2, 4)}/${v.slice(4, 8)}`;
    } else if (v.length >= 3) {
        input.value = `${v.slice(0, 2)}/${v.slice(2)}`;
    } else {
        input.value = v;
    }
}

function mascaraHora(input) {
    let v = input.value.replace(/\D/g, '').slice(0, 6);
    if (v.length >= 5) {
        input.value = `${v.slice(0, 2)}:${v.slice(2, 4)}:${v.slice(4, 6)}`;
    } else if (v.length >= 3) {
        input.value = `${v.slice(0, 2)}:${v.slice(2)}`;
    } else {
        input.value = v;
    }
}

function parseDataFlexivel(dataStr) {
    const clean = (dataStr || '').trim();
    if (clean.includes('/')) {
        const [d, m, y] = clean.split('/').map(Number);
        return { ano: y || 2000, mes: m || 1, dia: d || 1, iso: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`, br: `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}` };
    }
    if (clean.includes('-')) {
        const [y, m, d] = clean.split('-').map(Number);
        return { ano: y || 2000, mes: m || 1, dia: d || 1, iso: clean, br: `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}` };
    }
    return { ano: 2000, mes: 1, dia: 1, iso: '2000-01-01', br: '01/01/2000' };
}

function toggleEditMode() {
    isEditing = !isEditing;
    const editables = document.querySelectorAll('.editable');
    const btnLabel = document.getElementById('edit-btn-label');
    const indicator = document.getElementById('edit-indicator');

    editables.forEach(el => { el.setAttribute('contenteditable', isEditing ? 'true' : 'false'); });

    if (isEditing) {
        document.body.classList.add('editing-active');
        btnLabel.textContent = '✅ Concluir Edição';
        indicator.classList.replace('bg-slate-400', 'bg-amber-400');
        indicator.classList.add('animate-pulse');
        setupDynamicChartUpdates();
    } else {
        document.body.classList.remove('editing-active');
        btnLabel.textContent = '✏️ Ativar Edição Completa';
        indicator.classList.replace('bg-amber-400', 'bg-slate-400');
        indicator.classList.remove('animate-pulse');
        removeDynamicChartUpdates();
        saveDocumentState();
    }
}

function handleContentChange() { updateChartsFromTable(); }

function setupDynamicChartUpdates() {
    const tableCells = document.querySelectorAll('.classical-table tbody td');
    tableCells.forEach(cell => {
        cell.addEventListener('input', handleContentChange);
        cell.addEventListener('blur', handleContentChange);
    });
}

function removeDynamicChartUpdates() {
    const tableCells = document.querySelectorAll('.classical-table tbody td');
    tableCells.forEach(cell => {
        cell.removeEventListener('input', handleContentChange);
        cell.removeEventListener('blur', handleContentChange);
    });
}

function updateChartsFromTable() {
    const rows = document.querySelectorAll('.classical-table tbody tr');
    let almutenText = "";
    rows.forEach(row => {
        const firstCell = row.querySelector('td:first-child');
        if (firstCell && firstCell.textContent.includes('TOTAL DO ALMUTEN')) {
            const lastCell = row.querySelector('td:last-child');
            if (lastCell) almutenText = lastCell.textContent;
        }
    });

    if (almutenText) {
        const extractPoints = (planetName) => {
            const regex = new RegExp(`${planetName}[^\\d]*(\\d+)\\s*(?:pts)?`, 'i');
            const match = almutenText.match(regex);
            return match ? parseInt(match[1], 10) : 0;
        };
        const allNumbers = almutenText.match(/\d+/g);
        if (allNumbers && allNumbers.length >= 7 && !almutenText.includes('Vênus')) {
            chartState.almuten = allNumbers.slice(0, 7).map(n => parseInt(n, 10));
        } else {
            chartState.almuten[0] = extractPoints('Vênus|♀') || extractPoints('Venus') || 0;
            chartState.almuten[1] = extractPoints('Júpiter|♃') || extractPoints('Jupiter') || 0;
            chartState.almuten[2] = extractPoints('Lua|☽') || 0;
            chartState.almuten[3] = extractPoints('Mercúrio|☿') || extractPoints('Mercurio') || 0;
            chartState.almuten[4] = extractPoints('Saturno|♄') || 0;
            chartState.almuten[5] = extractPoints('Marte|♂') || 0;
            chartState.almuten[6] = extractPoints('Sol|☉') || 0;
        }
    }
    renderAllCharts();
}

function saveDocumentState() {
    const content = document.getElementById('report-sheet').innerHTML;
    AstroEngine.Storage.saveChart('mapa_atual', { html: content });
}

function toggleTheme() {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    next === 'dark' ? html.classList.add('dark') : html.classList.remove('dark');
    renderAllCharts();
}

function atualizarNumerosPaginasSumario() {
    const sheet = document.getElementById('report-sheet');
    const tocLinks = document.querySelectorAll('#toc-list a.toc-row');
    if (!sheet || tocLinks.length === 0) return;

    // Altura útil aproximada de uma página A4 na impressão do navegador (~990px em 96dpi)
    const A4_PRINT_HEIGHT = 990;
    const sections = Array.from(sheet.querySelectorAll(':scope > section'));
    const sectionStartPage = {};
    let currentPage = 1;

    sections.forEach((sec, idx) => {
        if (idx > 0) {
            const prevSec = sections[idx - 1];
            const prevHasBreakAfter = prevSec.classList.contains('page-break-after');
            const currHasBreakBefore = sec.classList.contains('page-break-before');
            if (prevHasBreakAfter || currHasBreakBefore) {
                currentPage += 1;
            }
        }

        if (sec.id) sectionStartPage[sec.id] = currentPage;

        // Calcula quantas páginas extras a seção ocupa além da inicial
        const secHeight = sec.offsetHeight || 0;
        const extraPages = Math.max(0, Math.ceil(secHeight / A4_PRINT_HEIGHT) - 1);

        // Verifica âncoras internas (ex.: #sec-fontes dentro do Capítulo 12)
        const internalAnchors = sec.querySelectorAll('[id]');
        internalAnchors.forEach(el => {
            if (el.id === 'sec-fontes') {
                const relTop = el.offsetTop - sec.offsetTop;
                const offsetPages = Math.floor(relTop / A4_PRINT_HEIGHT);
                sectionStartPage[el.id] = currentPage + Math.max(1, offsetPages);
            }
        });

        currentPage += extraPages;
    });

    tocLinks.forEach(link => {
        const href = link.getAttribute('href') || '';
        const targetId = href.replace('#', '');
        const pageSpan = link.querySelector('.toc-page');
        if (pageSpan && sectionStartPage[targetId]) {
            pageSpan.textContent = String(sectionStartPage[targetId]).padStart(2, '0');
        }
    });
}

function executePrint(mode) {
    const html = document.documentElement;
    const originalTheme = html.getAttribute('data-theme');

    if (isEditing) toggleEditMode();
    document.getElementById('print-modal').classList.add('hidden');

    html.setAttribute('data-print-mode', mode);
    html.setAttribute('data-theme', mode);
    mode === 'dark' ? html.classList.add('dark') : html.classList.remove('dark');
    renderAllCharts();
    atualizarNumerosPaginasSumario();

    setTimeout(() => {
        window.print();
        setTimeout(() => {
            html.setAttribute('data-theme', originalTheme);
            originalTheme === 'dark' ? html.classList.add('dark') : html.classList.remove('dark');
            renderAllCharts();
        }, 400);
    }, 300);
}

function toggleDataModal() { document.getElementById('data-modal').classList.toggle('hidden'); }
function togglePrintModal() { document.getElementById('print-modal').classList.toggle('hidden'); }

// ==========================================
// ESTADO DINÂMICO E RENDERIZAÇÃO DO CHART.JS
// ==========================================
let chartAlmutenInstance = null;
let chartTemperamentoInstance = null;
let macroChartInstance = null;
let scoreChartInstance = null;

const chartState = {
    almuten: [0, 0, 0, 0, 0, 0, 0],
    temperament: [0, 0, 0, 0],
    elections: [90, 85, 82],
    birthYear: 2000,
    isDaySect: true,
    tripLords: ["Sol", "Júpiter", "Saturno"]
};

function syncGraphModalInputs() {
    const idsAlm = ['inp-alm-venus', 'inp-alm-jupiter', 'inp-alm-moon', 'inp-alm-mercury', 'inp-alm-saturn', 'inp-alm-mars', 'inp-alm-sun'];
    idsAlm.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el) el.value = chartState.almuten[idx];
    });

    const idsTemp = ['inp-temp-moist', 'inp-temp-hot', 'inp-temp-cold', 'inp-temp-dry'];
    idsTemp.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el) el.value = chartState.temperament[idx];
    });

    const idsElec = ['inp-elec-1', 'inp-elec-2', 'inp-elec-3'];
    idsElec.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el) el.value = chartState.elections[idx];
    });
}

function renderAllCharts() {
    const textColor = getComputedStyle(document.documentElement).getPropertyValue('--on-surface').trim();
    const textVariant = getComputedStyle(document.documentElement).getPropertyValue('--on-surface-variant').trim();
    const gridColor = getComputedStyle(document.documentElement).getPropertyValue('--outline-variant').trim();

    const blue = getComputedStyle(document.documentElement).getPropertyValue('--google-blue').trim();
    const cyan = getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim();
    const tangerine = getComputedStyle(document.documentElement).getPropertyValue('--tangerine').trim();
    const mint = getComputedStyle(document.documentElement).getPropertyValue('--mint-green').trim();
    const peerMedium = getComputedStyle(document.documentElement).getPropertyValue('--peer-medium').trim();
    const peerLight = getComputedStyle(document.documentElement).getPropertyValue('--peer-light').trim();

    if (typeof Chart === 'undefined') return;
    Chart.defaults.font.family = "'Calibri', 'Google Sans', sans-serif";
    Chart.defaults.color = textVariant;
    if (typeof ChartDataLabels !== 'undefined') Chart.register(ChartDataLabels);

    const planetLabels = ['Vênus', 'Júpiter', 'Lua', 'Mercúrio', 'Saturno', 'Marte', 'Sol'];
    const indexedAlm = chartState.almuten.map((v, i) => ({ v, i })).sort((a, b) => b.v - a.v);
    const firstIdx = indexedAlm[0].i;
    const secondIdx = indexedAlm[1].i;

    const ctxAlm = document.getElementById('chart-almuten');
    if (ctxAlm) {
        if (chartAlmutenInstance) chartAlmutenInstance.destroy();
        chartAlmutenInstance = new Chart(ctxAlm.getContext('2d'), {
            type: 'bar',
            data: {
                labels: planetLabels,
                datasets: [{
                    data: chartState.almuten,
                    backgroundColor: chartState.almuten.map((_, idx) => idx === firstIdx ? blue : (idx === secondIdx ? cyan : peerMedium)),
                    borderRadius: 5, barThickness: 18
                }]
            },
            options: {
                indexAxis: 'y', responsive: true, maintainAspectRatio: false,
                layout: { padding: { right: 175 } },
                plugins: {
                    legend: { display: false },
                    datalabels: {
                        clip: false, color: textColor, anchor: 'end', align: 'right', offset: 6,
                        font: { size: 11, weight: 'bold' },
                        formatter: (val, ctx) => {
                            if (ctx.dataIndex === firstIdx) return `${val} pts — Almuten Figuris (1.º)`;
                            if (ctx.dataIndex === secondIdx) return `${val} pts — Co-regente (2.º)`;
                            return `${val} pts`;
                        }
                    }
                },
                scales: {
                    x: { min: 0, max: Math.max(...chartState.almuten, 20) + 10, grid: { color: gridColor } },
                    y: { grid: { display: false }, ticks: { color: textColor, font: { weight: '600' } } }
                }
            }
        });
    }

    const ctxTemp = document.getElementById('chart-temperamento');
    if (ctxTemp) {
        if (chartTemperamentoInstance) chartTemperamentoInstance.destroy();
        const tempNatures = ['Memória e Conciliação', 'Ânimo e Iniciativa', 'Ponderação e Paciência', 'Firmeza e Rigor'];
        chartTemperamentoInstance = new Chart(ctxTemp.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Úmido', 'Quente', 'Frio', 'Seco'],
                datasets: [{
                    data: chartState.temperament,
                    backgroundColor: [blue, tangerine, peerMedium, peerMedium],
                    borderRadius: 5, barThickness: 18
                }]
            },
            options: {
                indexAxis: 'y', responsive: true, maintainAspectRatio: false,
                layout: { padding: { right: 175 } },
                plugins: {
                    legend: { display: false },
                    datalabels: {
                        clip: false, color: textColor, anchor: 'end', align: 'right', offset: 6,
                        font: { size: 11, weight: 'bold' },
                        formatter: (val, ctx) => `${val} pts — ${tempNatures[ctx.dataIndex]}`
                    }
                },
                scales: {
                    x: { min: 0, max: Math.max(...chartState.temperament, 8) + 5, grid: { color: gridColor } },
                    y: { grid: { display: false }, ticks: { color: textColor, font: { weight: '600' } } }
                }
            }
        });
    }

    const ctxMacro = document.getElementById('macroTimelineChart');
    if (ctxMacro) {
        if (macroChartInstance) macroChartInstance.destroy();
        const by = chartState.birthYear || 2000;
        const currentYear = new Date().getFullYear();

        const fardSeq = chartState.isDaySect
            ? [{ l: 'Sol', y: 10 }, { l: 'Vênus', y: 8 }, { l: 'Mercúrio', y: 13 }, { l: 'Lua', y: 9 }, { l: 'Saturno', y: 11 }, { l: 'Júpiter', y: 12 }, { l: 'Marte', y: 7 }, { l: '☊', y: 3 }, { l: '☋', y: 2 }]
            : [{ l: 'Lua', y: 9 }, { l: 'Saturno', y: 11 }, { l: 'Júpiter', y: 12 }, { l: 'Marte', y: 7 }, { l: 'Sol', y: 10 }, { l: 'Vênus', y: 8 }, { l: 'Mercúrio', y: 13 }, { l: '☊', y: 3 }, { l: '☋', y: 2 }];

        const timelineData = [
            { y: 'Triplicidades', x: [by, by + 25], label: `1.º Terço: ${chartState.tripLords[0]}`, bg: peerLight, text: textColor },
            { y: 'Triplicidades', x: [by + 25, by + 50], label: `2.º Terço: ${chartState.tripLords[1]}`, bg: cyan, text: '#FFFFFF' },
            { y: 'Triplicidades', x: [by + 50, by + 75], label: `3.º Terço: ${chartState.tripLords[2]}`, bg: mint, text: '#1B1C1D' }
        ];

        let cursor = by;
        fardSeq.forEach((f, idx) => {
            const start = cursor;
            const end = cursor + f.y;
            cursor = end;
            const isCurrent = (currentYear >= start && currentYear < end);
            timelineData.push({
                y: 'Firdaria',
                x: [start, end],
                label: isCurrent ? `${f.l} [ATUAL]` : f.l,
                bg: isCurrent ? blue : (idx % 2 === 0 ? peerLight : peerMedium),
                text: isCurrent ? '#FFFFFF' : (idx % 2 === 0 ? textColor : '#FFFFFF')
            });
        });

        macroChartInstance = new Chart(ctxMacro.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Triplicidades', 'Firdaria'],
                datasets: [{
                    data: timelineData.map(d => ({ x: d.x, y: d.y })),
                    backgroundColor: timelineData.map(d => d.bg),
                    borderRadius: 5, barThickness: 28, borderSkipped: false
                }]
            },
            options: {
                indexAxis: 'y', responsive: true, maintainAspectRatio: false,
                layout: {
                    padding: { right: 24, left: 6, top: 4, bottom: 4 }
                },
                plugins: {
                    legend: { display: false },
                    datalabels: {
                        color: (ctx) => timelineData[ctx.dataIndex].text,
                        font: { size: 9.5, weight: 'bold' },
                        formatter: (val, ctx) => timelineData[ctx.dataIndex].label
                    }
                },
                scales: {
                    x: { type: 'linear', min: by, max: by + 75, grid: { color: gridColor }, ticks: { callback: (v) => Math.round(v) } },
                    y: { grid: { display: false }, ticks: { color: textColor, font: { weight: 'bold' } } }
                }
            }
        });
    }

    const ctxScore = document.getElementById('scoreChart');
    if (ctxScore) {
        if (scoreChartInstance) scoreChartInstance.destroy();
        scoreChartInstance = new Chart(ctxScore.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Eletiva #1', 'Eletiva #2', 'Eletiva #3'],
                datasets: [{
                    data: chartState.elections,
                    backgroundColor: [blue, cyan, mint],
                    borderRadius: 6, barThickness: 22
                }]
            },
            options: {
                indexAxis: 'y', responsive: true, maintainAspectRatio: false,
                layout: { padding: { right: 140 } },
                plugins: {
                    legend: { display: false },
                    datalabels: {
                        clip: false, anchor: 'end', align: 'right', offset: 8, color: textColor,
                        font: { size: 12, weight: 'bold' },
                        formatter: (val) => `${val}% — Excelente`
                    }
                },
                scales: {
                    x: { min: 0, max: 100, grid: { color: gridColor }, ticks: { callback: (v) => v + '%' } },
                    y: { grid: { display: false }, ticks: { color: textColor, font: { weight: 'bold' } } }
                }
            }
        });
    }
}

// ==========================================
// INICIALIZAÇÃO LIMPA (CARREGA ÚLTIMO SALVO OU ABRE NOVO MAPA)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    forcarSimbolosDeTextoNoDOM(document.body);
    const allCharts = AstroEngine.Storage.getAllCharts();
    const savedKeys = Object.keys(allCharts).filter(k => k.startsWith('mapa_') && k !== 'mapa_atual');
    if (savedKeys.length > 0) {
        carregarMapaSalvo(savedKeys[savedKeys.length - 1]);
    } else {
        abrirPainelCalculo();
    }
});

function abrirPainelCalculo() { document.getElementById('calculo-modal').classList.remove('hidden'); }
function fecharPainelCalculo() { document.getElementById('calculo-modal').classList.add('hidden'); }

function prepararNovoMapaEmBranco() {
    fecharPainelSalvos();
    document.getElementById('inp-nome-nativo').value = '';
    document.getElementById('inp-data-nasc').value = '';
    document.getElementById('inp-hora-nasc').value = '';
    document.getElementById('inp-local-nasc').value = '';
    document.getElementById('inp-fuso').value = '-3';
    document.getElementById('inp-seita').value = 'auto';
    abrirPainelCalculo();
}

// ==========================================
// ATUALIZADOR DINÂMICO INTEGRAL DOS CAPÍTULOS (1 A 12)
// ==========================================
function atualizarTextosDosCapitulos(nomeNativo, parsedDate, timeStr, local, isDaySect, houses, celestialBodies, allLots, metrics, starContacts, firdariaPeriods, positions) {
    const getBody = (name) => {
        const b = celestialBodies.find(x => x.name === name);
        const pos = AstroEngine.getZodiacPosition(b.absLng);
        const house = houses.findIndex(h => h.signIndex === pos.signIndex) + 1;
        return { ...b, ...pos, house };
    };

    const asc = getBody("ASC");
    const mc = getBody("MC");
    const sol = getBody("Sol");
    const lua = getBody("Lua");
    const mer = getBody("Mercúrio");
    const ven = getBody("Vênus");
    const mar = getBody("Marte");
    const jup = getBody("Júpiter");
    const sat = getBody("Saturno");
    const nodN = getBody("Nodo Norte");
    const nodS = getBody("Nodo Sul");

    const ascRulerName = AstroEngine.rulers[asc.signIndex];
    const ascRuler = getBody(ascRulerName);
    const almutenBody = getBody(metrics.almutenWinner);
    const mcHouse = houses[9];
    const dscHouse = houses[6];
    const icHouse = houses[3];
    const ascData = AstroEngine.Oracle.signsData[asc.signName];
    const solData = AstroEngine.Oracle.signsData[sol.signName];
    const luaData = AstroEngine.Oracle.signsData[lua.signName];
    const fortuna = allLots.find(l => l.name === "Fortuna") || allLots[0];

    // 1. Barra de resumo acima do SVG e quadro sintético de Temperamento e Aspectos abaixo do diagrama
    const resumoTopo = document.getElementById('resumo-topo-mapa') || document.querySelector('#sec-visao-mapa figure > div:first-child > span');
    if (resumoTopo) {
        resumoTopo.textContent = `ASC: ${String(asc.degree).padStart(2, '0')}°${String(asc.minute).padStart(2, '0')}' ${asc.signSymbol} | MC: ${String(mc.degree).padStart(2, '0')}°${String(mc.minute).padStart(2, '0')}' ${mc.signSymbol} | Almuten: ${metrics.almutenWinner} (${metrics.almutenWinnerPts} pts)`;
    }

    const visaoExtraBox = document.getElementById('visao-mapa-temperamento-aspectos');
    if (visaoExtraBox) {
        const [umid, quen, frio, seco] = metrics.temperamentArray;
        let tempResumo = "Constituição de predomínio frio e seco (Melancólico): revela mente observadora, foco profundo, prudência nos julgamentos e grande capacidade de concentração. Tende a preferir o planejamento sólido e a constância à pressa, construindo resultados duradouros passo a passo.";
        if (metrics.temperamentName.includes("Melancólico-Fleumático") || metrics.temperamentName.includes("Fleumático-Melancólico")) {
            tempResumo = "Constituição mista de predomínio frio: une o rigor analítico, a cautela e a memória firme do humor Melancólico à serenidade, à empatia e à diplomacia do humor Fleumático. Indica uma natureza reflexiva e ponderada, que observa antes de agir e busca estabilidade com paz de espírito.";
        } else if (metrics.temperamentName.includes("Sanguíneo-Colérico") || metrics.temperamentName.includes("Colérico-Sanguíneo")) {
            tempResumo = "Constituição mista de predomínio quente: combina o entusiasmo comunicativo e a agilidade mental do humor Sanguíneo com a coragem executiva e a determinação do humor Colérico. Indica vitalidade ativa, facilidade para liderar e forte impulso para tirar projetos do papel.";
        } else if (metrics.temperamentName.includes("Sanguíneo-Fleumático") || metrics.temperamentName.includes("Fleumático-Sanguíneo")) {
            tempResumo = "Constituição mista de predomínio úmido: alia a sociabilidade leve e a curiosidade do humor Sanguíneo à calma acolhedora e à constância do humor Fleumático. Favorece a conciliação, o aprendizado contínuo e o cultivo de vínculos harmoniosos.";
        } else if (metrics.temperamentName.includes("Colérico-Melancólico") || metrics.temperamentName.includes("Melancólico-Colérico")) {
            tempResumo = "Constituição mista de predomínio seco: reúne a iniciativa firme e o poder de decisão do humor Colérico ao critério técnico e à disciplina do humor Melancólico. Expressa grande força de vontade, clareza de limites e persistência diante de metas exigentes.";
        } else if (metrics.temperamentName.includes("Sanguíneo")) {
            tempResumo = "Constituição de predomínio quente e úmido (Sanguíneo): traduz-se em agilidade mental, boa memória associativa, facilidade de comunicação e abertura para conectar ideias e pessoas. Aprende e adapta-se com leveza, rendendo melhor quando alia entusiasmo a rotina clara.";
        } else if (metrics.temperamentName.includes("Colérico")) {
            tempResumo = "Constituição de predomínio quente e seco (Colérico): confere prontidão de espírito, coragem executiva, franqueza e determinação firme diante de obstáculos. Tende a agir com vigor e objetividade, ganhando ainda mais força quando equilibra a pressa com serenidade.";
        } else if (metrics.temperamentName.includes("Fleumático")) {
            tempResumo = "Constituição de predomínio frio e úmido (Fleumático): revela serenidade, empatia, boa memória e habilidade para manter a calma onde outros se agitam. Prefere construir sem conflitos desnecessários, sustentando seus compromissos com paciência e constância.";
        }

        const h = metrics.humors || { Colérico: 25, Melancólico: 25, Sanguíneo: 25, Fleumático: 25 };

        const allAspects = AstroEngine.calculateClassicalAspects(celestialBodies, houses).filter(a => a.withinMoiety);
        const aspSymbolMap = {
            "Conjunção": "☌",
            "Sextil": "✱",
            "Quadratura": "□",
            "Trígono": "△",
            "Oposição": "☍"
        };
        const aspectsGridClass = allAspects.length > 5
            ? "grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-on-surface"
            : "flex flex-col gap-1 text-[11.5px] text-on-surface";

        const aspectsBadgesHtml = allAspects.length > 0
            ? allAspects.map(a => {
                const aspWord = a.typeText.split(' ')[0];
                const aspSym = aspSymbolMap[aspWord] || "•";
                const appTag = a.isApplying ? 'A' : 'S';
                const recBadge = a.hasReception ? ' <span class="text-emerald-500 font-semibold">(Rec.)</span>' : '';
                return `<li class="flex items-center justify-between gap-1.5 border-b border-outline-variant/50 pb-0.5">
                    <span><strong>${a.p1Name}</strong> ${aspSym} <strong>${a.p2Name}</strong> (${aspWord})${recBadge}</span>
                    <span class="font-mono text-[10.5px] text-on-surface-variant">${a.orbText} ${appTag}</span>
                </li>`;
            }).join('')
            : `<li class="italic text-on-surface-variant">Nenhum aspecto ativo dentro das mediedades.</li>`;

        visaoExtraBox.innerHTML = `
            <div class="p-3.5 rounded-xl bg-subtle border border-outline-variant flex flex-col justify-between gap-1.5">
                <div>
                    <span class="text-on-surface-low uppercase font-bold block text-[10px] tracking-wider">Temperamento da Natividade</span>
                    <span class="font-bold text-sm text-amber-500 block mt-0.5">${metrics.temperamentName}</span>
                </div>
                <p class="text-[11px] text-on-surface leading-snug">${tempResumo}</p>
                <div class="pt-1.5 border-t border-outline-variant/60 flex flex-col gap-1 text-[11px] text-on-surface-variant">
                    <div class="font-semibold">
                        <span class="uppercase text-[9.5px] tracking-wider text-on-surface-low mr-1">Humores:</span>
                        Colérico <strong class="text-on-surface">${h.Colérico}%</strong> &nbsp;•&nbsp;
                        Melancólico <strong class="text-on-surface">${h.Melancólico}%</strong> &nbsp;•&nbsp;
                        Sanguíneo <strong class="text-on-surface">${h.Sanguíneo}%</strong> &nbsp;•&nbsp;
                        Fleumático <strong class="text-on-surface">${h.Fleumático}%</strong>
                    </div>
                    <div class="font-semibold">
                        <span class="uppercase text-[9.5px] tracking-wider text-on-surface-low mr-1">Qualidades:</span>
                        Úmido: <strong class="text-on-surface">${umid}</strong> &nbsp;•&nbsp;
                        Quente: <strong class="text-on-surface">${quen}</strong> &nbsp;•&nbsp;
                        Frio: <strong class="text-on-surface">${frio}</strong> &nbsp;•&nbsp;
                        Seco: <strong class="text-on-surface">${seco}</strong>
                    </div>
                </div>
            </div>
            <div class="p-3.5 rounded-xl bg-subtle border border-outline-variant flex flex-col gap-1.5">
                <span class="text-on-surface-low uppercase font-bold block text-[10px] tracking-wider">Aspectos do Mapa</span>
                <ul class="${aspectsGridClass}">
                    ${aspectsBadgesHtml}
                </ul>
            </div>
        `;
    }

    // 2. Capítulo 1 — Abertura Dialética (Ascendente, Sol e Lua)
    const sec1IntroTriade = document.getElementById('sec1-intro-triade');
    if (sec1IntroTriade) {
        sec1IntroTriade.innerHTML = `
            <div class="p-4 rounded-xl bg-subtle border border-outline-variant flex flex-col gap-3">
                <span class="text-[11px] font-bold uppercase tracking-wider text-amber-500">Primeira Leitura do Mapa — A Tríade Pessoal de ${nomeNativo}</span>
                <div>
                    <h4 class="font-bold text-sm text-blue-500 uppercase tracking-wide">Ascendente em ${asc.signName} (${String(asc.degree).padStart(2, '0')}°${String(asc.minute).padStart(2, '0')}' ${asc.signSymbol})</h4>
                    <p class="mt-0.5">${ascData.ascIntro}</p>
                </div>
                <div>
                    <h4 class="font-bold text-sm text-blue-500 uppercase tracking-wide">Sol em ${sol.signName} (${String(sol.degree).padStart(2, '0')}°${String(sol.minute).padStart(2, '0')}' ${sol.signSymbol})</h4>
                    <p class="mt-0.5">${solData.sunSignText}</p>
                </div>
                <div>
                    <h4 class="font-bold text-sm text-blue-500 uppercase tracking-wide">Lua em ${lua.signName} (${String(lua.degree).padStart(2, '0')}°${String(lua.minute).padStart(2, '0')}' ${lua.signSymbol})</h4>
                    <p class="mt-0.5">${luaData.moonSignText}</p>
                </div>
            </div>
        `;
    }

    // Capítulo 1: Tabela dos 8 Pilares (compacta e sem quebra nos graus)
    const sec1Pilares = document.getElementById('sec1-pilares-tbody');
    if (sec1Pilares) {
        sec1Pilares.innerHTML = `
            <tr>
                <td class="whitespace-nowrap">Ascendente</td>
                <td class="whitespace-nowrap">${String(asc.degree).padStart(2, '0')}°${String(asc.minute).padStart(2, '0')}' ${asc.signName} ${asc.signSymbol}</td>
                <td class="whitespace-nowrap">Casa 1</td>
                <td class="whitespace-nowrap">${ascRulerName} (C.${ascRuler.house})</td>
                <td>Horizonte físico, compleição corporal e alicerce do caráter.</td>
            </tr>
            <tr>
                <td class="whitespace-nowrap">Sol</td>
                <td class="whitespace-nowrap">${String(sol.degree).padStart(2, '0')}°${String(sol.minute).padStart(2, '0')}' ${sol.signName} ${sol.signSymbol}</td>
                <td class="whitespace-nowrap">Casa ${sol.house}</td>
                <td class="whitespace-nowrap">${AstroEngine.rulers[sol.signIndex]}</td>
                <td>Espírito vital (<em>rūḥ</em>), autoridade consciente e propósito central.</td>
            </tr>
            <tr>
                <td class="whitespace-nowrap">Lua</td>
                <td class="whitespace-nowrap">${String(lua.degree).padStart(2, '0')}°${String(lua.minute).padStart(2, '0')}' ${lua.signName} ${lua.signSymbol}</td>
                <td class="whitespace-nowrap">Casa ${lua.house}</td>
                <td class="whitespace-nowrap">${AstroEngine.rulers[lua.signIndex]}</td>
                <td>Corpo físico, memória, emoções e veículo da fortuna prática.</td>
            </tr>
            <tr>
                <td class="whitespace-nowrap">Seita</td>
                <td class="whitespace-nowrap">${isDaySect ? 'Diurna' : 'Noturna'}</td>
                <td class="whitespace-nowrap">Sol na C.${sol.house}</td>
                <td class="whitespace-nowrap">${isDaySect ? 'Sol · Júp. · Sat.' : 'Lua · Vên. · Mar.'}</td>
                <td>Define os planetas favorecidos pela luz natural da carta.</td>
            </tr>
            <tr>
                <td class="whitespace-nowrap">Temperamento</td>
                <td class="whitespace-nowrap">${metrics.temperamentName.split('(')[0].trim()}</td>
                <td class="whitespace-nowrap">F.${metrics.temperamentArray[2]} · Q.${metrics.temperamentArray[1]} · U.${metrics.temperamentArray[0]} · S.${metrics.temperamentArray[3]}</td>
                <td class="whitespace-nowrap">${ascData.elem} (${asc.signName})</td>
                <td>Constituição humoral, disposição do ânimo e equilíbrio orgânico.</td>
            </tr>
            <tr>
                <td class="whitespace-nowrap text-blue-500">Almuten Figuris</td>
                <td class="whitespace-nowrap font-bold">${metrics.almutenWinner} (${metrics.almutenWinnerPts} pts)</td>
                <td class="whitespace-nowrap">2.º ${metrics.almutenRunnerUp} (${metrics.almutenRunnerUpPts})</td>
                <td class="whitespace-nowrap">ASC: ${ascRulerName}</td>
                <td>Planeta dominante sobre os cinco lugares vitais; governa vocação e costumes.</td>
            </tr>
            ${metrics.hyleg ? `
            <tr>
                <td class="whitespace-nowrap text-emerald-600 dark:text-emerald-400">Hyleg</td>
                <td class="whitespace-nowrap">${metrics.hyleg.name} · ${String(metrics.hyleg.pos.degree).padStart(2, '0')}°${String(metrics.hyleg.pos.minute).padStart(2, '0')}' ${metrics.hyleg.pos.signSymbol}</td>
                <td class="whitespace-nowrap">Casa ${metrics.hyleg.house}</td>
                <td class="whitespace-nowrap">${AstroEngine.rulers[metrics.hyleg.pos.signIndex]}</td>
                <td>Doador da Vida: ${metrics.hyleg.reason}.</td>
            </tr>` : ''}
            ${metrics.alcocoden ? `
            <tr>
                <td class="whitespace-nowrap text-amber-600 dark:text-amber-400">Alcocoden</td>
                <td class="whitespace-nowrap">${metrics.alcocoden.planet} · ${String(metrics.alcocoden.pos.degree).padStart(2, '0')}°${String(metrics.alcocoden.pos.minute).padStart(2, '0')}' ${metrics.alcocoden.pos.signSymbol}</td>
                <td class="whitespace-nowrap">Casa ${metrics.alcocoden.house}</td>
                <td class="whitespace-nowrap">${metrics.alcocoden.dignitiesOnHyleg}</td>
                <td>Guardião dos Anos (${metrics.alcocoden.strengthLabel}) — ${metrics.alcocoden.yearsText}.</td>
            </tr>` : ''}
        `;
    }

    // Capítulo 1: Ângulos, Seita detalhada e Almuten detalhado
    const sec1DivText = document.getElementById('sec1-texto-principal');
    if (sec1DivText) {
        sec1DivText.innerHTML = `
            <p><strong>Os Quatro Ângulos do Céu:</strong> O Ascendente sobe a <strong>${String(asc.degree).padStart(2, '0')}°${String(asc.minute).padStart(2, '0')}' de ${asc.signName} (${asc.signSymbol})</strong> na Casa I; o Descendente opõe-se na Casa VII em ${dscHouse.signName} (${dscHouse.signSymbol}); o Meio do Céu culmina a <strong>${String(mc.degree).padStart(2, '0')}°${String(mc.minute).padStart(2, '0')}' de ${mc.signName} (${mc.signSymbol})</strong> e o Fundo do Céu firma-se em ${icHouse.signName} (${icHouse.signSymbol}).</p>
            <p>${AstroEngine.Oracle.getSectDetailedProse(isDaySect, sol.house, jup.house, ven.house, mar.house, sat.house)}</p>
            <p>${AstroEngine.Oracle.getAlmutenDetailedProse(metrics.almutenWinner, metrics.almutenWinnerPts, metrics.almutenRunnerUp, metrics.almutenRunnerUpPts, almutenBody.house, almutenBody.signName, nomeNativo)}</p>
        `;
    }

    // Capítulo 1: As Qualidades e Os Elementos
    const qe = AstroEngine.calculateQualitiesAndElements(celestialBodies);
    const sec1Qual = document.getElementById('sec1-qualidades');
    if (sec1Qual) sec1Qual.innerHTML = AstroEngine.Oracle.getQualitiesProse(qe.qualities);
    const sec1Elem = document.getElementById('sec1-elementos');
    if (sec1Elem) sec1Elem.innerHTML = AstroEngine.Oracle.getElementsProse(qe.elements);

    const sec1Almuten = document.getElementById('sec1-almuten-tbody');
    if (sec1Almuten) {
        const buildHylegRow = (label, posObj) => {
            const d = AstroEngine.getDignitiesAt(posObj.abs !== undefined ? posObj.abs : posObj.absLng, isDaySect);
            const cleanRange = d.termRange.split(' ')[0];
            return `
                <tr>
                    <td class="whitespace-nowrap">${label}</td>
                    <td class="whitespace-nowrap">${String(posObj.degree).padStart(2, '0')}°${String(posObj.minute).padStart(2, '0')}' ${posObj.signName} ${posObj.signSymbol}</td>
                    <td class="whitespace-nowrap">${d.domicile} (5)</td>
                    <td class="whitespace-nowrap">${d.exaltation ? d.exaltation + ' (4)' : '—'}</td>
                    <td class="whitespace-nowrap">${d.triplicity} (3)</td>
                    <td class="whitespace-nowrap">${d.term} (2) · ${cleanRange}</td>
                    <td class="whitespace-nowrap">${d.face} (1)</td>
                </tr>
            `;
        };
        const almArr = metrics.almutenArray;
        const tempArr = metrics.temperamentArray;
        sec1Almuten.innerHTML = `
            ${buildHylegRow("Ascendente", asc)}
            ${buildHylegRow("Sol", sol)}
            ${buildHylegRow("Lua", lua)}
            ${buildHylegRow("Fortuna", fortuna)}
            ${buildHylegRow("Sizígia", metrics.syzygyPos)}
            <tr class="table-summary-row font-bold">
                <td class="whitespace-nowrap">TOTAL DO ALMUTEN</td>
                <td class="whitespace-nowrap text-on-surface-variant font-normal">Placar Final</td>
                <td colspan="5">♀\uFE0E Vênus ${almArr[0]} · ♃\uFE0E Júpiter ${almArr[1]} · ☽\uFE0E Lua ${almArr[2]} · ☿\uFE0E Mercúrio ${almArr[3]} · ♄\uFE0E Saturno ${almArr[4]} · ♂\uFE0E Marte ${almArr[5]} · ☉\uFE0E Sol ${almArr[6]}</td>
            </tr>
            <tr class="table-summary-row">
                <td class="whitespace-nowrap">Balanço al-Mizāj</td>
                <td class="whitespace-nowrap text-on-surface-variant">Qualidades</td>
                <td colspan="5">Úmido ${tempArr[0]} · Quente ${tempArr[1]} · Frio ${tempArr[2]} · Seco ${tempArr[3]} — <strong>${metrics.temperamentName}</strong></td>
            </tr>
        `;
    }

    const tempArr = metrics.temperamentArray;
    const sec1TempP1 = document.getElementById('sec1-temp-p1');
    const sec1TempP2 = document.getElementById('sec1-temp-p2');
    if (sec1TempP1) {
        sec1TempP1.innerHTML = `Somando as qualidades do Ascendente (<strong>${asc.signName}</strong>), do seu regente (<strong>${ascRulerName}</strong>), da Lua (<strong>${lua.signName}</strong>) e do Almuten (<strong>${metrics.almutenWinner}</strong>), o temperamento de <strong>${nomeNativo}</strong> aponta <strong>Úmido (${tempArr[0]})</strong>, <strong>Quente (${tempArr[1]})</strong>, <strong>Frio (${tempArr[2]})</strong> e <strong>Seco (${tempArr[3]})</strong>, resultando no perfil <strong>${metrics.temperamentName}</strong>.`;
    }
    if (sec1TempP2) {
        sec1TempP2.innerHTML = AstroEngine.Oracle.getTemperamentDetailedProse(metrics.temperamentName, tempArr, asc.signName, metrics.almutenWinner, metrics.humors);
    }

    // Capítulo 1: Lote da Fortuna
    const sec1Fortuna = document.getElementById('sec1-fortuna');
    if (sec1Fortuna && fortuna) {
        const fortHouseNum = houses.findIndex(h => h.signIndex === fortuna.signIndex) + 1;
        const fortLordName = AstroEngine.rulers[fortuna.signIndex];
        const fortLordBody = getBody(fortLordName);
        sec1Fortuna.innerHTML = AstroEngine.Oracle.getFortunaDetailedProse(fortuna, fortHouseNum, fortLordName, fortLordBody.house, fortLordBody.signName);
    }

    // 3. Capítulo 2 (Ascendente + Sol no Signo/Casa + Lua no Signo/Casa)
    const sec2TextDiv = document.getElementById('sec2-texto');
    if (sec2TextDiv) {
        sec2TextDiv.innerHTML = `
            <div class="border-l-4 border-outline pl-3.5 py-1.5 flex flex-col gap-1.5">
                <h4 class="font-bold text-base text-blue-500">Ascendente em ${asc.signName} (${String(asc.degree).padStart(2, '0')}°${String(asc.minute).padStart(2, '0')}' ${asc.signSymbol})</h4>
                <p><strong>Postura diante da vida:</strong> ${ascData.ascText}</p>
                <p><strong>Onde o seu regente atua:</strong> O regente do Ascendente é <strong>${ascRulerName}</strong>, situado na <strong>Casa ${ascRuler.house}</strong> em <strong>${ascRuler.signName}</strong>. Na prática, isso direciona grande parte da sua energia e das suas escolhas para ${AstroEngine.Oracle.houseThemes[ascRuler.house]}.</p>
            </div>
            ${AstroEngine.Oracle.getPlanetFullReading("Sol", sol.signName, sol.house, sol.cond)}
            ${AstroEngine.Oracle.getPlanetFullReading("Lua", lua.signName, lua.house, lua.cond)}
        `;
    }

    // 4. Capítulo 3 (Mercúrio, Vênus e Marte)
    const sec3TextDiv = document.getElementById('sec3-texto');
    if (sec3TextDiv) {
        sec3TextDiv.innerHTML = `
            ${AstroEngine.Oracle.getPlanetFullReading("Mercúrio", mer.signName, mer.house, mer.cond)}
            ${AstroEngine.Oracle.getPlanetFullReading("Vênus", ven.signName, ven.house, ven.cond)}
            ${AstroEngine.Oracle.getPlanetFullReading("Marte", mar.signName, mar.house, mar.cond)}
        `;
    }

    // 5. Capítulo 4 (Júpiter, Saturno e Nodos Lunares)
    const sec4TextDiv = document.getElementById('sec4-texto');
    if (sec4TextDiv) {
        sec4TextDiv.innerHTML = `
            ${AstroEngine.Oracle.getPlanetFullReading("Júpiter", jup.signName, jup.house, jup.cond)}
            ${AstroEngine.Oracle.getPlanetFullReading("Saturno", sat.signName, sat.house, sat.cond)}
            <div class="border-l-4 border-outline pl-3.5 py-1.5 flex flex-col gap-1.5">
                <h4 class="font-bold text-base text-blue-500">Nodos Lunares (Cabeça e Cauda do Dragão)</h4>
                <p><strong>☊\uFE0E Nodo Norte em ${nodN.signName} (Casa ${nodN.house}):</strong> Na tradição clássica, a Cabeça do Dragão amplia e multiplica os assuntos onde cai. Aqui, favorece o crescimento e a abertura de oportunidades ligadas a ${AstroEngine.Oracle.houseThemes[nodN.house]}.</p>
                <p><strong>☋\uFE0E Nodo Sul em ${nodS.signName} (Casa ${nodS.house}):</strong> A Cauda do Dragão pede contenção de excessos e discernimento. Nos temas de ${AstroEngine.Oracle.houseThemes[nodS.house]}, você ganha mais quando evita teimosias e foca no que é essencial.</p>
            </div>
        `;
    }

    const sec5AstroTbody = document.getElementById('sec5-astros-tbody');
    if (sec5AstroTbody) {
        const formatCompactPlanet = (sym, name, b) => {
            const flags = [];
            if (b.isRetrograde) flags.push('ret.');
            if (b.solarTag === 'Comb.') flags.push('comb.');
            else if (b.solarTag === 'SR') flags.push('SR');
            else if (b.solarTag === 'Cazimi') flags.push('cazimi');
            return `${sym} ${name}${flags.length ? ' (' + flags.join(', ') + ')' : ''}`;
        };

        const formatCompactState = (b, isLumOrPlanet = true) => {
            if (!isLumOrPlanet) return b;
            const sect = b.cond.inSect ? 'Em seita' : 'Fora de seita';
            if (b.name === 'Sol') return sect;
            const phase = b.cond.isOriental ? 'orient.' : 'ocid.';
            return `${sect} · ${phase}`;
        };

        const formatCompactDig = (txt) => txt
            .replace(/Domicílio próprio/g, 'Dom.')
            .replace(/Exaltação própria/g, 'Exalt.')
            .replace(/Triplicidade/g, 'Trip.')
            .replace(/Termo próprio/g, 'Termo')
            .replace(/Face própria/g, 'Face')
            .replace(/Peregrino \(recebido por ([^)]+)\)/g, 'Peregrino ($1)');

        const rowsData = [
            { label: "Ascendente", b: asc, mov: "Angular · Leste", digText: `Dom. ${asc.cond.dig.domicile}${asc.cond.dig.exaltation ? ', Exalt. ' + asc.cond.dig.exaltation : ''}` },
            { label: "Meio do Céu", b: mc, mov: "Angular · Zênite", digText: `Dom. ${mc.cond.dig.domicile}${mc.cond.dig.exaltation ? ', Exalt. ' + mc.cond.dig.exaltation : ''}` },
            { label: formatCompactPlanet("☉\uFE0E", "Sol", sol), b: sol, mov: formatCompactState(sol), digText: formatCompactDig(sol.cond.essentialText) },
            { label: formatCompactPlanet("☽\uFE0E", "Lua", lua), b: lua, mov: formatCompactState(lua), digText: formatCompactDig(lua.cond.essentialText) },
            { label: formatCompactPlanet("☿\uFE0E", "Mercúrio", mer), b: mer, mov: formatCompactState(mer), digText: formatCompactDig(mer.cond.essentialText) },
            { label: formatCompactPlanet("♀\uFE0E", "Vênus", ven), b: ven, mov: formatCompactState(ven), digText: formatCompactDig(ven.cond.essentialText) },
            { label: formatCompactPlanet("♂\uFE0E", "Marte", mar), b: mar, mov: formatCompactState(mar), digText: formatCompactDig(mar.cond.essentialText) },
            { label: formatCompactPlanet("♃\uFE0E", "Júpiter", jup), b: jup, mov: formatCompactState(jup), digText: formatCompactDig(jup.cond.essentialText) },
            { label: formatCompactPlanet("♄\uFE0E", "Saturno", sat), b: sat, mov: formatCompactState(sat), digText: formatCompactDig(sat.cond.essentialText) },
            { label: "☊\uFE0E Nodo Norte", b: nodN, mov: "Médio · Amplif.", digText: `Dom. ${nodN.cond.dig.domicile}` },
            { label: "☋\uFE0E Nodo Sul", b: nodS, mov: "Médio · Dimin.", digText: `Dom. ${nodS.cond.dig.domicile}` }
        ];

        sec5AstroTbody.innerHTML = rowsData.map(r => {
            const dig = r.b.cond.dig;
            const cleanTermRange = dig.termRange.split(' ')[0];
            return `
            <tr>
                <td class="whitespace-nowrap">${r.label}</td>
                <td class="whitespace-nowrap">${String(r.b.degree).padStart(2, '0')}°${String(r.b.minute).padStart(2, '0')}' ${r.b.signName} ${r.b.signSymbol}</td>
                <td class="whitespace-nowrap">${r.b.house}</td>
                <td class="whitespace-nowrap">${r.mov}</td>
                <td>${r.digText}</td>
                <td class="whitespace-nowrap">${dig.term} · ${cleanTermRange}</td>
                <td class="whitespace-nowrap">${dig.decanNum}.º ${dig.face}</td>
            </tr>
            `;
        }).join('');
    }

    const lotesIntro = document.getElementById('sec5-lotes-intro');
    if (lotesIntro) {
        lotesIntro.innerHTML = `Projetados a partir do Ascendente (<strong>${String(asc.degree).padStart(2, '0')}°${String(asc.minute).padStart(2, '0')}' de ${asc.signName}</strong>) segundo a seita <strong>${isDaySect ? 'diurna' : 'noturna'}</strong>, os Dez Lotes Árabes apontam áreas específicas de sustento, vocação, vínculos e provas para <strong>${nomeNativo}</strong>:`;
    }

    const sec5Cenario = document.getElementById('sec5-cenario-geral');
    if (sec5Cenario && typeof AstroEngine.Oracle.getGeneralScenarioProse === 'function') {
        const espiritoLot = allLots.find(l => l.name === "Espírito") || allLots[1] || fortuna;
        const aspectsSummary = AstroEngine.calculateClassicalAspects(celestialBodies, houses);
        sec5Cenario.innerHTML = AstroEngine.Oracle.getGeneralScenarioProse(
            nomeNativo, isDaySect, asc, ascRuler, sol, lua, mcHouse, jup, ven, mar, sat,
            nodN, nodS, almutenBody, fortuna, espiritoLot, metrics, houses, aspectsSummary, starContacts
        );
    }

    // 7. Capítulo 6 (Aspectos contextualizados por casa e Contraste de Naturezas)
    const sec6Aspectos = document.getElementById('sec6-aspectos-tbody');
    if (sec6Aspectos) {
        const calcAspects = AstroEngine.calculateClassicalAspects(celestialBodies, houses);
        sec6Aspectos.innerHTML = calcAspects.map((a, idx) => `
            <tr>
                <td class="font-bold text-blue-500">${a.pairText}</td>
                <td>${a.typeText}</td>
                <td class="font-bold">${a.orbText}</td>
                <td>${a.moietyText}</td>
                <td>${a.receptionText}</td>
            </tr>
        `).join('');
    }

    const sec6Recusas = document.getElementById('sec6-recusas-tbody');
    if (sec6Recusas) {
        sec6Recusas.innerHTML = `
            <tr>
                <td class="font-bold">1. Sol – Saturno</td>
                <td>Calor vital luminoso vs. Frio e contenção</td>
                <td>Sol na Casa ${sol.house} (${sol.signName}) e Saturno na Casa ${sat.house} (${sat.signName})</td>
                <td>O governo de ${AstroEngine.rulers[sat.signIndex]} e o amadurecimento dos anos convertem a demora saturnina em autoridade estável e prudência.</td>
            </tr>
            <tr>
                <td class="font-bold">2. Marte – Vênus</td>
                <td>Corte executivo vs. Conciliação e brandura</td>
                <td>Marte na Casa ${mar.house} (${mar.signName}) e Vênus na Casa ${ven.house} (${ven.signName})</td>
                <td>A cortesia de Vênus tempera o ímpeto de Marte, permitindo agir com firmeza sem perder a diplomacia no trato social.</td>
            </tr>
            <tr>
                <td class="font-bold">3. Mercúrio – Júpiter</td>
                <td>Análise minuciosa vs. Visão geral e ética</td>
                <td>Mercúrio na Casa ${mer.house} (${mer.signName}) e Júpiter na Casa ${jup.house} (${jup.signName})</td>
                <td>Boa aliança entre o cálculo técnico e o saber superior, favorecendo administração, ensino, conselho e decisões ponderadas.</td>
            </tr>
            <tr>
                <td class="font-bold">4. Júpiter – Marte</td>
                <td>A lei e a moderação vs. A audácia e o combate</td>
                <td>Júpiter na Casa ${jup.house} (${jup.signName}) e Marte na Casa ${mar.house} (${mar.signName})</td>
                <td>Júpiter orienta o ímpeto de Marte para obras justas, defesa do patrimônio e rápida recuperação nas crises.</td>
            </tr>
            <tr>
                <td class="font-bold">5. Lua – Marte</td>
                <td>Sensibilidade e nutrição vs. Calor incisivo</td>
                <td>Lua na Casa ${lua.house} (${lua.signName}) e Marte na Casa ${mar.house} (${mar.signName})</td>
                <td>Dá prontidão de ânimo e coragem para conquistar bens pelo próprio esforço, pedindo apenas calma nas discussões domésticas.</td>
            </tr>
        `;
    }

    // 8. Capítulo 7 (Relacionamentos + Perfil + Potencial/Desafio/Prática + Carreira + Família)
    const sec7Div = document.getElementById('sec7-texto');
    if (sec7Div) {
        const dscRuler = getBody(dscHouse.ruler);
        const mcRuler = getBody(mcHouse.ruler);
        const icRuler = getBody(icHouse.ruler);
        const lotCasamento = allLots.find(l => l.name === "Casamento") || { degree: 0, minute: 0, signName: "Peixes", signSymbol: "♓\uFE0E", signIndex: 11 };
        const lotEros = allLots.find(l => l.name === "Eros") || { degree: 0, minute: 0, signName: "Áries", signSymbol: "♈\uFE0E", signIndex: 0 };
        const lotEsp = allLots.find(l => l.name === "Espírito") || { degree: 0, minute: 0, signName: "Aquário", signSymbol: "♒\uFE0E", signIndex: 10 };
        const casaLoteCas = houses.findIndex(h => h.signIndex === lotCasamento.signIndex) + 1;

        const mcRulerPhrase = (mcHouse.ruler === "Mercúrio")
            ? `sendo governada pelo próprio <strong>Mercúrio</strong>, posicionado na <strong>Casa ${mer.house}</strong> em ${mer.signName}`
            : `sendo governada por <strong>${mcHouse.ruler}</strong> na <strong>Casa ${mcRuler.house}</strong> em ${mcRuler.signName}, enquanto <strong>Mercúrio ocupa ${mer.signName} na Casa ${mer.house}</strong>`;

        const partnerProfileHtml = AstroEngine.Oracle.getPartnerProfileProse(
            dscHouse.signName, dscHouse.ruler, dscRuler.signName, dscRuler.house, ven.signName, ven.house, dscRuler.isRetrograde
        );

        const house7Occupants = dscHouse.planets.map(p => p.name);
        const partnerStyleHtml = (typeof AstroEngine.Oracle.getPartnerStyleAndChallengeProse === 'function')
            ? AstroEngine.Oracle.getPartnerStyleAndChallengeProse(dscHouse.signName, dscHouse.ruler, dscRuler.house, dscRuler.signName, house7Occupants)
            : `<p><strong>Potencial, Desafio e Propósito na Parceria:</strong> Com a Casa VII em <strong>${dscHouse.signName}</strong> e seu regente <strong>${dscHouse.ruler}</strong> na <strong>Casa ${dscRuler.house}</strong>, o vínculo amoroso traz como <em>potencial</em> encontros que ampliam horizontes e constroem base concreta em torno de ${AstroEngine.Oracle.houseThemes[dscRuler.house]}. O <em>desafio</em> está em equilibrar desejo de proximidade com critério e clareza de limites. Na prática, o propósito da união cumpre-se quando você escolhe alguém com quem possa somar projetos reais, unindo afeto, lealdade e construção mútua.</p>`;

        const careerDetailHtml = (typeof AstroEngine.Oracle.getCareerDetailedProse === 'function')
            ? AstroEngine.Oracle.getCareerDetailedProse(mcHouse.signName, mcHouse.ruler, mcRuler.signName, mcRuler.house, mer.signName, mer.house, ven.signName, ven.house, mar.signName, mar.house, metrics.almutenWinner)
            : '';

        const house4Planets = icHouse.planets.filter(p => !p.name.includes("Nodo"));
        const familyHtml = AstroEngine.Oracle.getFamilyProse(
            icHouse.signName, icHouse.ruler, icRuler.signName, icRuler.house, house4Planets, sol.house, sat.house, lua.house, ven.house, metrics.almutenWinner
        );

        sec7Div.innerHTML = `
            <h4 class="font-bold text-base text-blue-500">Relacionamentos e Parcerias (Casa VII em ${dscHouse.signName})</h4>
            <p>Para compreender o casamento e as parcerias duradouras, observamos a Sétima Casa, o seu regente, Vênus e os Lotes do Casamento e de Eros. Com <strong>${asc.signName}</strong> no Ascendente, a Sétima Casa abre-se em <strong>${dscHouse.signName} (${dscHouse.signSymbol})</strong>, regida por <strong>${dscHouse.ruler}</strong> na <strong>Casa ${dscRuler.house}</strong> em <strong>${dscRuler.signName}</strong>.</p>
            <p>Na prática, você tende a valorizar no cônjuge e nos sócios ${AstroEngine.Oracle.signsData[dscHouse.signName].practicalQuality}, construindo a união em torno de ${AstroEngine.Oracle.houseThemes[dscRuler.house]} (Casa ${dscRuler.house}). Com <strong>Vênus em ${ven.signName} na Casa ${ven.house}</strong>, o <strong>Lote de Eros a ${String(lotEros.degree).padStart(2, '0')}°${String(lotEros.minute).padStart(2, '0')}' de ${lotEros.signName}</strong> e o <strong>Lote do Casamento a ${String(lotCasamento.degree).padStart(2, '0')}°${String(lotCasamento.minute).padStart(2, '0')}' de ${lotCasamento.signName} (Casa ${casaLoteCas})</strong>, a harmonia afetiva pede ${AstroEngine.Oracle.signsData[ven.signName].practicalQuality}, respeito mútuo e propósitos claros em comum.</p>
            ${partnerProfileHtml}
            ${partnerStyleHtml}
            <h4 class="font-bold text-base text-blue-500 mt-2">Mentalidade e Carreira (Casa X em ${mcHouse.signName})</h4>
            <p>A vocação e a projeção profissional revelam-se pelo Meio do Céu (Décima Casa), pelo seu regente, por Mercúrio e pelo Almuten da figura. Aqui a Décima Casa está em <strong>${mcHouse.signName} (${mcHouse.signSymbol})</strong> (MC a ${String(mc.degree).padStart(2, '0')}°${String(mc.minute).padStart(2, '0')}' de ${mc.signName}), ${mcRulerPhrase}, com o Lote do Espírito a ${String(lotEsp.degree).padStart(2, '0')}°${String(lotEsp.minute).padStart(2, '0')}' de ${lotEsp.signName} e o governo geral de <strong>${metrics.almutenWinner}</strong>.</p>
            <p>Isso indica que você conquista reconhecimento e estabilidade ao atuar em áreas que combinem ${AstroEngine.Oracle.signsData[mcHouse.signName].practicalQuality} com ${AstroEngine.Oracle.houseThemes[mcRuler.house]} (Casa ${mcRuler.house}), apoiando-se na clareza intelectual de Mercúrio na Casa ${mer.house} para organizar e aperfeiçoar o seu ofício.</p>
            ${careerDetailHtml}
            ${familyHtml}
        `;
    }

    // 9. Capítulo 8 (Corpo Físico e Saúde)
    const ascModifiers = AstroEngine.getAscendantModifiers(celestialBodies, houses);
    const sec8Intro = document.getElementById('sec8-intro');
    const sec8Apar = document.getElementById('sec8-aparencia');
    const sec8SaudeIntro = document.getElementById('sec8-saude-intro');
    if (sec8Intro) {
        sec8Intro.innerHTML = `A feição do corpo, a estatura e o porte exterior de <strong>${nomeNativo}</strong> formam-se pelo signo que sobe no Ascendente (<strong>${asc.signName} — ${asc.signSymbol}</strong>), pelo planeta que o governa (<strong>${ascRulerName} em ${ascRuler.signName}</strong>), pela <strong>Lua em ${lua.signName}</strong>, pelos planetas em contato com o Ascendente e pelo temperamento predominante (<strong>${metrics.temperamentName}</strong>).`;
    }
    if (sec8Apar) {
        const bodyProse = AstroEngine.Oracle.getBodySynthesisProse(asc.signName, ascRulerName, ascRuler.signName, ascRuler.cond, ascModifiers);
        sec8Apar.innerHTML = bodyProse.replace(/<\/p>\s*<p>/g, '<br><br>').replace(/<\/?p>/g, '');
    }
    if (sec8SaudeIntro) {
        sec8SaudeIntro.innerHTML = `Na medicina astrológica tradicional, as partes do corpo que merecem mais atenção são aquelas ligadas ao Ascendente (${asc.signName}), à Lua (${lua.signName}) e à Sexta Casa (${houses[5].signName}). Para manter o vigor, convém moderar os excessos contrários ao seu temperamento ${metrics.temperamentName} e observar os cuidados abaixo:`;
    }

    const sec8AparTbody = document.getElementById('sec8-aparencia-tbody');
    if (sec8AparTbody) {
        const ascDig = AstroEngine.getDignitiesAt(asc.absLng, isDaySect);
        const modNote = ascModifiers.aspectingAsc.length > 0
            ? ` + Aspectos ao ASC (${ascModifiers.aspectingAsc.slice(0, 2).map(a => a.name).join(', ')})`
            : '';
        sec8AparTbody.innerHTML = `
            <tr>
                <td class="font-bold">Estatura e Constituição Física</td>
                <td>ASC ${asc.signName} + ${ascRulerName} (${ascRuler.cond.isOriental ? 'Oriental' : 'Ocidental'})${modNote}</td>
                <td>${ascData.bodyText}</td>
            </tr>
            <tr>
                <td class="font-bold">Formato do Rosto e Tez</td>
                <td>${ascRulerName} + Lua em ${lua.signName} + ${ascDig.decanNum}.ª Face de ${ascDig.face} no ASC</td>
                <td>Semblante proporcionado segundo a natureza ${ascData.elem.toLowerCase()} de ${asc.signName}, temperado pelas qualidades de ${ascRuler.signName}.</td>
            </tr>
            <tr>
                <td class="font-bold">Olhos e Expressão do Olhar</td>
                <td>${metrics.almutenWinner} (Almuten) + Lua (${String(lua.degree).padStart(2, '0')}°${String(lua.minute).padStart(2, '0')}' ${lua.signSymbol})</td>
                <td>Olhar vivo, atento e expressivo, refletindo a prontidão mental de Mercúrio em ${mer.signName} e a sensibilidade lunar em ${lua.signName}.</td>
            </tr>
            <tr>
                <td class="font-bold">Nariz, Boca, Voz e Cabelos</td>
                <td>${ascRulerName} + Mercúrio na Casa ${mer.house} + ${asc.signName} no ASC</td>
                <td>${ascData.voiceText}</td>
            </tr>
            <tr>
                <td class="font-bold">Porte, Movimento e Gestualidade</td>
                <td>Lua em ${lua.signName} + ${ascRulerName} em ${ascRuler.signName}</td>
                <td>${ascData.gaitText}</td>
            </tr>
        `;
    }

    const sec8SaudeTbody = document.getElementById('sec8-saude-tbody');
    if (sec8SaudeTbody) {
        const h6Sign = houses[5].signName;
        const h6Data = AstroEngine.Oracle.signsData[h6Sign];
        sec8SaudeTbody.innerHTML = `
            <tr>
                <td class="font-bold">1. Eixo do Ascendente (${asc.signName})</td>
                <td>Ascendente (${String(asc.degree).padStart(2, '0')}°${String(asc.minute).padStart(2, '0')}' ${asc.signSymbol}) na Casa I</td>
                <td>Estrutura geral do corpo regida por ${asc.signName} e ${ascRulerName}.</td>
                <td>${ascData.healthText}</td>
            </tr>
            <tr>
                <td class="font-bold">2. Eixo Lunar e Humoral (${lua.signName})</td>
                <td>Lua a ${String(lua.degree).padStart(2, '0')}°${String(lua.minute).padStart(2, '0')}' de ${lua.signName} (Casa ${lua.house})</td>
                <td>Funções nutritivas e humor ${metrics.temperamentName}.</td>
                <td>${AstroEngine.Oracle.signsData[lua.signName].healthText}</td>
            </tr>
            <tr>
                <td class="font-bold">3. Eixo da Casa VI (${h6Sign})</td>
                <td>Casa VI em ${h6Sign} regida por ${houses[5].ruler}</td>
                <td>Desgaste do trabalho diário e equilíbrio metabólico.</td>
                <td>${h6Data.healthText}</td>
            </tr>
            <tr>
                <td class="font-bold">4. Eixo Solar e Vital (${sol.signName})</td>
                <td>Sol em ${sol.signName} (Casa ${sol.house}) + Marte em ${mar.signName} (Casa ${mar.house})</td>
                <td>Espírito vital (<em>rūḥ</em>), calor inato e circulação.</td>
                <td>${AstroEngine.Oracle.signsData[sol.signName].healthText}</td>
            </tr>
        `;
    }

    const sec8Estrelas = document.getElementById('sec8-saude-estrelas');
    if (sec8Estrelas && typeof AstroEngine.Oracle.getHealthFixedStarsProse === 'function') {
        const hylegName = metrics.hyleg ? metrics.hyleg.name : null;
        sec8Estrelas.innerHTML = AstroEngine.Oracle.getHealthFixedStarsProse(starContacts, ascRulerName, hylegName, houses[5].ruler);
    }

    const sec8Habitos = document.getElementById('sec8-saude-habitos');
    if (sec8Habitos && typeof AstroEngine.Oracle.getHealthHabitsProse === 'function') {
        sec8Habitos.innerHTML = AstroEngine.Oracle.getHealthHabitsProse(metrics.temperamentName, asc.signName, houses[5].signName);
    }

    // 10. Capítulo 9 (Mansão Lunar, Espírito Guardião / Daimon, Estrelas Fixas e Dodecatemoria)
    const mansion = AstroEngine.getLunarMansion(lua.absLng);
    const sec9Mansao = document.getElementById('sec9-mansao');
    if (sec9Mansao) {
        const angelNote = mansion.angel ? ` O anjo tradicional que preside esta estação é <strong>${mansion.angel}</strong>.` : '';
        sec9Mansao.innerHTML = `Os astrólogos árabes dividem o caminho da Lua em vinte e oito estações chamadas Mansões Lunares, cada uma abrangendo 12°51' do zodíaco. Tendo a Lua natal a <strong>${String(lua.degree).padStart(2, '0')}°${String(lua.minute).padStart(2, '0')}' de ${lua.signName}</strong>, o nascimento ocorreu sob a <strong>${mansion.num}.ª Mansão Lunar: ${mansion.name}</strong> ("${mansion.tr}"), cuja estrela de referência é <strong>${mansion.star}</strong>.${angelNote}<br><strong>Natureza e Efeito Prático:</strong> Esta estação é ${mansion.nat}. Por alojar a Lua na <strong>Casa ${lua.house}</strong>, imprime a sua virtude diretamente sobre ${AstroEngine.Oracle.houseThemes[lua.house]}.`;
    }
    // Atualiza a imagem do Talismã da Mansão Lunar (1.jpg a 28.jpg)
    const imgMansao = document.getElementById('img-cap-9-mansao');
    const capMansao = document.getElementById('img-cap-9-mansao-caption');
    if (imgMansao && lua) {
        const mansionNum = (typeof mansion !== 'undefined' && (mansion.num || mansion.number))
            ? (mansion.num || mansion.number)
            : Math.min(28, Math.floor((((lua.absLng % 360) + 360) % 360) / (360 / 28)) + 1);

        imgMansao.style.display = 'block';
        imgMansao.onerror = function () {
            this.onerror = null;
            this.src = './assets/img/cap_9_amansaolunar.jpg';
        };
        imgMansao.src = `./assets/img/${mansionNum}.jpg`;

        const mansionLabel = (typeof mansion !== 'undefined' && mansion.name)
            ? `${mansionNum}.ª Mansão Lunar — ${mansion.name}`
            : `${mansionNum}.ª Mansão Lunar`;
        imgMansao.alt = `Talismã da ${mansionLabel}`;

        if (capMansao) {
            capMansao.textContent = `Talismã Tradicional: ${mansionLabel}`;
        }
    }

    const timeParts = timeStr.split(':').map(Number);
    const angels = AstroEngine.getAngelicGuardians(parsedDate.ano, parsedDate.mes, parsedDate.dia, timeParts[0] || 9, timeParts[1] || 0, mansion, metrics.dayHour);
    const sec9AngelDiv = document.getElementById('sec9-anjos');
    if (sec9AngelDiv) {
        if (typeof AstroEngine.calculateGuardianDaimon === 'function' && positions) {
            const dm = AstroEngine.calculateGuardianDaimon(positions, isDaySect, fortuna.abs, metrics.syzygyPos, metrics.syzygyType, mansion);
            const hylegListHtml = dm.lettersChain.map(l => `<strong>${l.label}</strong> (${l.degIdx}° → ${l.name} ${l.glyph})`).join(' • ');
            sec9AngelDiv.innerHTML = `
                <p>Na filosofia clássica e na tradição árabe-medieval (onde é chamado no <em>Picatrix</em> de <strong>Natureza Perfeita</strong>), o <strong>Espírito Guardião (Daimon)</strong> é a inteligência guia designada à alma no nascimento. Longe de anular o livre-arbítrio, a sua função é inspirar a consciência, fortalecer a vocação nos momentos de dúvida e ajudar você a transformar os desafios do mapa em realização concreta e maturidade.</p>
                <div class="p-3.5 rounded-xl bg-subtle border border-outline-variant flex flex-col gap-2">
                    <p><strong>1. A Esfera Planetária do Guardião:</strong> Na tradição medieval, identifica-se a esfera celeste à qual o guardião pertence avaliando qual planeta governa com maior pureza essencial os cinco lugares vitais do nascimento (Sol, Lua, Ascendente, Fortuna e Sizígia). No mapa de <strong>${nomeNativo}</strong>, essa liderança espiritual pertence a <strong>${dm.daimonPlanet} (${dm.daimonPts} pts)</strong>, secundado por <strong>${dm.runnerUpPlanet} (${dm.runnerUpPts} pts)</strong>.</p>
                    <p><strong>Propósito e Influência na Sua Vida:</strong> Esse vínculo coloca o seu guardião sob a esfera de <strong>${dm.daimonPlanet}</strong> — presidida na angelologia tradicional por <strong>${dm.sphereInfo.angel}</strong>. Na prática cotidiana, essa presença manifesta-se como uma bússola interior voltada para ${dm.sphereInfo.nature}: ele ${dm.sphereInfo.role}, ajudando você a manter o rumo mesmo diante de pressões externas.</p>
                </div>
                <div class="p-3.5 rounded-xl bg-subtle border border-outline-variant flex flex-col gap-2">
                    <p><strong>2. O Nome Simbólico do Guardião:</strong> Para dar expressão simbólica a essa inteligência guia, os mestres medievais e renascentistas derivavam um nome sagrado a partir dos cinco pontos vitais da carta na ordem própria do nascimento (<strong>${dm.orderDesc}</strong>): ${hylegListHtml}.</p>
                    <p><strong>Selo Nominal:</strong> <span class="font-bold text-amber-500 text-base">${dm.hebrewGlyphs}</span> (${dm.letterNames}), formando o nome devocional <strong class="text-blue-500">${dm.angelNameEl}</strong> (com o sufixo tradicional <em>-el</em>, que remete à luz divina). Na tradição contemplativa, esse nome funciona como um símbolo íntimo de recolhimento, gratidão e alinhamento com a sua melhor natureza — não exigindo pronúncia rígida, mas sim silêncio interior e retidão de propósito.</p>
                </div>
                <div class="p-3.5 rounded-xl bg-subtle border border-outline-variant flex flex-col gap-1.5">
                    <p><strong>3. Guardiões do Nascimento:</strong> Além do guardião principal da alma, três inteligências acompanham a manifestação prática dos seus atos no dia a dia:</p>
                    <ul class="list-disc pl-5 text-xs leading-relaxed">
                        <li><strong>Anjo da ${dm.mansionNum}.ª Mansão Lunar (<em>${dm.mansionName}</em>): ${dm.mansionAngel}</strong> — vela pela estação lunar do seu nascimento na Casa ${lua.house}, protegendo a sua intuição, os seus recursos e a sua capacidade de adaptação nesta área.</li>
                        <li><strong>Anjo do Dia (${angels.dayName} / ${angels.dayRuler}): ${angels.dayAngel}</strong> — inspira o temperamento moral do nascimento, inclinando você para ${angels.dayGift}.</li>
                        <li><strong>Anjo da Hora Planetária (${angels.hourNumber}.ª Hora ${angels.isDayHour ? 'Diurna' : 'Noturna'} / Regente ${angels.hourRuler}): ${angels.hourAngel}</strong> — atua como o executor prático do instante natal, auxiliando você a conduzir projetos, decisões e trabalhos com firmeza.</li>
                    </ul>
                </div>
            `;
        } else {
            sec9AngelDiv.innerHTML = `
                <p>No nascimento de <strong>${nomeNativo}</strong> (${angels.dayName}, em ${local}), destacam-se o guardião do dia <strong>${angels.dayAngel}</strong>, o da hora <strong>${angels.hourAngel}</strong> e o da <strong>${angels.mansionNum}.ª Mansão Lunar (${angels.mansionName})</strong>.</p>
            `;
        }
    }

    const estIntro = document.getElementById('sec9-estrelas-intro');
    if (estIntro) {
        estIntro.innerHTML = `As estrelas fixas operam por conjunção corporal direta quando tocam um planeta ou ângulo do mapa natal (com posições ajustadas pela precessão para o ano de <strong>${parsedDate.ano}</strong>). Abaixo estão os contatos estelares identificados no mapa de <strong>${nomeNativo}</strong>:`;
    }

    const sec9Estrelas = document.getElementById('sec9-estrelas-tbody');
    if (sec9Estrelas) {
        if (starContacts && starContacts.length > 0) {
            sec9Estrelas.innerHTML = starContacts.map(st => `
                <tr>
                    <td class="font-bold text-amber-500">${st.starName}</td>
                    <td>${st.starPosText}</td>
                    <td>${st.bodyText}</td>
                    <td class="font-bold">${st.orbText}</td>
                    <td>${st.text}</td>
                </tr>
            `).join('');
        } else {
            sec9Estrelas.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center italic text-on-surface-variant py-3">Nenhuma estrela fixa do catálogo encontra-se em conjunção corporal estreita (≤ 2°00' para Mag. 1, ≤ 1°00' para Mag. 2 ou ≤ 0°45' para Mag. 3–6) com os planetas, ângulos ou lotes deste mapa.</td>
                </tr>
            `;
        }
    }

    const sec9Dodec = document.getElementById('sec9-dodec-tbody');
    if (sec9Dodec) {
        const dodecPoints = [
            { name: "Ascendente", b: asc }, { name: "Meio do Céu", b: mc }, { name: "Sol", b: sol },
            { name: "Lua", b: lua }, { name: "Mercúrio", b: mer }, { name: "Vênus", b: ven },
            { name: "Marte", b: mar }, { name: "Júpiter", b: jup }, { name: "Saturno", b: sat }
        ];
        sec9Dodec.innerHTML = dodecPoints.map(pt => {
            const dw = AstroEngine.calculateTwelfthPart(pt.b.absLng);
            const dwRulerBody = getBody(dw.ruler);
            const nuanceText = AstroEngine.Oracle.getDodecatemoriaMeaning(pt.name, pt.b.signName, dw.signName, dw.ruler, dwRulerBody.house);
            return `
                <tr>
                    <td class="font-bold">${pt.name}</td>
                    <td>${String(pt.b.degree).padStart(2, '0')}°${String(pt.b.minute).padStart(2, '0')}' ${pt.b.signName}</td>
                    <td>${dw.portionText}</td>
                    <td>${dw.signName} (<em>${dw.signAr}</em>)</td>
                    <td>${dw.ruler} (Casa ${dwRulerBody.house})</td>
                    <td>${nuanceText}</td>
                </tr>
            `;
        }).join('');
    }

    // 11. Capítulo 10 (Firdaria + As Três Fases + Direções, Profecções e Trânsitos dos Próximos 6 Meses)
    const currentYear = new Date().getFullYear();
    const activeMajor = firdariaPeriods.find(p => p.isCurrent) || firdariaPeriods[0];
    const activeSub = (activeMajor && activeMajor.subperiods.find(s => s.isCurrent)) || (activeMajor && activeMajor.subperiods[0]);

    const sec10P1 = document.getElementById('sec10-firdaria-p1');
    const sec10P2 = document.getElementById('sec10-firdaria-p2');
    if (sec10P1) {
        sec10P1.innerHTML = `A Firdaria é o relógio tradicional da Astrologia Árabe e Medieval: ela divide um ciclo de 75 anos em grandes períodos planetários (e seus subperíodos) que mostram quais áreas do seu mapa ganham destaque em cada fase da vida.`;
    }
    if (sec10P2 && activeMajor) {
        const subNote = (activeSub && activeSub.subPlanet)
            ? `, no subperíodo de <strong>${activeSub.subPlanet}</strong> (${activeSub.startDate} a ${activeSub.endDate})`
            : '';
        sec10P2.innerHTML = `<strong>Onde você está agora (${currentYear}):</strong> <strong>${nomeNativo}</strong> vive o período maior de <strong>${activeMajor.planet}</strong> (${activeMajor.startDate} a ${activeMajor.endDate})${subNote}. Como <strong>${activeMajor.planet}</strong> ocupa a <strong>Casa ${activeMajor.house}</strong> em <strong>${activeMajor.signName}</strong>, esta fase coloca em foco ${AstroEngine.Oracle.houseThemes[activeMajor.house]}.`;
    }

    const sec10Detalhada = document.getElementById('sec10-firdaria-detalhada');
    if (sec10Detalhada && firdariaPeriods) {
        const currentIdx = firdariaPeriods.findIndex(p => p.isCurrent);
        const targetIdx = currentIdx >= 0 ? currentIdx : 0;
        const selectedFirdarias = [];
        if (targetIdx > 0) selectedFirdarias.push({ ...firdariaPeriods[targetIdx - 1], relTag: "Firdaria Anterior" });
        selectedFirdarias.push({ ...firdariaPeriods[targetIdx], relTag: "Firdaria Atual" });
        if (targetIdx < firdariaPeriods.length - 1) selectedFirdarias.push({ ...firdariaPeriods[targetIdx + 1], relTag: "Próxima Firdaria" });

        sec10Detalhada.innerHTML = selectedFirdarias.map(maj => {
            const badgeClass = maj.isCurrent
                ? 'bg-blue-600 text-white'
                : (maj.relTag === 'Próxima Firdaria' ? 'bg-emerald-600/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40' : 'bg-slate-500/20 text-on-surface-variant');
            const majorBadge = `<span class="px-2 py-0.5 rounded ${badgeClass} text-[10px] font-bold uppercase tracking-wider">${maj.relTag}</span>`;
            const subsHtml = maj.subperiods.map(sub => {
                const subTitle = sub.subPlanet
                    ? (sub.subPlanet === sub.majorPlanet
                        ? `Período de ${sub.majorPlanet} (Abertura)`
                        : `${sub.majorPlanet} — Subperíodo de ${sub.subPlanet}`)
                    : `Período de ${sub.majorPlanet}`;
                const highlightCls = sub.isCurrent
                    ? 'border-l-4 border-blue-500 bg-blue-500/10'
                    : 'border-l-2 border-outline-variant bg-surface/60';
                const subBadge = sub.isCurrent
                    ? ` <span class="ml-1 px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[10px] font-bold uppercase">Agora</span>`
                    : '';
                return `
                    <div class="${highlightCls} pl-3 pr-2.5 py-2 rounded-r-lg avoid-break">
                        <div class="flex flex-wrap items-baseline justify-between gap-1 mb-0.5">
                            <span class="font-bold text-xs text-on-surface">${subTitle}${subBadge}</span>
                            <span class="text-[11px] font-mono text-on-surface-variant">${sub.startDate} a ${sub.endDate} • ${sub.startAge} a ${sub.endAge} anos</span>
                        </div>
                        <p class="text-xs text-on-surface leading-relaxed">${sub.text}</p>
                    </div>
                `;
            }).join('');

            return `
                <div class="p-3.5 rounded-xl border ${maj.isCurrent ? 'border-blue-500/60 bg-subtle' : 'border-outline-variant bg-subtle/40'} flex flex-col gap-2.5">
                    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-1.5">
                        <div>
                            <h4 class="font-bold text-sm text-blue-500">Firdaria de ${maj.planet} (${maj.years} anos — Casa ${maj.house} em ${maj.signName})</h4>
                            <span class="text-[11px] text-on-surface-variant">${maj.startDate} a ${maj.endDate} • Idade: ${maj.startAge} a ${maj.endAge} anos</span>
                        </div>
                        ${majorBadge}
                    </div>
                    <div class="flex flex-col gap-2">
                        ${subsHtml}
                    </div>
                </div>
            `;
        }).join('');
    }

    const fasesTit = document.getElementById('sec10-fases-titulo');
    if (fasesTit) {
        fasesTit.textContent = `As Três Fases da Vida pelos Senhores da Triplicidade ${isDaySect ? 'do Sol' : 'da Lua'}`;
    }

    const sectLight = isDaySect ? sol : lua;
    const sectTripLords = sectLight.cond.dig.tripLords;
    const t1 = getBody(sectTripLords[0]);
    const t2 = getBody(sectTripLords[1]);
    const t3 = getBody(sectTripLords[2]);

    const sec10Div = document.getElementById('sec10-fases-texto');
    if (sec10Div) {
        sec10Div.innerHTML = `
            <p><strong>1.º Terço da Vida (Juventude e Formação) — ${t1.name} (${t1.symbol}):</strong> Situado na <strong>Casa ${t1.house}</strong> em <strong>${t1.signName}</strong> (${t1.cond.essentialText}). Governa os primeiros anos e as fundações iniciais, voltadas para ${AstroEngine.Oracle.houseThemes[t1.house]}.</p>
            <p><strong>2.º Terço da Vida (Maturidade e Consolidação) — ${t2.name} (${t2.symbol}):</strong> Posicionado na <strong>Casa ${t2.house}</strong> em <strong>${t2.signName}</strong> (${t2.cond.essentialText}). Mostra que a consolidação do patrimônio e do nome realiza-se por meio de ${AstroEngine.Oracle.houseThemes[t2.house]}.</p>
            <p><strong>3.º Terço da Vida (Maturidade Avançada e Legado) — ${t3.name} (${t3.symbol}):</strong> Alojado na <strong>Casa ${t3.house}</strong> em <strong>${t3.signName}</strong> (${t3.cond.essentialText}), cooperando com os dois anteriores e trazendo frutos nos assuntos de ${AstroEngine.Oracle.houseThemes[t3.house]}.</p>
        `;
    }

    // 12. Capítulo 11: Profecção Anual, Direções e Trânsitos Planetários (Próximos 12 Meses)
    const sec11DirTrans = document.getElementById('sec11-direcoes-transitos');
    if (sec11DirTrans && typeof AstroEngine.calculateDirectionsAndTransits === 'function') {
        const refNow = new Date();
        const dt = AstroEngine.calculateDirectionsAndTransits(parsedDate, isDaySect, celestialBodies, houses, refNow, metrics.almutenWinner, fortuna, starContacts);
        const profTheme = AstroEngine.Oracle.houseThemes[dt.profHouseNum] || "assuntos centrais do ano";
        const lordTheme = AstroEngine.Oracle.houseThemes[dt.lordOfYearHouse] || "setor do regente anual";
        const refDateFmt = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(refNow);

        const dirsHtml = dt.activeDirections.map(d => `
            <div class="p-3 rounded-lg border border-outline-variant bg-surface/70 avoid-break">
                <div class="flex flex-wrap justify-between items-baseline gap-1 mb-1.5 border-b border-outline-variant/60 pb-1">
                    <span class="font-bold text-xs text-blue-500">${d.label}</span>
                    <span class="text-[11px] font-mono text-amber-500">${d.dirPosText}</span>
                </div>
                <div class="text-xs leading-relaxed text-on-surface flex flex-col gap-1.5">${d.reading}</div>
            </div>
        `).join('');

        const monthsHtml = dt.monthsForecast.map(m => {
            const aspectsListHtml = (m.aspects && m.aspects.length > 0)
                ? `<div class="mt-1 p-2.5 rounded-lg bg-surface/70 border border-outline-variant/70 flex flex-col gap-1.5">
                    <span class="text-[10.5px] font-bold uppercase tracking-wider text-blue-500">Principais Aspectos do Mês e Períodos</span>
                    <ul class="list-disc pl-4 flex flex-col gap-1 text-[11.5px] leading-relaxed text-on-surface">
                        ${m.aspects.map(a => `<li><strong>${a.title}</strong> <span class="text-amber-600 dark:text-amber-400 font-semibold">(${a.period})</span>: ${a.reading}</li>`).join('')}
                    </ul>
                </div>`
                : `<p class="text-[11px] italic text-on-surface-variant">Mês de trânsito mais estável, sem aspectos exatos de maior tensão sobre os planetas natais — favorável para consolidar rotinas.</p>`;

            return `
            <div class="border-l-4 border-emerald-500 pl-3.5 py-2.5 bg-subtle/60 rounded-r-lg avoid-break flex flex-col gap-1.5">
                <div class="flex flex-wrap justify-between items-baseline gap-1">
                    <span class="font-bold text-xs uppercase tracking-wider text-amber-500">${m.monthLabel} • ${m.badge}</span>
                    <span class="text-[11px] font-bold text-blue-500">${m.headline}</span>
                </div>
                <p class="text-xs leading-relaxed text-on-surface">${m.summary}</p>
                ${aspectsListHtml}
                <p class="text-xs leading-relaxed text-on-surface"><strong>Oportunidade:</strong> ${m.opportunity}</p>
                <p class="text-xs leading-relaxed text-on-surface-variant"><strong>Atenção:</strong> ${m.caution}</p>
            </div>
            `;
        }).join('');

        sec11DirTrans.innerHTML = `
            <p>Enquanto a Firdaria marca os grandes capítulos da vida, a <strong>Profecção Anual</strong>, as <strong>Direções</strong> (avanço simbólico de cerca de 1° por ano pelo arco de Naibod) e os <strong>Trânsitos planetários</strong> funcionam como os ponteiros finos do relógio celeste, mostrando o que ganha destaque agora e ao longo dos próximos doze meses.</p>
            <div class="p-3.5 rounded-xl bg-subtle border border-blue-500/40 flex flex-col gap-1.5 avoid-break">
                <span class="text-[11px] font-bold uppercase tracking-wider text-blue-500">Profecção Anual Vigente (${dt.completedAge} anos completos)</span>
                <p class="text-xs leading-relaxed">Neste ano de vida, o Ascendente profectado ativa a <strong>Casa ${dt.profHouseNum} (${dt.profSignName} ${dt.profSignSymbol})</strong>, colocando em evidência <strong>${profTheme}</strong>. O <strong>Senhor do Ano</strong> é <strong>${dt.lordOfYear}</strong>, que no seu mapa natal ocupa a <strong>Casa ${dt.lordOfYearHouse}</strong> em <strong>${dt.lordOfYearSign}</strong> — mostrando que os avanços deste ciclo anual acontecem conectando ${profTheme.split(',')[0]} com ${lordTheme}.${dt.profStarNote || ''}</p>
            </div>
            <div class="flex flex-col gap-2">
                <span class="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Direções Ativas no Momento Presente</span>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">${dirsHtml}</div>
            </div>
            <div class="flex flex-col gap-2.5 mt-1">
                <span class="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Trânsitos Mês a Mês — Próximos 12 Meses (a partir de ${refDateFmt})</span>
                ${monthsHtml}
            </div>
        `;
    }

    // 13. Capítulo 12 (Conclusão e Reflexões Finais)
    const sec12Div = document.getElementById('sec12-texto');
    if (sec12Div) {
        const cicloAtualTxt = activeMajor
            ? `Vivendo em ${currentYear} o ciclo maior de <strong>${activeMajor.planet} (${activeMajor.startYear}–${activeMajor.endYear})</strong>${activeSub && activeSub.subPlanet ? ` com sub-regência de <strong>${activeSub.subPlanet}</strong>` : ''}, este é um bom momento para cuidar com zelo dos assuntos da <strong>Casa ${activeMajor.house}</strong> (${AstroEngine.Oracle.houseThemes[activeMajor.house]}), colhendo com prudência os frutos prometidos pelo seu mapa natal.`
            : '';

        sec12Div.innerHTML = `
            <p>A leitura íntegra do mapa de <strong>${nomeNativo}</strong> revela uma estrutura coerente: a sua postura diante do mundo apoia-se no Ascendente em <strong>${asc.signName}</strong>, conduzido por <strong>${ascRulerName}</strong> na <strong>Casa ${ascRuler.house}</strong>; o comando geral da carta pertence a <strong>${metrics.almutenWinner} (${metrics.almutenWinnerPts} pontos)</strong>; o caminho profissional destaca-se pelo Meio do Céu em <strong>${mcHouse.signName}</strong>; e o sustento material corre pela Segunda Casa em <strong>${houses[1].signName}</strong>.</p>
            <p>Onde estão Júpiter (<strong>Casa ${jup.house}</strong>) e Vênus (<strong>Casa ${ven.house}</strong>), você encontra proteção, facilidade e concórdia; onde estão Saturno (<strong>Casa ${sat.house}</strong>) e Marte (<strong>Casa ${mar.house}</strong>), o mapa pede paciência, método e domínio da razão sobre os impulsos. Os astros indicam tendências e os caminhos mais naturais para cada pessoa, mas a escolha final pertence sempre à sua sabedoria e ao seu livre-arbítrio.</p>
            <p>${cicloAtualTxt}</p>
            <p>Que este tratado sirva de guia claro e útil para o seu autoconhecimento, saúde, prosperidade e paz de espírito.</p>
        `;
    }
}

// ==========================================
// CÁLCULO GERAL DO MAPA E RENDERIZAÇÃO DO SVG E GRÁFICOS
// ==========================================
async function calcularEAtualizarLotes(isSilentInit = false) {
    const btn = document.querySelector('#calculo-modal button[onclick="calcularEAtualizarLotes()"]');
    let oldText = "Gerar Mapa e Relatório";
    if (btn && !isSilentInit) {
        oldText = btn.textContent;
        btn.textContent = "Calculando Órbitas e Tratado...";
        btn.disabled = true;
    }

    try {
        const nomeEl = document.getElementById('inp-nome-nativo');
        const nomeNativo = (nomeEl && nomeEl.value.trim() !== '') ? nomeEl.value.trim() : '';

        const dataEl = document.getElementById('inp-data-nasc');
        const dataStr = dataEl ? dataEl.value.trim() : '';

        const horaEl = document.getElementById('inp-hora-nasc');
        const timeStr = (horaEl && horaEl.value.trim() !== '') ? horaEl.value.trim() : '12:00:00';

        const localEl = document.getElementById('inp-local-nasc');
        const local = (localEl && localEl.value.trim() !== '') ? localEl.value.trim() : 'Belo Horizonte, MG, Brasil';

        if (!nomeNativo || !dataStr) {
            if (!isSilentInit) alert("Preencha o Nome do Nativo e a Data de Nascimento (DD/MM/AAAA).");
            return;
        }

        const parsedDate = parseDataFlexivel(dataStr);
        const fusoEl = document.getElementById('inp-fuso');
        const fuso = (fusoEl && fusoEl.value !== '') ? parseFloat(fusoEl.value) : -3;

        let lat = -19.9167;
        let lon = -43.9333;
        const localLower = local.toLowerCase();

        if (localLower.includes('bicas')) { lat = -21.7253; lon = -43.0594; }
        else if (localLower.includes('juiz de fora')) { lat = -21.7642; lon = -43.3503; }
        else if (localLower.includes('são joão del-rei') || localLower.includes('sao joao del-rei')) { lat = -21.1356; lon = -44.2617; }
        else if (localLower.includes('lambari')) { lat = -21.9756; lon = -45.3503; }
        else if (localLower.includes('leopoldina')) { lat = -21.5319; lon = -42.6431; }
        else if (localLower.includes('são paulo') || localLower.includes('sao paulo')) { lat = -23.5505; lon = -46.6333; }
        else if (localLower.includes('santos')) { lat = -23.9608; lon = -46.3336; }
        else if (localLower.includes('rio de janeiro')) { lat = -22.9068; lon = -43.1729; }
        else if (localLower.includes('lisboa')) { lat = 38.7223; lon = -9.1393; }
        else if (!localLower.includes('belo horizonte')) {
            try {
                const geoRes = await fetch('https://nominatim.openstreetmap.org/search?format=json&q=' + encodeURIComponent(local));
                const geoData = await geoRes.json();
                if (geoData && geoData.length > 0) {
                    lat = parseFloat(geoData[0].lat);
                    lon = parseFloat(geoData[0].lon);
                }
            } catch (e) {
                console.warn("Usando coordenadas padrão de MG.");
            }
        }

        const timeParts = timeStr.split(':');
        const hora = Number(timeParts[0]) || 0;
        const min = Number(timeParts[1]) || 0;
        const seg = timeParts.length > 2 ? Number(timeParts[2]) : 0;

        const utcDate = new Date(Date.UTC(parsedDate.ano, parsedDate.mes - 1, parsedDate.dia, hora - fuso, min, seg));
        const positions = AstroEngine.calculateEphemeris(utcDate, lat, lon);

        const sectEl = document.getElementById('inp-seita');
        const sectVal = sectEl ? sectEl.value : 'auto';
        const ascSignIdx = AstroEngine.getZodiacPosition(positions.ASC).signIndex;
        const solSignIdx = AstroEngine.getZodiacPosition(positions.Sol).signIndex;
        const solHouseNum = ((solSignIdx - ascSignIdx + 12) % 12) + 1;
        const isDaySect = (sectVal === 'auto') ? (solHouseNum >= 7 && solHouseNum <= 12) : (sectVal === 'diurna');

        const sym = AstroEngine.bodySymbols;
        const rawBodies = [
            { name: "ASC", symbol: "ASC", absLng: positions.ASC, isRetrograde: false },
            { name: "MC", symbol: "MC", absLng: positions.MC, isRetrograde: false },
            { name: "Sol", symbol: sym.Sol, absLng: positions.Sol, isRetrograde: false },
            { name: "Lua", symbol: sym.Lua, absLng: positions.Lua, isRetrograde: false },
            { name: "Mercúrio", symbol: sym.Mercúrio, absLng: positions.Mercúrio, isRetrograde: !!positions.retrograde.Mercúrio },
            { name: "Vênus", symbol: sym.Vênus, absLng: positions.Vênus, isRetrograde: !!positions.retrograde.Vênus },
            { name: "Marte", symbol: sym.Marte, absLng: positions.Marte, isRetrograde: !!positions.retrograde.Marte },
            { name: "Júpiter", symbol: sym.Júpiter, absLng: positions.Júpiter, isRetrograde: !!positions.retrograde.Júpiter },
            { name: "Saturno", symbol: sym.Saturno, absLng: positions.Saturno, isRetrograde: !!positions.retrograde.Saturno },
            { name: "Nodo Norte", symbol: sym.NodoNorte, absLng: positions.NodoNorte, isRetrograde: false },
            { name: "Nodo Sul", symbol: sym.NodoSul, absLng: (positions.NodoNorte + 180) % 360, isRetrograde: false }
        ];

        const celestialBodies = rawBodies.map(b => {
            const cond = AstroEngine.getPlanetCondition(b.name, b.absLng, positions.Sol, b.isRetrograde, isDaySect);
            return { ...b, solarTag: cond.solarTag, cond };
        });

        let houses = AstroEngine.getHouseSystem(positions.ASC);
        houses = AstroEngine.populateHouses(houses, celestialBodies);
        const allLots = AstroEngine.calculateAllLots(celestialBodies, isDaySect);
        const fortunaObj = allLots.find(l => l.name === 'Fortuna') || allLots[0];
        const starContacts = AstroEngine.findFixedStarContacts(celestialBodies, houses, parsedDate.ano, allLots);
        const firdariaPeriods = AstroEngine.calculateFullFirdaria(parsedDate, isDaySect, celestialBodies, houses, starContacts);

        const metrics = AstroEngine.calculateChartMetrics(positions, isDaySect, fortunaObj.abs, utcDate, lat, lon);
        const sectLightAbs = isDaySect ? positions.Sol : positions.Lua;
        const lightDignities = AstroEngine.getDignitiesAt(sectLightAbs, isDaySect);

        chartState.almuten = metrics.almutenArray;
        chartState.temperament = metrics.temperamentArray;
        chartState.elections = metrics.electionsArray;
        chartState.birthYear = parsedDate.ano;
        chartState.isDaySect = isDaySect;
        chartState.tripLords = [lightDignities.tripLords[0], lightDignities.tripLords[1], lightDignities.tripLords[2]];

        syncGraphModalInputs();
        renderAllCharts();

        const dataFormatada = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(parsedDate.ano, parsedDate.mes - 1, parsedDate.dia));
        const elNativo = document.getElementById('meta-nativo');
        const elData = document.getElementById('meta-data');
        const elHora = document.getElementById('meta-hora');
        const elLocal = document.getElementById('meta-local');

        if (elNativo) elNativo.textContent = nomeNativo;
        if (elData) elData.textContent = dataFormatada;
        if (elHora) elHora.textContent = `${timeStr} (UTC${fuso >= 0 ? '+' : ''}${fuso})`;
        if (elLocal) elLocal.textContent = local;

        // Preencher as 12 Casas do Capítulo 5
        const housesContainer = document.getElementById('houses-container');
        if (housesContainer) {
            housesContainer.innerHTML = '';
            houses.forEach(h => {
                let rulerHouse = 1;
                let rulerSign = h.signName;
                const rulerBody = celestialBodies.find(b => b.name === h.ruler);
                if (rulerBody) {
                    const rulerPos = AstroEngine.getZodiacPosition(rulerBody.absLng);
                    rulerHouse = houses.findIndex(hx => hx.signIndex === rulerPos.signIndex) + 1;
                    rulerSign = rulerPos.signName;
                }

                const occupants = h.planets.filter(p => p.name !== 'ASC' && p.name !== 'MC');
                const lotsInHouse = allLots.filter(l => l.signIndex === h.signIndex);

                const planetList = occupants.map(p => `${p.symbol} ${p.name}${p.isRetrograde ? ' R' : ''}${p.solarTag ? ' [' + p.solarTag + ']' : ''} (${String(p.degree).padStart(2, '0')}°${String(p.minute).padStart(2, '0')}')`).join(', ');
                const headerOccupantNote = occupants.length > 0
                    ? ` com ${occupants.map(p => `${p.name}${p.isRetrograde ? ' R' : ''} (${String(p.degree).padStart(2, '0')}°${String(p.minute).padStart(2, '0')}')`).join(' e ')}`
                    : (lotsInHouse.length > 0 ? ` com Lote de ${lotsInHouse[0].name} (${String(lotsInHouse[0].degree).padStart(2, '0')}°${String(lotsInHouse[0].minute).padStart(2, '0')}')` : ` (${String(h.degree).padStart(2, '0')}°${String(h.minute).padStart(2, '0')}')`);

                const detailedText = AstroEngine.Oracle.getDetailedHouseAnalysis(h, rulerHouse, rulerSign, occupants, lotsInHouse);

                const div = document.createElement('div');
                div.className = 'border-l-4 border-amber-500 pl-3.5 py-2 bg-subtle/50 rounded-r-lg mb-2.5 avoid-break';
                div.innerHTML = `
                    <h4 class="font-bold text-base text-blue-500">Casa ${h.houseNumber}: ${h.name}</h4>
                    <p class="font-bold text-amber-500 text-[11px] uppercase tracking-wider mb-1">Signo de ${h.signName}${headerOccupantNote}</p>
                    <p class="editable text-on-surface text-sm leading-relaxed" contenteditable="${isEditing}">
                        <strong>${h.signName} (${h.signSymbol})</strong> • Regente: <strong>${h.ruler}</strong> (na Casa ${rulerHouse}) • Ocupantes: <strong>${planetList || 'Nenhum'}</strong>.<br>
                        ${detailedText}
                    </p>
                `;
                housesContainer.appendChild(div);
            });
        }

        // Preencher os 10 Lotes Árabes
        const lotesTbody = document.getElementById('lotes-tbody');
        if (lotesTbody && allLots.length > 0) {
            lotesTbody.innerHTML = '';
            allLots.forEach((lot) => {
                const tr = document.createElement('tr');
                const casaNum = houses.findIndex(h => h.signIndex === lot.signIndex) + 1;
                const lotDig = AstroEngine.getDignitiesAt(lot.abs, isDaySect);
                const lordBody = celestialBodies.find(b => b.name === lotDig.domicile);
                const lordHouseNum = lordBody ? (houses.findIndex(hx => hx.signIndex === AstroEngine.getZodiacPosition(lordBody.absLng).signIndex) + 1) : 1;
                const judgmentText = AstroEngine.Oracle.getLotJudgment(lot.order, lot.signName, casaNum, lotDig.domicile, lordHouseNum, lotDig.term);

                tr.innerHTML = `
                    <td class="font-bold">${lot.order}. ${lot.name}</td>
                    <td class="text-[11px]">${lot.formula}</td>
                    <td class="font-bold text-amber-600">${String(lot.degree).padStart(2, '0')}°${String(lot.minute).padStart(2, '0')}' ${lot.signName} (${lot.signSymbol}) — Casa ${casaNum}</td>
                    <td class="text-xs text-on-surface-variant editable" contenteditable="${isEditing}">${lotDig.domicile} (Casa ${lordHouseNum}) | Termo: ${lotDig.term}</td>
                    <td class="text-[11px] leading-relaxed editable" contenteditable="${isEditing}">${judgmentText}</td>
                `;
                lotesTbody.appendChild(tr);
            });
        }

        atualizarTextosDosCapitulos(nomeNativo, parsedDate, timeStr, local, isDaySect, houses, celestialBodies, allLots, metrics, starContacts, firdariaPeriods, positions);

        // Renderizar o SVG da Zāʾirjat al-Mawlid com Estrelas Fixas em conjunção
        let svgContainer = document.getElementById('zairjat-svg-box') || document.querySelector('#sec-visao-mapa figure > div:last-child');
        if (svgContainer) {
            svgContainer.id = 'zairjat-svg-box';
            const ascPos = AstroEngine.getZodiacPosition(positions.ASC);
            const mcPos = AstroEngine.getZodiacPosition(positions.MC);
            const dscDegStr = `${String(ascPos.degree).padStart(2, '0')}°${String(ascPos.minute).padStart(2, '0')}'`;
            const mcDegStr = `${String(mcPos.degree).padStart(2, '0')}°${String(mcPos.minute).padStart(2, '0')}'`;

            const fortuna = allLots.find(l => l.name === 'Fortuna') || allLots[0];
            const espirito = allLots.find(l => l.name === 'Espírito') || allLots[1];

            const formatHouseContents = (houseIdx) => {
                const h = houses[houseIdx];
                const items = [];

                h.planets.forEach(p => {
                    const flags = `${p.isRetrograde ? ' R' : ''}${p.solarTag ? ' [' + p.solarTag + ']' : ''}`;
                    items.push({
                        text: `${p.symbol} ${p.name} ${String(p.degree).padStart(2, '0')}°${String(p.minute).padStart(2, '0')}'${flags}`,
                        color: p.isRetrograde ? "#D97706" : "var(--on-surface)",
                        size: "8.1"
                    });
                });

                if (fortuna.signIndex === h.signIndex) {
                    items.push({
                        text: `⊗ Fortuna ${String(fortuna.degree).padStart(2, '0')}°${String(fortuna.minute).padStart(2, '0')}'`,
                        color: "var(--cyan)",
                        size: "7.8"
                    });
                }
                if (espirito.signIndex === h.signIndex) {
                    items.push({
                        text: `⊕ Espírito ${String(espirito.degree).padStart(2, '0')}°${String(espirito.minute).padStart(2, '0')}'`,
                        color: "var(--google-blue)",
                        size: "7.8"
                    });
                }

                const houseStars = starContacts.filter(sc => sc.houseNum === h.houseNumber);
                const uniqueStars = [...new Map(houseStars.map(s => [s.shortName, s])).values()].slice(0, 2);
                uniqueStars.forEach(st => {
                    items.push({
                        text: `★ ${st.shortName}`,
                        color: "#D4AF37",
                        size: "7.5"
                    });
                });

                if (items.length === 0) return `<text x="0" y="14" text-anchor="middle" font-size="9" fill="var(--on-surface-variant)"> </text>`;

                const stepY = items.length > 4 ? 9.8 : 11.6;
                return items.slice(0, 5).map((it, idx) =>
                    `<text x="0" y="${12 + (idx * stepY)}" text-anchor="middle" font-size="${it.size}" font-weight="bold" fill="${it.color}">${it.text}</text>`
                ).join('');
            };

            svgContainer.className = "w-full max-w-[540px] aspect-square rounded-lg shadow-inner bg-surface mx-auto flex items-center justify-center";
            svgContainer.innerHTML = `
            <svg viewBox="0 0 500 500" class="w-full h-full drop-shadow-2xl" style="background-color: var(--surface-subtle); border-radius: 8px;">
                <rect x="10" y="10" width="480" height="480" rx="4" fill="none" stroke="var(--outline)" stroke-width="4"></rect>
                <rect x="16" y="16" width="468" height="468" rx="2" fill="none" stroke="var(--outline)" stroke-width="1" stroke-dasharray="3 3"></rect>
                <circle cx="250" cy="250" r="160" fill="none" stroke="var(--outline-variant)" stroke-width="1"></circle>
                <circle cx="250" cy="250" r="110" fill="var(--surface-color)" stroke="var(--outline)" stroke-width="2"></circle>
                <rect x="155" y="155" width="190" height="190" fill="none" stroke="var(--outline)" stroke-width="1.5" transform="rotate(45 250 250)"></rect>
                <rect x="155" y="155" width="190" height="190" fill="var(--surface-color)" fill-opacity="0.92" stroke="var(--google-blue)" stroke-width="2"></rect>
                <line x1="10" y1="10" x2="155" y2="155" stroke="var(--outline)" stroke-width="2"></line>
                <line x1="490" y1="10" x2="345" y2="155" stroke="var(--outline)" stroke-width="2"></line>
                <line x1="10" y1="490" x2="155" y2="345" stroke="var(--outline)" stroke-width="2"></line>
                <line x1="490" y1="490" x2="345" y2="345" stroke="var(--outline)" stroke-width="2"></line>
                <line x1="250" y1="10" x2="155" y2="155" stroke="var(--outline)" stroke-width="1.2"></line>
                <line x1="250" y1="10" x2="345" y2="155" stroke="var(--outline)" stroke-width="1.2"></line>
                <line x1="250" y1="490" x2="155" y2="345" stroke="var(--outline)" stroke-width="1.2"></line>
                <line x1="250" y1="490" x2="345" y2="345" stroke="var(--outline)" stroke-width="1.2"></line>
                <line x1="10" y1="250" x2="155" y2="155" stroke="var(--outline)" stroke-width="1.2"></line>
                <line x1="10" y1="250" x2="155" y2="345" stroke="var(--outline)" stroke-width="1.2"></line>
                <line x1="490" y1="250" x2="345" y2="155" stroke="var(--outline)" stroke-width="1.2"></line>
                <line x1="490" y1="250" x2="345" y2="345" stroke="var(--outline)" stroke-width="1.2"></line>

                <g transform="translate(76, 220)">
                    <text x="0" y="0" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--google-blue)">CASA I • ${houses[0].signName.toUpperCase()} (${houses[0].signSymbol})</text>
                    <text x="0" y="11" text-anchor="middle" font-size="8.2" font-weight="bold" fill="var(--tangerine)">ASC ${dscDegStr}</text>
                    <g transform="translate(0, 12)">${formatHouseContents(0)}</g>
                </g>
                <g transform="translate(68, 344)">
                    <text x="0" y="0" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--on-surface)">CASA II • ${houses[1].signName.toUpperCase()} (${houses[1].signSymbol})</text>
                    ${formatHouseContents(1)}
                </g>
                <g transform="translate(135, 432)">
                    <text x="0" y="0" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--on-surface)">CASA III • ${houses[2].signName.toUpperCase()} (${houses[2].signSymbol})</text>
                    ${formatHouseContents(2)}
                </g>
                <g transform="translate(250, 392)">
                    <text x="0" y="0" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--google-blue)">CASA IV • ${houses[3].signName.toUpperCase()} (${houses[3].signSymbol})</text>
                    <text x="0" y="11" text-anchor="middle" font-size="8.2" font-weight="bold" fill="var(--tangerine)">IC ${mcDegStr}</text>
                    <g transform="translate(0, 12)">${formatHouseContents(3)}</g>
                </g>
                <g transform="translate(365, 432)">
                    <text x="0" y="0" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--on-surface)">CASA V • ${houses[4].signName.toUpperCase()} (${houses[4].signSymbol})</text>
                    ${formatHouseContents(4)}
                </g>
                <g transform="translate(430, 344)">
                    <text x="0" y="0" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--on-surface)">CASA VI • ${houses[5].signName.toUpperCase()} (${houses[5].signSymbol})</text>
                    ${formatHouseContents(5)}
                </g>
                <g transform="translate(424, 220)">
                    <text x="0" y="0" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--google-blue)">CASA VII • ${houses[6].signName.toUpperCase()} (${houses[6].signSymbol})</text>
                    <text x="0" y="11" text-anchor="middle" font-size="8.2" font-weight="bold" fill="var(--tangerine)">DSC ${dscDegStr}</text>
                    <g transform="translate(0, 12)">${formatHouseContents(6)}</g>
                </g>
                <g transform="translate(430, 122)">
                    <text x="0" y="0" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--cyan)">CASA VIII • ${houses[7].signName.toUpperCase()} (${houses[7].signSymbol})</text>
                    ${formatHouseContents(7)}
                </g>
                <g transform="translate(365, 28)">
                    <text x="0" y="0" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--on-surface)">CASA IX • ${houses[8].signName.toUpperCase()} (${houses[8].signSymbol})</text>
                    ${formatHouseContents(8)}
                </g>
                <g transform="translate(250, 32)">
                    <text x="0" y="0" text-anchor="middle" font-size="10" font-weight="bold" fill="var(--google-blue)">CASA X • ${houses[9].signName.toUpperCase()} (${houses[9].signSymbol})</text>
                    <text x="0" y="11" text-anchor="middle" font-size="8.2" font-weight="bold" fill="var(--tangerine)">MC ${mcDegStr}</text>
                    <g transform="translate(0, 12)">${formatHouseContents(9)}</g>
                </g>
                <g transform="translate(135, 28)">
                    <text x="0" y="0" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--on-surface)">CASA XI • ${houses[10].signName.toUpperCase()} (${houses[10].signSymbol})</text>
                    ${formatHouseContents(10)}
                </g>
                <g transform="translate(65, 122)">
                    <text x="0" y="0" text-anchor="middle" font-size="9" font-weight="bold" fill="var(--on-surface)">CASA XII • ${houses[11].signName.toUpperCase()} (${houses[11].signSymbol})</text>
                    ${formatHouseContents(11)}
                </g>
                <g transform="translate(250, 192)">
                    <text x="0" y="0" text-anchor="middle" font-size="11.5" font-weight="bold" fill="var(--on-surface)">MAPA NATAL</text>
                    <text x="0" y="16" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--google-blue)">${nomeNativo}</text>
                    <line x1="-75" y1="24" x2="75" y2="24" stroke="var(--outline-variant)" stroke-width="1"></line>
                    <text x="0" y="39" text-anchor="middle" font-size="9.2" fill="var(--on-surface)">Seita: ${isDaySect ? 'Diurna' : 'Noturna'}</text>
                    <text x="0" y="53" text-anchor="middle" font-size="9.2" font-weight="bold" fill="var(--tangerine)">Almuten: ${metrics.almutenWinner} (${metrics.almutenWinnerPts} pts)</text>
                    <text x="0" y="67" text-anchor="middle" font-size="9" fill="var(--on-surface)">⊗ Fortuna: ${String(fortuna.degree).padStart(2, '0')}°${String(fortuna.minute).padStart(2, '0')}' ${fortuna.signName} (${fortuna.signSymbol})</text>
                    <text x="0" y="81" text-anchor="middle" font-size="9" fill="var(--on-surface)">⊕ Espírito: ${String(espirito.degree).padStart(2, '0')}°${String(espirito.minute).padStart(2, '0')}' ${espirito.signName} (${espirito.signSymbol})</text>
                    <text x="0" y="95" text-anchor="middle" font-size="8.5" fill="var(--on-surface-variant)">ASC ${dscDegStr} ${ascPos.signSymbol} • MC ${mcDegStr} ${mcPos.signSymbol}</text>
                </g>
            </svg>`;
        }

        forcarSimbolosDeTextoNoDOM(document.getElementById('report-sheet'));
        setTimeout(atualizarNumerosPaginasSumario, 250);

        const chartKey = 'mapa_' + nomeNativo.replace(/\s+/g, '_').toLowerCase();
        const chartData = {
            nome: nomeNativo,
            data: parsedDate.br,
            hora: timeStr,
            local: local,
            fuso: fuso,
            seita: isDaySect ? 'diurna' : 'noturna',
            timestamp: new Date().toISOString()
        };
        AstroEngine.Storage.saveChart(chartKey, chartData);

    } catch (e) {
        console.error("Detalhe técnico do erro:", e);
        if (!isSilentInit) {
            alert("Não foi possível processar os dados inseridos. Verifique se a data (DD/MM/AAAA) e o horário (HH:MM:SS) estão corretos.");
        }
    } finally {
        if (btn && !isSilentInit) {
            btn.textContent = oldText;
            btn.disabled = false;
        }
        fecharPainelCalculo();
    }
}

function applyChartUpdates() {
    chartState.almuten = [
        Number(document.getElementById('inp-alm-venus').value) || 0,
        Number(document.getElementById('inp-alm-jupiter').value) || 0,
        Number(document.getElementById('inp-alm-moon').value) || 0,
        Number(document.getElementById('inp-alm-mercury').value) || 0,
        Number(document.getElementById('inp-alm-saturn').value) || 0,
        Number(document.getElementById('inp-alm-mars').value) || 0,
        Number(document.getElementById('inp-alm-sun').value) || 0
    ];

    chartState.temperament = [
        Number(document.getElementById('inp-temp-moist').value) || 0,
        Number(document.getElementById('inp-temp-hot').value) || 0,
        Number(document.getElementById('inp-temp-cold').value) || 0,
        Number(document.getElementById('inp-temp-dry').value) || 0
    ];

    chartState.elections = [
        Number(document.getElementById('inp-elec-1').value) || 0,
        Number(document.getElementById('inp-elec-2').value) || 0,
        Number(document.getElementById('inp-elec-3').value) || 0
    ];

    renderAllCharts();
    toggleDataModal();
}

function toggleBookTOC() {
    const tocSection = document.getElementById('book-toc-section');
    if (tocSection) {
        tocSection.classList.toggle('hidden');
    }
}

// ==========================================
// GERENCIADOR COMPLETO DE MAPAS SALVOS (CRUD)
// ==========================================
function abrirPainelSalvos() {
    const modal = document.getElementById('salvos-modal');
    const container = document.getElementById('lista-mapas-salvos');
    container.innerHTML = '';

    const addBtn = document.createElement('button');
    addBtn.className = 'w-full mb-2 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow';
    addBtn.innerHTML = '<span>➕ Adicionar Novo Mapa Natal</span>';
    addBtn.onclick = prepararNovoMapaEmBranco;
    container.appendChild(addBtn);

    const allCharts = AstroEngine.Storage.getAllCharts();
    const keys = Object.keys(allCharts).filter(k => k.startsWith('mapa_') && k !== 'mapa_atual');

    if (keys.length === 0) {
        container.innerHTML += '<p class="text-xs text-on-surface-variant italic p-3 text-center">Nenhum mapa salvo encontrado.</p>';
    } else {
        keys.forEach(k => {
            const data = allCharts[k];
            if (data && data.nome) {
                const div = document.createElement('div');
                div.className = 'flex items-center justify-between p-3 rounded-lg border border-outline-variant bg-surface hover:bg-subtle transition gap-2';
                div.innerHTML = `
                    <div onclick="carregarMapaSalvo('${k}')" class="flex-1 cursor-pointer">
                        <span class="font-bold text-on-surface block text-sm">${data.nome}</span>
                        <span class="text-[11px] text-on-surface-variant block">${data.data || ''} • ${data.hora || ''} • ${data.local || ''}</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <button onclick="carregarMapaSalvo('${k}')" class="px-2 py-1 rounded bg-emerald-600/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600/30 text-[11px] font-bold" title="Abrir este mapa">Abrir</button>
                        <button onclick="editarMapaSalvo('${k}')" class="px-2 py-1 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 hover:bg-amber-500/30 text-[11px] font-bold" title="Editar dados de nascimento">✏️</button>
                        <button onclick="deletarMapaSalvo('${k}')" class="px-2 py-1 rounded bg-red-500/20 text-red-600 hover:bg-red-500/30 text-[11px] font-bold" title="Excluir mapa">🗑️</button>
                    </div>
                `;
                container.appendChild(div);
            }
        });
    }

    modal.classList.remove('hidden');
}

function fecharPainelSalvos() {
    document.getElementById('salvos-modal').classList.add('hidden');
}

function preencherFormularioComMapa(key) {
    const allCharts = AstroEngine.Storage.getAllCharts();
    const data = allCharts[key];
    if (!data) return false;

    const parsed = parseDataFlexivel(data.data || '01/01/2000');
    document.getElementById('inp-nome-nativo').value = data.nome || '';
    document.getElementById('inp-data-nasc').value = parsed.br;
    document.getElementById('inp-hora-nasc').value = data.hora || '12:00:00';
    document.getElementById('inp-local-nasc').value = data.local || 'Belo Horizonte, MG, Brasil';
    document.getElementById('inp-fuso').value = data.fuso !== undefined ? String(data.fuso) : '-3';
    document.getElementById('inp-seita').value = data.seita || 'auto';
    return true;
}

function carregarMapaSalvo(key) {
    if (preencherFormularioComMapa(key)) {
        fecharPainelSalvos();
        calcularEAtualizarLotes(false);
    }
}

function editarMapaSalvo(key) {
    if (preencherFormularioComMapa(key)) {
        fecharPainelSalvos();
        abrirPainelCalculo();
    }
}

function deletarMapaSalvo(key) {
    if (confirm("Tem certeza que deseja excluir este mapa salvo?")) {
        const db = AstroEngine.Storage.getAllCharts();
        delete db[key];
        localStorage.setItem('pegasus_db', JSON.stringify(db));
        abrirPainelSalvos();
    }
}

// ==========================================
// TROCAR IMAGEM DE CAPÍTULO PERSONALIZADA
// ==========================================
function trocarImagemCapitulo(event, imgId) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        const imgEl = document.getElementById(imgId);
        if (imgEl) {
            imgEl.src = e.target.result;
        }
    };
    reader.readAsDataURL(file);
}
