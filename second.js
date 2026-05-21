const words = [
    "SONGOHAN",
    "BANGCHAN",
    "MOSTRO",
    "SPINOSAURO",
    "GLORIA",
    "PERCYJACKSON",
    "THESIMS",
    "DOCTOR",
    "?"
];

const MAGIC_WORD = "SCOPIAMO?";

const cluesText = [
    "Qual'è il mio personaggio preferito di Dragon Ball?(nome completo attenta)",
    "Puoi sopportare solo 3 uomini nella tua vita, lui è uno di loro",
    "il nome del mostro di Frankenstein",
    "Il mio dinosauro preferito",
    "Mangia un sacco / colei che non sembra fatta",
    "Serie di libri dei miti grechi",
    "Un gioco ottimizzato di merda",
    "... who?",
    "E' solo un punto di domanda molto swag"
];

let magicPositions = [];

let gridInputs = [];
let rowCompleted = new Array(words.length).fill(false);
let magicGlowActive = new Array(MAGIC_WORD.length).fill(false);

const gridContainer = document.getElementById('crosswordGrid');
const cluesList = document.getElementById('cluesList');
const prizeModal = document.getElementById('prizeModal');
const homeBtn = document.getElementById('homeBtn');
const closePrizeBtn = document.getElementById('closePrizeBtn');

function buildMagicMap() {
    magicPositions = [];
    for (let i = 0; i < MAGIC_WORD.length; i++) {
        const targetLetter = MAGIC_WORD[i];
        const rowWord = words[i];
        if (rowWord === "?") {
            magicPositions.push({ row: i, col: 0, letter: targetLetter });
            continue;
        }
        let foundCol = -1;
        for (let c = 0; c < rowWord.length; c++) {
            if (rowWord[c] === targetLetter) {
                foundCol = c;
                break;
            }
        }
        if (foundCol !== -1) {
            magicPositions.push({ row: i, col: foundCol, letter: targetLetter });
        } else {
            magicPositions.push({ row: i, col: 0, letter: targetLetter });
        }
    }
}

function glowMagicCell(index) {
    if (magicGlowActive[index]) return;
    magicGlowActive[index] = true;
    const pos = magicPositions[index];
    const cell = gridInputs[pos.row]?.[pos.col];
    if (cell) {
        const td = cell.parentElement;
        td.classList.add('magic-glow');
    }
}

function checkAllWordsComplete() {
    const allDone = rowCompleted.every(v => v === true);
    if (allDone) {
        for (let i = 0; i < MAGIC_WORD.length; i++) {
            if (!magicGlowActive[i]) glowMagicCell(i);
        }
        prizeModal.style.display = 'flex';
    }
}

function updateClueStatus(row, completed) {
    const clueDiv = cluesList?.children[row];
    if (clueDiv) {
        const statusSpan = clueDiv.querySelector('.clue-status');
        if (statusSpan) {
            statusSpan.innerHTML = completed ? 'CI STA' : 'Marameo';
            statusSpan.style.color = completed ? '#88ff88' : '#ffaa66';
        }
    }
}

function buildClues() {
    cluesList.innerHTML = '';
    for (let i = 0; i < words.length; i++) {
        const clueDiv = document.createElement('div');
        clueDiv.className = 'clue-item';
        clueDiv.innerHTML = `
            <div class="clue-number">${i + 1}</div>
            <div class="clue-text">${cluesText[i]}</div>
            <div class="clue-status">Marameo</div>
        `;
        cluesList.appendChild(clueDiv);
    }
}

function colorRowComplete(row) {
    const word = words[row];
    for (let c = 0; c < word.length; c++) {
        const input = gridInputs[row][c];
        if (input) {
            const td = input.parentElement;
            td.classList.add('completed');
            input.style.backgroundColor = '';
            input.style.color = '#2e7d32';
        }
    }
}

function buildGrid() {
    gridContainer.innerHTML = '';
    const maxLen = Math.max(...words.map(w => w.length));
    const table = document.createElement('table');
    table.className = 'grid-table';

    for (let r = 0; r < words.length; r++) {
        const tr = document.createElement('tr');
        gridInputs[r] = [];
        const word = words[r];
        const wordLen = word.length;

        for (let c = 0; c < maxLen; c++) {
            const td = document.createElement('td');
            td.className = 'grid-cell';

            if (c >= wordLen) {
                td.classList.add('black');
                gridInputs[r][c] = null;
            } else {
                const input = document.createElement('input');
                input.type = 'text';
                input.maxLength = 1;

                if (word === "?") {
                    input.value = MAGIC_WORD[r] || '?';
                    input.readOnly = true;
                    input.style.backgroundColor = '#e8f5e9';
                    input.style.color = '#2e7d32';
                    rowCompleted[r] = true;
                    updateClueStatus(r, true);
                    colorRowComplete(r);
                    const magicIdx = magicPositions.findIndex(p => p.row === r);
                    if (magicIdx !== -1) glowMagicCell(magicIdx);
                    checkAllWordsComplete();
                } else {
                    input.value = '';
                    input.addEventListener('input', (e) => handleInput(e, r, c));
                    input.addEventListener('keydown', (e) => handleKeydown(e, r, c, maxLen));
                }

                td.appendChild(input);
                gridInputs[r][c] = input;
            }
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    gridContainer.appendChild(table);
}

function handleInput(event, row, col) {
    const input = event.target;
    let val = input.value.toUpperCase();
    if (val === '') return;
    val = val.charAt(val.length - 1);
    input.value = val;

    const word = words[row];
    let allCorrect = true;
    for (let c = 0; c < word.length; c++) {
        const inp = gridInputs[row][c];
        if (!inp || inp.value !== word[c]) {
            allCorrect = false;
            break;
        }
    }

    if (allCorrect && !rowCompleted[row]) {
        rowCompleted[row] = true;
        updateClueStatus(row, true);
        colorRowComplete(row);
        const magicIdx = magicPositions.findIndex(p => p.row === row);
        if (magicIdx !== -1 && !magicGlowActive[magicIdx]) {
            glowMagicCell(magicIdx);
        }
        checkAllWordsComplete();
    } else if (!allCorrect && rowCompleted[row]) {
        rowCompleted[row] = false;
        updateClueStatus(row, false);
        for (let c = 0; c < word.length; c++) {
            const inp = gridInputs[row][c];
            if (inp) {
                const td = inp.parentElement;
                td.classList.remove('completed');
                if (inp.value !== word[c]) {
                    inp.style.backgroundColor = '';
                    inp.style.color = '';
                }
            }
        }
    }

    const nextCol = col + 1;
    if (nextCol < words[row].length && gridInputs[row][nextCol]) {
        gridInputs[row][nextCol].focus();
    } else if (row + 1 < words.length && gridInputs[row + 1] && gridInputs[row + 1][0]) {
        gridInputs[row + 1][0].focus();
    }
}

function handleKeydown(event, row, col, maxLen) {
    if (event.key === 'Backspace') {
        const input = event.target;
        if (input.value === '') {
            event.preventDefault();
            if (col - 1 >= 0 && gridInputs[row][col - 1]) {
                gridInputs[row][col - 1].focus();
                gridInputs[row][col - 1].value = '';
                const td = gridInputs[row][col - 1].parentElement;
                td.classList.remove('completed');
                gridInputs[row][col - 1].style.backgroundColor = '';
            } else if (row - 1 >= 0) {
                const lastCol = words[row - 1].length - 1;
                if (gridInputs[row - 1][lastCol]) {
                    gridInputs[row - 1][lastCol].focus();
                    gridInputs[row - 1][lastCol].value = '';
                    const td = gridInputs[row - 1][lastCol].parentElement;
                    td.classList.remove('completed');
                }
            }
        } else {
            input.value = '';
            const td = input.parentElement;
            td.classList.remove('completed');
            input.style.backgroundColor = '';
        }
    }
    if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (col + 1 < words[row].length && gridInputs[row][col + 1]) {
            gridInputs[row][col + 1].focus();
        } else if (row + 1 < words.length && gridInputs[row + 1][0]) {
            gridInputs[row + 1][0].focus();
        }
    }
    if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (col - 1 >= 0 && gridInputs[row][col - 1]) {
            gridInputs[row][col - 1].focus();
        } else if (row - 1 >= 0) {
            const lastCol = words[row - 1].length - 1;
            if (gridInputs[row - 1][lastCol]) {
                gridInputs[row - 1][lastCol].focus();
            }
        }
    }
}

function setupPrize() {
    if (closePrizeBtn) {
        closePrizeBtn.addEventListener('click', () => {
            prizeModal.style.display = 'none';
        });
    }
    prizeModal.addEventListener('click', (e) => {
        if (e.target === prizeModal) prizeModal.style.display = 'none';
    });
}

function setupHome() {
    homeBtn.addEventListener('click', () => {
        window.location.href = 'welcome.html';
    });
}

function init() {
    buildMagicMap();
    buildClues();
    buildGrid();
    setupPrize();
    setupHome();
}

init();