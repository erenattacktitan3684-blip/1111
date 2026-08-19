// chemistryData loaded globally

// State
const state = {
    selectedCation: null,
    selectedAnion: null,
    saltPrepared: false,
    reagentsAdded: [] // array of reagent IDs
};

// DOM Elements
const cationSelect = document.getElementById('cation-select');
const anionSelect = document.getElementById('anion-select');
const saltDisplay = document.getElementById('salt-display');
const createSaltBtn = document.getElementById('create-salt-btn');
const randomSaltBtn = document.getElementById('random-salt-btn');
const addSaltBtn = document.getElementById('add-salt-btn');
const revealSaltBtn = document.getElementById('reveal-salt-btn');
const observationLog = document.getElementById('observation-log');
const reagentGrid = document.getElementById('reagent-grid');

// Visual Elements
const tubeLiquid = document.getElementById('tube-liquid');
const tubePrecipitate = document.getElementById('tube-precipitate');
const solidSalt = document.getElementById('solid-salt');
const bubblesEffect = document.getElementById('bubbles-effect');
const fumesEffect = document.getElementById('fumes-effect');
const washBtn = document.getElementById('wash-tube-btn');

let saltVolume = 0;

// Initialization
function init() {
    // Populate dropdowns
    chemistryData.cations.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = `${c.name} (${c.formula})`;
        cationSelect.appendChild(opt);
    });

    chemistryData.anions.forEach(a => {
        const opt = document.createElement('option');
        opt.value = a.id;
        opt.textContent = `${a.name} (${a.formula})`;
        anionSelect.appendChild(opt);
    });

    // Populate Reagents
    chemistryData.reagents.forEach(r => {
        const btn = document.createElement('button');
        btn.className = 'reagent-btn';
        btn.textContent = r.name;
        btn.onclick = () => handleAddReagent(r);
        reagentGrid.appendChild(btn);
    });

    // Event Listeners
    cationSelect.addEventListener('change', checkSaltReady);
    anionSelect.addEventListener('change', checkSaltReady);
    createSaltBtn.addEventListener('click', prepareSalt);
    randomSaltBtn.addEventListener('click', generateRandomSalt);
    addSaltBtn.addEventListener('click', addSaltToTube);
    revealSaltBtn.addEventListener('click', revealSalt);
    washBtn.addEventListener('click', washTube);
}

function checkSaltReady() {
    if (cationSelect.value && anionSelect.value) {
        createSaltBtn.disabled = false;
    }
}

function prepareSalt() {
    const cId = cationSelect.value;
    const aId = anionSelect.value;
    
    const cation = chemistryData.cations.find(c => c.id === cId);
    const anion = chemistryData.anions.find(a => a.id === aId);
    
    state.selectedCation = cation;
    state.selectedAnion = anion;
    state.saltPrepared = true;
    addSaltBtn.disabled = false;
    revealSaltBtn.style.display = 'none';
    
    saltDisplay.textContent = `${cation.formula} + ${anion.formula}`;
    
    logObservation(`Locked selection: ${cation.name} ${anion.name}. Click 'Add Salt to Tube' to add the salt.`, 'success');
    washTube();
}

function generateRandomSalt() {
    const randomCation = chemistryData.cations[Math.floor(Math.random() * chemistryData.cations.length)];
    const randomAnion = chemistryData.anions[Math.floor(Math.random() * chemistryData.anions.length)];
    
    state.selectedCation = randomCation;
    state.selectedAnion = randomAnion;
    state.saltPrepared = true;
    
    cationSelect.value = "";
    anionSelect.value = "";
    createSaltBtn.disabled = true;
    addSaltBtn.disabled = false;
    revealSaltBtn.style.display = 'block';
    
    saltDisplay.textContent = "Mystery Salt (?)";
    logObservation("Generated a Mystery Salt! Perform tests to identify it.", "success");
    washTube();
}

function revealSalt() {
    if (state.selectedCation && state.selectedAnion) {
        saltDisplay.textContent = `${state.selectedCation.formula} + ${state.selectedAnion.formula}`;
        logObservation(`Mystery Salt revealed: ${state.selectedCation.name} ${state.selectedAnion.name}`, "default");
        revealSaltBtn.style.display = 'none';
    }
}

function addSaltToTube() {
    if (saltVolume < 40) {
        saltVolume += 10;
        solidSalt.style.height = `${saltVolume}%`;
        logObservation(`Added solid ${state.selectedCation.name} ${state.selectedAnion.name} salt to the test tube.`, 'default');
    } else {
        logObservation("The test tube already has a lot of salt. Extra salt settled at the bottom.", "default");
    }
}

function handleAddReagent(reagent) {
    if (!state.saltPrepared) {
        logObservation("Please prepare a salt first!", "default");
        return;
    }

    state.reagentsAdded.push(reagent.id);
    logObservation(`Added ${reagent.name}...`, 'default');

    // Default liquid visualization if it's a liquid
    if (reagent.type === 'liquid') {
        let currentHeight = parseFloat(tubeLiquid.style.height || '0');
        if (currentHeight < 80) {
            tubeLiquid.style.height = `${currentHeight + 20}%`;
        }
        if (tubeLiquid.style.backgroundColor === '' || tubeLiquid.style.backgroundColor === 'transparent') {
            tubeLiquid.style.backgroundColor = 'rgba(200, 240, 255, 0.4)'; // water-like
        }
    }

    if (reagent.id === 'water_cold' || reagent.id === 'water_hot') {
        if (saltVolume > 0) {
            saltVolume = Math.max(0, saltVolume - 20);
            solidSalt.style.height = `${saltVolume}%`;
            if (saltVolume > 0) {
                logObservation("Salt partially dissolved. Extra salt remains settled at the bottom.", "default");
            } else {
                logObservation("Salt completely dissolved into the solution.", "default");
            }
        }
    }

    checkReactions();
}

function checkReactions() {
    const anionRules = chemistryData.reactions.anions[state.selectedAnion.id] || {};
    const cationRules = chemistryData.reactions.cations[state.selectedCation.id] || {};

    let reactionFound = false;

    // Check Anion
    for (const [reagentId, rule] of Object.entries(anionRules)) {
        if (state.reagentsAdded.includes(reagentId)) {
            if (checkRequirements(rule.require)) {
                applyReaction(rule);
                reactionFound = true;
            }
        }
    }

    // Check Cation
    for (const [reagentId, rule] of Object.entries(cationRules)) {
        if (state.reagentsAdded.includes(reagentId)) {
            if (checkRequirements(rule.require)) {
                applyReaction(rule);
                reactionFound = true;
            }
        }
    }

    if (!reactionFound) {
        // No reaction triggered
        setTimeout(() => {
            resetEffects(false); // keep liquid, remove gases
        }, 3000);
    }
}

function checkRequirements(requirements) {
    if (!requirements || requirements.length === 0) return true;
    return requirements.every(req => state.reagentsAdded.includes(req));
}

function applyReaction(rule) {
    logObservation(rule.message, 'success');
    
    if (rule.effect === 'precipitate') {
        createPrecipitateParticles(rule.color);
        setTimeout(() => {
            tubePrecipitate.style.height = '30%';
            tubePrecipitate.style.backgroundColor = rule.color;
        }, 800);
    } 
    else if (rule.effect === 'bubbles') {
        bubblesEffect.style.display = 'block';
        createBubbles();
        setTimeout(() => { bubblesEffect.style.display = 'none'; bubblesEffect.innerHTML = ''; }, 4000);
    }
    else if (rule.effect === 'fumes') {
        fumesEffect.style.display = 'block';
        fumesEffect.style.setProperty('--fume-color', rule.color);
        createFumes();
        setTimeout(() => { fumesEffect.style.display = 'none'; fumesEffect.innerHTML = ''; }, 5000);
    }
}

function createBubbles() {
    bubblesEffect.innerHTML = '';
    for(let i=0; i<15; i++) {
        const b = document.createElement('div');
        b.className = 'bubble';
        b.style.left = `${Math.random() * 100}%`;
        b.style.width = `${Math.random() * 10 + 5}px`;
        b.style.height = b.style.width;
        b.style.animationDelay = `${Math.random() * 1}s`;
        bubblesEffect.appendChild(b);
    }
}

function createFumes() {
    fumesEffect.innerHTML = '';
    for(let i=0; i<3; i++) {
        const f = document.createElement('div');
        f.className = 'fume-cloud';
        f.style.animationDelay = `${i * 1}s`;
        fumesEffect.appendChild(f);
    }
}

function createPrecipitateParticles(color) {
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'precipitate-particle';
        p.style.setProperty('--ppt-color', color);
        p.style.left = `${Math.random() * 80 + 10}%`;
        p.style.width = `${Math.random() * 6 + 4}px`;
        p.style.height = p.style.width;
        p.style.animationDelay = `${Math.random() * 1}s`;
        document.getElementById('test-tube').appendChild(p);
        setTimeout(() => p.remove(), 2500);
    }
}

function washTube() {
    state.reagentsAdded = [];
    saltVolume = 0;
    solidSalt.style.height = '0%';
    tubeLiquid.style.height = '0%';
    tubeLiquid.style.backgroundColor = 'transparent';
    tubePrecipitate.style.height = '0%';
    tubePrecipitate.style.backgroundColor = 'transparent';
    resetEffects(true);
    logObservation("Washed test tube.", "default");
}

function resetEffects(full = false) {
    bubblesEffect.style.display = 'none';
    bubblesEffect.innerHTML = '';
    fumesEffect.style.display = 'none';
    fumesEffect.innerHTML = '';
}

function logObservation(text, type) {
    const li = document.createElement('li');
    li.className = `log-item ${type}`;
    li.textContent = text;
    observationLog.prepend(li); // add to top
}

// Start
init();
