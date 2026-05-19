const soundsData = [
    { id: 'kick', name: 'Kick', key: 'a', url: 'https://raw.githubusercontent.com/wesbos/JavaScript30/master/01%20-%20JavaScript%20Drum%20Kit/sounds/kick.wav' },
    { id: 'snare', name: 'Snare', key: 's', url: 'https://raw.githubusercontent.com/wesbos/JavaScript30/master/01%20-%20JavaScript%20Drum%20Kit/sounds/snare.wav' },
    { id: 'hihat', name: 'Hi-Hat (C)', key: 'd', url: 'https://raw.githubusercontent.com/wesbos/JavaScript30/master/01%20-%20JavaScript%20Drum%20Kit/sounds/hihat.wav' },
    { id: 'openhat', name: 'Hi-Hat (O)', key: 'f', url: 'https://raw.githubusercontent.com/wesbos/JavaScript30/master/01%20-%20JavaScript%20Drum%20Kit/sounds/openhat.wav' },
    { id: 'tom', name: 'Tom', key: 'g', url: 'https://raw.githubusercontent.com/wesbos/JavaScript30/master/01%20-%20JavaScript%20Drum%20Kit/sounds/tom.wav' },
    { id: 'ride', name: 'Ride', key: 'h', url: 'https://raw.githubusercontent.com/wesbos/JavaScript30/master/01%20-%20JavaScript%20Drum%20Kit/sounds/ride.wav' },
    { id: 'crash', name: 'Crash', key: 'j', url: 'https://raw.githubusercontent.com/wesbos/JavaScript30/master/01%20-%20JavaScript%20Drum%20Kit/sounds/crash.wav' }
];

const MAX_SEQUENCE_LENGTH = soundsData.length * 2;
let isPlayingSequence = false;
let currentActiveKey = null; // Prevents multiple simultaneous key presses
let soundElementsMap = {}; // Maps key to DOM elements and audio object

// --- Helper Functions ---
function createElement(tag, className = '', textContent = '') {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (textContent) el.textContent = textContent;
    return el;
}

// --- App Initialization ---
function initApp() {
    const appContainer = createElement('div', '', '');
    appContainer.id = 'app-container';

    const title = createElement('h1', '', 'Virtual Drum Kit');
    appContainer.appendChild(title);

    // Sequence Controls
    const sequenceContainer = createElement('div', 'sequence-container');
    const sequenceInput = createElement('input', 'sequence-input');
    sequenceInput.type = 'text';
    sequenceInput.placeholder = 'Type sequence (e.g. ASDFG)';
    sequenceInput.maxLength = MAX_SEQUENCE_LENGTH;
    
    const playBtn = createElement('button', 'play-btn', 'PLAY');
    
    sequenceContainer.appendChild(sequenceInput);
    sequenceContainer.appendChild(playBtn);
    appContainer.appendChild(sequenceContainer);

    // Pads Grid
    const padsGrid = createElement('div', 'pads-grid');
    appContainer.appendChild(padsGrid);

    // Edit Modal
    const editOverlay = createElement('div', 'edit-overlay');
    const editModal = createElement('div', 'edit-modal');
    const editLabel = createElement('p', '', 'Press new English key & hit Enter');
    const editInput = createElement('input', 'edit-input');
    editInput.maxLength = 1;
    const errorMsg = createElement('div', 'error-msg');
    
    editModal.appendChild(editLabel);
    editModal.appendChild(editInput);
    editModal.appendChild(errorMsg);
    editOverlay.appendChild(editModal);
    appContainer.appendChild(editOverlay);

    document.body.appendChild(appContainer);

    // Build Pads
    soundsData.forEach(sound => {
        const padWrapper = createElement('div', 'pad-wrapper');
        
        const pad = createElement('div', 'pad');
        pad.dataset.key = sound.key;
        
        const padKey = createElement('div', 'pad-key', sound.key);
        const padName = createElement('div', 'pad-name', sound.name);
        
        pad.appendChild(padKey);
        pad.appendChild(padName);

        const editBtn = createElement('button', 'edit-btn', '✎');
        editBtn.title = "Edit Key";

        padWrapper.appendChild(pad);
        padWrapper.appendChild(editBtn);
        padsGrid.appendChild(padWrapper);

        // Preload audio
        const audio = new Audio(sound.url);
        
        soundElementsMap[sound.key] = {
            id: sound.id,
            padEl: pad,
            keyEl: padKey,
            audio: audio
        };
// --- Pad Event Listeners (Mouse) ---
        pad.addEventListener('mousedown', () => triggerSound(sound.key));
        pad.addEventListener('mouseup', () => releaseSound(sound.key));
        pad.addEventListener('mouseleave', () => releaseSound(sound.key));

        // --- Edit Event Listener ---
        editBtn.addEventListener('click', () => openEditModal(sound.key));
    });

    // --- Sequence Event Listeners ---
    sequenceInput.addEventListener('input', (e) => {
        const validKeys = Object.keys(soundElementsMap).join('');
        const regex = new RegExp([^${validKeys}], 'gi');
        // Remove invalid characters
        e.target.value = e.target.value.replace(regex, '');
    });

    playBtn.addEventListener('click', async () => {
        if (sequenceInput.value.trim() === '') return;
        
        isPlayingSequence = true;
        sequenceInput.disabled = true;
        playBtn.disabled = true;

        const sequence = sequenceInput.value.toLowerCase().split('');
        
        for (let i = 0; i < sequence.length; i++) {
            const char = sequence[i];
            if (soundElementsMap[char]) {
                playAudio(char);
                soundElementsMap[char].padEl.classList.add('active');
                await delay(400); // Constant delay to prevent overlap
                soundElementsMap[char].padEl.classList.remove('active');
            }
        }

        isPlayingSequence = false;
        sequenceInput.disabled = false;
        playBtn.disabled = false;
    });

    // --- Keyboard Event Listeners ---
    document.addEventListener('keydown', (e) => {
        if (isPlayingSequence) return;
        if (e.repeat) return; // Prevent holding down repetition
        
        // Check if editing mode is active
        if (editOverlay.classList.contains('visible')) return;
        // Ignore if typing in sequence input
        if (document.activeElement === sequenceInput) return;

        // Parse key layout independently (use event.code)
        const match = e.code.match(/^Key([A-Z])$/);
        if (match) {
            const letter = match[1].toLowerCase();
            if (soundElementsMap[letter]) {
                if (currentActiveKey !== null && currentActiveKey !== letter) return; // Prevent multiple
                currentActiveKey = letter;
                triggerSound(letter);
            }
        }
    });

    document.addEventListener('keyup', (e) => {
        const match = e.code.match(/^Key([A-Z])$/);
        if (match) {
            const letter = match[1].toLowerCase();
            if (soundElementsMap[letter]) {
                if (currentActiveKey === letter) {
                    currentActiveKey = null;
                }
                releaseSound(letter);
            }
        }
    });

    // --- Edit Logic ---
    let keyBeingEdited = null;

    function openEditModal(currentKey) {
        if (isPlayingSequence) return;
        keyBeingEdited = currentKey;
        editInput.value = currentKey;
        errorMsg.textContent = '';
        editOverlay.classList.add('visible');
        editInput.focus();
    }

    editInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const newKey = editInput.value.toLowerCase();
            
            // Validation
            if (!/^[a-z]$/.test(newKey)) {
                errorMsg.textContent = 'Please enter an English letter (A-Z).';
                return;
            }
            if (newKey !== keyBeingEdited && soundElementsMap[newKey]) {
                errorMsg.textContent = 'Key already assigned to another sound!';
                return;
            }

            // Apply changes
            if (newKey !== keyBeingEdited) {
                const soundData = soundElementsMap[keyBeingEdited];
                delete soundElementsMap[keyBeingEdited];
                
                soundElementsMap[newKey] = soundData;
                soundData.padEl.dataset.key = newKey;
                soundData.keyEl.textContent = newKey;
            }
editOverlay.classList.remove('visible');
            keyBeingEdited = null;
            
            // Clean up sequence input to remove keys that no longer exist
            sequenceInput.value = '';
        }
    });
}

// --- Sound Engine ---
function playAudio(key) {
    const audioObj = soundElementsMap[key].audio;
    audioObj.currentTime = 0; // Rewind to start for immediate replay
    audioObj.play().catch(e => console.log('Audio playback prevented by browser policy'));
}

function triggerSound(key) {
    if (isPlayingSequence) return;
    const pad = soundElementsMap[key].padEl;
    pad.classList.add('active');
    playAudio(key);
}

function releaseSound(key) {
    if (isPlayingSequence) return;
    const pad = soundElementsMap[key].padEl;
    pad.classList.remove('active');
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Initialize
document.addEventListener('DOMContentLoaded', initApp);