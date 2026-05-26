/**
 * Clone Xamânico - Quiz Funnel
 * SPA vanilla JS reconstruction
 */

// ===== STATE =====
const state = {
    currentStep: 1,
    currentYear: new Date().getFullYear(),
    monthValue: null,
    monthName: null,
    monthNumerology: null,
    dayValue: null,
    dayNumerology: null,
    decadeValue: null,
    yearValue: null,
    yearNumerology: null,
    civilStatusValue: null,
    desafioValue: null,
    genderValue: null,
    firstName: null,
    numeroDestinoOficial: null,
    audioPlayer: null,
    isPlaying: false,
    currentAudioPhase: 0, // 0=none, 1=p1, 2=p2
    subtitles: [],
    subtitleInterval: null,
    vslLoaded: false
};

// ===== DATA =====
const months = [
    { name: "Janvier", number: "01", numerology: 1, animationText: "0+1" },
    { name: "Février", number: "02", numerology: 2, animationText: "0+2" },
    { name: "Mars", number: "03", numerology: 3, animationText: "0+3" },
    { name: "Avril", number: "04", numerology: 4, animationText: "0+4" },
    { name: "Mai", number: "05", numerology: 5, animationText: "0+5" },
    { name: "Juin", number: "06", numerology: 6, animationText: "0+6" },
    { name: "Juillet", number: "07", numerology: 7, animationText: "0+7" },
    { name: "Août", number: "08", numerology: 8, animationText: "0+8" },
    { name: "Septembre", number: "09", numerology: 9, animationText: "0+9" },
    { name: "Octobre", number: "10", numerology: 1, animationText: "1+0" },
    { name: "Novembre", number: "11", numerology: 2, animationText: "1+1" },
    { name: "Décembre", number: "12", numerology: 3, animationText: "1+2" }
];

const decades = [1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010];

const civilStatuses = [
    { value: "casado", label: "Marié(e)", icon: "./img/icons/casado.png" },
    { value: "namorando", label: "En couple", icon: "./img/icons/namorando.png" },
    { value: "noivo", label: "Fiancé(e)", icon: "./img/icons/noivo.png" },
    { value: "solteiro", label: "Célibataire", icon: "./img/icons/solteiro.png" },
    { value: "separado", label: "Séparé(e)", icon: "./img/icons/divorciado.png" },
    { value: "viuvo", label: "Veuf/Veuve", icon: "./img/icons/viuvo.png" }
];

const desafios = [
    { value: "amor", label: "Vie Amoureuse", icon: "./img/icons/amor.png" },
    { value: "financas", label: "Finances", icon: "./img/icons/financas.png" },
    { value: "saude", label: "Santé", icon: "./img/icons/saude.png" },
    { value: "felicidade", label: "Bonheur", icon: "./img/icons/felicidade.png" }
];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('current-year').textContent = state.currentYear;
    renderMonthGrid();
    renderCivilStatusGrid();
    renderDesafioGrid();
    renderDecadeGrid();
});

// ===== RENDER FUNCTIONS =====
function renderMonthGrid() {
    const grid = document.getElementById('month-grid');
    grid.innerHTML = months.map(m => 
        `<li class="month-grid-item">
            <button class="month-button" onclick="selectMonth('${m.number}', '${m.name}', ${m.numerology})">${m.name}</button>
        </li>`
    ).join('');
}

function renderDayGrid(monthNumber) {
    const grid = document.getElementById('day-grid');
    const daysInMonth = new Date(2000, parseInt(monthNumber), 0).getDate();
    let html = '';
    for (let d = 1; d <= daysInMonth; d++) {
        html += `<li class="day-grid-item">
            <button class="day-button" onclick="selectDay(${d})">${d}</button>
        </li>`;
    }
    grid.innerHTML = html;
}

function renderDecadeGrid() {
    const grid = document.getElementById('decade-grid');
    grid.innerHTML = decades.map(d => 
        `<li class="decade-grid-item">
            <button class="decade-button" onclick="selectDecade(${d})">${d}</button>
        </li>`
    ).join('');
}

function renderYearGrid(decade) {
    const grid = document.getElementById('year-grid');
    let html = '';
    const currentYear = new Date().getFullYear();
    for (let y = decade; y < decade + 10; y++) {
        if (y <= currentYear) {
            html += `<li class="year-grid-item">
                <button class="year-button" onclick="selectYear(${y})">${y}</button>
            </li>`;
        }
    }
    grid.innerHTML = html;
}

function renderCivilStatusGrid() {
    const grid = document.getElementById('civil-grid');
    grid.innerHTML = civilStatuses.map(cs => 
        `<div class="col-6 col-md-4 col-sm-6 mb-3">
            <button class="botao-civil" onclick="selectCivilStatus('${cs.value}')">
                <img src="${cs.icon}" alt="${cs.label}"><br>
                ${cs.label}
            </button>
        </div>`
    ).join('');
}

function renderDesafioGrid() {
    const grid = document.getElementById('desafio-grid');
    grid.innerHTML = desafios.map(d => 
        `<div class="col-6 col-md-6 col-sm-6 mb-3">
            <button class="botao-desafio" onclick="selectDesafio('${d.value}')">
                <img src="${d.icon}" alt="${d.label}"><br>
                ${d.label}
            </button>
        </div>`
    ).join('');
}

// ===== STEP NAVIGATION =====
function showStep(stepNum) {
    // Hide all steps
    document.querySelectorAll('.step-content').forEach(el => el.classList.add('hidden'));
    document.getElementById('step-loading').classList.add('hidden');
    document.getElementById('step-result').classList.add('hidden');
    
    // Show target step
    const target = document.getElementById('step-' + stepNum);
    if (target) {
        target.classList.remove('hidden');
    }
    state.currentStep = stepNum;
}

function goBack(toStep) {
    showStep(toStep);
}

// ===== SELECTION HANDLERS =====
function selectMonth(number, name, numerology) {
    state.monthValue = number;
    state.monthName = name;
    state.monthNumerology = numerology;
    renderDayGrid(number);
    showStep(2);
}

function selectDay(day) {
    state.dayValue = day;
    state.dayNumerology = calculateNumerology(day);
    showStep(3);
}

function selectDecade(decade) {
    state.decadeValue = decade;
    renderYearGrid(decade);
    showStep(4);
}

function selectYear(year) {
    state.yearValue = year;
    state.yearNumerology = calculateNumerology(year);
    
    // Calculate numero destino
    const sum = state.yearNumerology + state.dayNumerology + state.monthNumerology;
    state.numeroDestinoOficial = calculateNumerology(sum);
    
    showStep(5);
}

function selectCivilStatus(value) {
    state.civilStatusValue = value;
    showStep(6);
}

function selectDesafio(value) {
    state.desafioValue = value;
    showStep(7);
}

function selectSex(value) {
    state.genderValue = value;
    showStep(8);
}

function handleSubmitName() {
    const input = document.getElementById('firstName');
    const name = input.value.trim();
    const errorEl = document.getElementById('error-message');
    
    // Validation
    if (!name) {
        errorEl.textContent = "*Veuillez entrer votre prénom !";
        errorEl.classList.remove('hidden');
        return;
    }
    
    if (/[0-9]/.test(name)) {
        errorEl.textContent = "*Seules les lettres sont autorisées !";
        errorEl.classList.remove('hidden');
        return;
    }
    
    if (/[a-z]+[ ]+[a-z]/gi.test(name)) {
        errorEl.textContent = "*Seulement le prénom, s'il vous plaît !";
        errorEl.classList.remove('hidden');
        return;
    }
    
    errorEl.classList.add('hidden');
    state.firstName = name;
    
    // Show loading
    startLoading();
}

// ===== LOADING =====
function startLoading() {
    document.querySelectorAll('.step-content').forEach(el => el.classList.add('hidden'));
    document.getElementById('header-section').style.display = 'none';
    document.getElementById('step-loading').classList.remove('hidden');
    
    // After loading animation completes
    setTimeout(() => {
        document.getElementById('step-loading').classList.add('hidden');
        showResult();
    }, 4500);
}

// ===== RESULT/AUDIO =====
function showResult() {
    document.getElementById('step-result').classList.remove('hidden');
    document.getElementById('modal-warning').classList.remove('hidden');
    document.getElementById('warning-name').textContent = state.firstName;
    
    // Start background audio
    const audioLoop = document.getElementById('audio-loop');
    audioLoop.volume = 1;
    audioLoop.play().catch(() => {});
}

function startAudio() {
    document.getElementById('modal-warning').classList.add('hidden');
    document.getElementById('audio-bar').classList.remove('hidden');
    
    // Start Phase 1 audio (numerology-based)
    state.currentAudioPhase = 1;
    const audioSrc = `./audio/p1/${state.numeroDestinoOficial}.mp3`;
    const subtitleSrc = `./legends/p1/${state.numeroDestinoOficial}.vtt`;
    
    playAudio(audioSrc, subtitleSrc, () => {
        // When P1 finishes, start P2
        startPhase2Audio();
    });
}

function startPhase2Audio() {
    state.currentAudioPhase = 2;
    const audioFile = getPhase2AudioFile();
    const audioSrc = `./audio/p2/${audioFile}.mp3`;
    const subtitleSrc = `./legends/p2/${audioFile}.vtt`;
    
    playAudio(audioSrc, subtitleSrc, () => {
        // When P2 finishes, show VSL
        showVSL();
    });
}

function getPhase2AudioFile() {
    const gender = state.genderValue === 'masculino' ? 'homem' : 'mulher';
    const civilChar = getCivilStatusChar(state.civilStatusValue);
    
    if (state.desafioValue === 'felicidade') return 'felicidade';
    if (state.desafioValue === 'saude') return 'saude';
    if (state.desafioValue === 'financas') return 'dinheiro';
    if (state.desafioValue === 'amor') {
        if (civilChar === 'c') {
            return gender === 'homem' ? 'h_casado' : 'm_casada';
        } else {
            return gender === 'homem' ? 'h_solteiro' : 'm_solteira';
        }
    }
    return 'dinheiro';
}

function getCivilStatusChar(status) {
    if (status === 'casado' || status === 'namorando' || status === 'noivo') return 'c';
    return 's';
}

function playAudio(src, subtitleSrc, onEnd) {
    const player = document.getElementById('my-player');
    const source = document.getElementById('audio-source');
    
    source.src = src;
    player.load();
    
    // Load subtitles
    loadSubtitles(subtitleSrc);
    
    player.play().catch(() => {});
    
    player.onended = function() {
        if (state.subtitleInterval) {
            clearInterval(state.subtitleInterval);
            state.subtitleInterval = null;
        }
        if (onEnd) onEnd();
    };
    
    state.isPlaying = true;
    updatePlayPauseIcon();
    
    // Start subtitle sync
    startSubtitleSync(player);
}

function togglePlayPause() {
    const player = document.getElementById('my-player');
    if (state.isPlaying) {
        player.pause();
        state.isPlaying = false;
    } else {
        player.play();
        state.isPlaying = true;
    }
    updatePlayPauseIcon();
}

function updatePlayPauseIcon() {
    const icon = document.getElementById('play-pause-icon');
    icon.src = state.isPlaying ? './img/pause.png' : './img/play.png';
}

// ===== SUBTITLES =====
function loadSubtitles(url) {
    state.subtitles = [];
    fetch(url)
        .then(r => r.text())
        .then(text => {
            state.subtitles = parseVTT(text);
        })
        .catch(() => {
            state.subtitles = [];
        });
}

function parseVTT(text) {
    const lines = text.split('\n');
    const cues = [];
    let i = 0;
    
    while (i < lines.length) {
        // Skip WEBVTT header and empty lines
        if (lines[i].trim() === '' || lines[i].trim() === 'WEBVTT' || /^\d+$/.test(lines[i].trim())) {
            i++;
            continue;
        }
        
        // Look for timestamp line
        const timeMatch = lines[i].match(/(\d{2}:\d{2}:\d{2}\.\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}\.\d{3})/);
        if (timeMatch) {
            const start = parseTimestamp(timeMatch[1]);
            const end = parseTimestamp(timeMatch[2]);
            i++;
            let text = '';
            while (i < lines.length && lines[i].trim() !== '') {
                text += (text ? ' ' : '') + lines[i].trim();
                i++;
            }
            cues.push({ start, end, text });
        } else {
            i++;
        }
    }
    return cues;
}

function parseTimestamp(ts) {
    const parts = ts.split(':');
    const hours = parseInt(parts[0]);
    const minutes = parseInt(parts[1]);
    const seconds = parseFloat(parts[2]);
    return hours * 3600 + minutes * 60 + seconds;
}

function startSubtitleSync(player) {
    if (state.subtitleInterval) clearInterval(state.subtitleInterval);
    
    const display = document.getElementById('subtitle-display');
    
    state.subtitleInterval = setInterval(() => {
        const currentTime = player.currentTime;
        let currentCue = null;
        
        for (const cue of state.subtitles) {
            if (currentTime >= cue.start && currentTime <= cue.end) {
                currentCue = cue;
                break;
            }
        }
        
        if (currentCue) {
            display.innerHTML = `<p style="font-size:1.2rem;line-height:1.6;">${currentCue.text}</p>`;
        }
    }, 200);
}

// ===== VSL =====
function showVSL() {
    // Stop background audio
    const audioLoop = document.getElementById('audio-loop');
    audioLoop.pause();
    audioLoop.volume = 0;
    
    // Hide audio bar
    document.getElementById('audio-bar').classList.add('hidden');
    document.getElementById('subtitle-display').innerHTML = '';
    
    // Show VSL
    document.getElementById('vsl-container').classList.remove('hidden');
    
    // Load ConverteAI player
    if (!state.vslLoaded) {
        const script = document.createElement('script');
        script.src = 'https://scripts.converteai.net/0a246cdd-c6bd-48cb-b2bf-d2a8c03c2dd5/players/6914dd1ffcd65c26e0e0d6fa/v4/player.js';
        script.async = true;
        document.head.appendChild(script);
        state.vslLoaded = true;
    }
    
    // Show CTA after delay
    setTimeout(() => {
        document.getElementById('cta-container').classList.remove('hidden');
    }, 30000); // Show CTA after 30 seconds
}

// ===== NUMEROLOGY =====
function calculateNumerology(num) {
    let n = Math.abs(num);
    while (n > 9) {
        n = String(n).split('').reduce((sum, digit) => sum + parseInt(digit), 0);
    }
    return n;
}

// ===== UTILITY =====
function formatYearWithPlus(num) {
    return String(num).split('').join('+');
}
