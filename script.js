const introPanel = document.getElementById('introPanel');
const phaseOnePanel = document.getElementById('phaseOnePanel');
const phaseTwoPanel = document.getElementById('phaseTwoPanel');
const successPanel = document.getElementById('successPanel');
const wordIntroPanel = document.getElementById('wordIntroPanel');
const wordSearchPanel = document.getElementById('wordSearchPanel');
const finalPhrasePanel = document.getElementById('finalPhrasePanel');
const riddleIntroPanel = document.getElementById('riddleIntroPanel');
const riddlePanel = document.getElementById('riddlePanel');
const riddleCheckpointPanel = document.getElementById('riddleCheckpointPanel');
const riddleFinalPanel = document.getElementById('riddleFinalPanel');
const countdownPanel = document.getElementById('countdownPanel');

const startBtn = document.getElementById('startBtn');
const toPhaseTwoBtn = document.getElementById('toPhaseTwoBtn');
const checkAnswerBtn = document.getElementById('checkAnswerBtn');
const toWordIntroBtn = document.getElementById('toWordIntroBtn');
const startWordSearchBtn = document.getElementById('startWordSearchBtn');
const toRiddleIntroBtn = document.getElementById('toRiddleIntroBtn');
const playAudioBtn = document.getElementById('playAudioBtn');
const startRiddlesBtn = document.getElementById('startRiddlesBtn');
const submitRiddleBtn = document.getElementById('submitRiddleBtn');
const nextRiddleBtn = document.getElementById('nextRiddleBtn');
const showWishBtn = document.getElementById('showWishBtn');
const toCountdownBtn = document.getElementById('toCountdownBtn');
const restartAllBtn = document.getElementById('restartAllBtn');
const restartFromEndBtn = document.getElementById('restartFromEndBtn');

const answerInput = document.getElementById('answerInput');
const feedbackText = document.getElementById('feedbackText');
const attemptsText = document.getElementById('attemptsText');

const wordGrid = document.getElementById('wordGrid');
const wordList = document.getElementById('wordList');
const wordProgress = document.getElementById('wordProgress');
const wordFeedback = document.getElementById('wordFeedback');

const tensionAudio = document.getElementById('tensionAudio');
const riddleNumber = document.getElementById('riddleNumber');
const riddleQuestion = document.getElementById('riddleQuestion');
const riddleInput = document.getElementById('riddleInput');
const riddleFeedback = document.getElementById('riddleFeedback');
const riddleAttempts = document.getElementById('riddleAttempts');
const riddleHint = document.getElementById('riddleHint');
const checkpointTitle = document.getElementById('checkpointTitle');
const checkpointText = document.getElementById('checkpointText');
const wishInput = document.getElementById('wishInput');
const wishResult = document.getElementById('wishResult');
const wishPreview = document.getElementById('wishPreview');
const correctCountText = document.getElementById('correctCountText');
const allowedWishCountText = document.getElementById('allowedWishCountText');
const countHours = document.getElementById('countHours');
const countMinutes = document.getElementById('countMinutes');
const countSeconds = document.getElementById('countSeconds');
const countdownStatus = document.getElementById('countdownStatus');

let attempts = 0;
let wordSearchReady = false;
let selectedStart = null;
let selectedEnd = null;
let audioStarted = false;
let currentRiddleIndex = 0;
let currentRiddleAttempts = 0;
let checkpointNextAction = null;
let riddlesCorrect = 0;
let countdownInterval = null;

const validAnswers = [
  '23/10/24',
  '23-10-24',
  '231024',
  '23.10.24',
  '23 10 24'
];

const panels = [
  introPanel,
  phaseOnePanel,
  phaseTwoPanel,
  successPanel,
  wordIntroPanel,
  wordSearchPanel,
  finalPhrasePanel,
  riddleIntroPanel,
  riddlePanel,
  riddleCheckpointPanel,
  riddleFinalPanel,
  countdownPanel
];

const riddles = [
  {
    question: 'O que é o que é, peludo por fora mas azedinho por dentro?',
    answers: ['bruce', 'brucinho'],
    hint: 'azedinho na boca'
  },
  {
    question: 'O que é o que é, tem a doçura de um pudim mas o coice de um cavalo!!',
    answers: ['eu', 'julia', 'seu amor', 'sua princesa'],
    hint: ''
  },
  {
    question: 'O que é o que é, quando te vê já te quer!!',
    answers: ['o mendoin', 'mendoin', 'seu pirulito'],
    hint: 'temos um nome para ele'
  },
  {
    question: 'O que é o que é, cada dia que passa ele cresce mais!',
    answers: ['nosso amor', 'seu amor', 'meu amor'],
    hint: 'não é minha barriga, é um sentimento'
  },
  {
    question: 'O que é o que é, mais difícil que ganhar na mega-sena, mas quando ganho é a sensação mais gostosa do mundo!!!',
    answers: ['meu cool', 'comer meu cool', 'cool'],
    hint: 'não escrevemos a palavra, mandamos um emoji'
  }
];

function normalizeAnswer(value) {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function showPanel(panelToShow) {
  panels.forEach(panel => panel.classList.remove('active'));
  panelToShow.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setFeedback(message = '', type = '') {
  feedbackText.textContent = message;
  feedbackText.classList.remove('error', 'success');
  if (type) feedbackText.classList.add(type);
}

async function tryStartAudio() {
  if (audioStarted) return;
  try {
    tensionAudio.volume = 0.35;
    await tensionAudio.play();
    audioStarted = true;
    playAudioBtn.textContent = 'Música ativada';
  } catch (error) {
    playAudioBtn.textContent = 'Tocar música';
  }
}

startBtn.addEventListener('click', () => {
  showPanel(phaseOnePanel);
});

toPhaseTwoBtn.addEventListener('click', () => {
  showPanel(phaseTwoPanel);
  setTimeout(() => answerInput.focus(), 250);
});

function handleCheckAnswer() {
  const userAnswer = normalizeAnswer(answerInput.value);
  attempts += 1;
  attemptsText.textContent = `Tentativas: ${attempts}`;

  if (validAnswers.includes(userAnswer)) {
    setFeedback('Você lembrou direitinho…', 'success');
    setTimeout(() => {
      showPanel(successPanel);
      answerInput.value = '';
      setFeedback('');
    }, 700);
    return;
  }

  const hintMessage = attempts === 1
    ? 'Nem todo número serve. Só alguns se encaixam.'
    : attempts === 2
      ? 'Ignora o excesso e presta atenção nos fragmentos que fazem sentido juntos.'
      : 'Quando os certos se encostam, eles viram uma data.';

  setFeedback(hintMessage, 'error');
}

checkAnswerBtn.addEventListener('click', handleCheckAnswer);

answerInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    handleCheckAnswer();
  }
});

toWordIntroBtn.addEventListener('click', () => {
  showPanel(wordIntroPanel);
});

startWordSearchBtn.addEventListener('click', () => {
  showPanel(wordSearchPanel);
  if (!wordSearchReady) {
    setupWordSearch();
    wordSearchReady = true;
  }
});

toRiddleIntroBtn.addEventListener('click', async () => {
  showPanel(riddleIntroPanel);
  await tryStartAudio();
});

playAudioBtn.addEventListener('click', async () => {
  await tryStartAudio();
});

startRiddlesBtn.addEventListener('click', async () => {
  await tryStartAudio();
  currentRiddleIndex = 0;
  riddlesCorrect = 0;
  loadRiddle();
  showPanel(riddlePanel);
  setTimeout(() => riddleInput.focus(), 250);
});

submitRiddleBtn.addEventListener('click', handleRiddleSubmit);
riddleInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    handleRiddleSubmit();
  }
});

nextRiddleBtn.addEventListener('click', () => {
  if (typeof checkpointNextAction === 'function') checkpointNextAction();
});

showWishBtn.addEventListener('click', () => {
  const text = wishInput.value.trim();
  wishResult.classList.remove('hidden');
  toCountdownBtn.classList.remove('hidden');
  if (!text) {
    wishPreview.textContent = 'Escreve alguma coisa antes de revelar.';
    return;
  }
  wishPreview.textContent = text;
});

toCountdownBtn.addEventListener('click', () => {
  showPanel(countdownPanel);
  startCountdown();
});

restartAllBtn.addEventListener('click', resetEverything);
restartFromEndBtn.addEventListener('click', resetEverything);

/* ===== Word Search ===== */
const rows = 12;
const cols = 12;
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const words = [
  { label: 'EU', word: 'EU', row: 0, col: 10, dr: 0, dc: 1 },
  { label: 'ESTOU', word: 'ESTOU', row: 0, col: 1, dr: 0, dc: 1 },
  { label: 'PLANEJANDO', word: 'PLANEJANDO', row: 1, col: 0, dr: 0, dc: 1 },
  { label: 'NESSA', word: 'NESSA', row: 2, col: 0, dr: 1, dc: 0 },
  { label: 'TUDO', word: 'TUDO', row: 3, col: 3, dr: 0, dc: 1 },
  { label: 'VOCE', word: 'VOCE', row: 4, col: 7, dr: 0, dc: 1 },
  { label: 'PODE', word: 'PODE', row: 5, col: 10, dr: 1, dc: 0 },
  { label: 'AJUDAR', word: 'AJUDAR', row: 6, col: 2, dr: 0, dc: 1 },
  { label: 'MAS', word: 'MAS', row: 7, col: 5, dr: 0, dc: 1 },
  { label: 'ME', word: 'ME', row: 8, col: 0, dr: 0, dc: 1 }
];

let gridLetters = [];
let foundWords = new Set();

function randomLetter() {
  return alphabet[Math.floor(Math.random() * alphabet.length)];
}

function buildLetterMatrix() {
  gridLetters = Array.from({ length: rows }, () => Array.from({ length: cols }, () => randomLetter()));
  words.forEach(item => {
    for (let i = 0; i < item.word.length; i += 1) {
      const r = item.row + item.dr * i;
      const c = item.col + item.dc * i;
      gridLetters[r][c] = item.word[i];
    }
  });
}

function createWordList() {
  wordList.innerHTML = '';
  words.forEach(item => {
    const div = document.createElement('div');
    div.className = 'word-item';
    div.dataset.word = item.word;
    div.textContent = item.label;
    wordList.appendChild(div);
  });
  updateWordProgress();
}

function createGrid() {
  wordGrid.innerHTML = '';
  gridLetters.forEach((rowLetters, rowIndex) => {
    rowLetters.forEach((letter, colIndex) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'grid-cell';
      button.textContent = letter;
      button.dataset.row = rowIndex;
      button.dataset.col = colIndex;
      button.addEventListener('click', () => handleCellClick(button));
      wordGrid.appendChild(button);
    });
  });
}

function setupWordSearch() {
  buildLetterMatrix();
  createWordList();
  createGrid();
  setWordFeedback('Selecione a primeira e a última letra de uma palavra.', '');
}

function resetWordSearch() {
  wordSearchReady = false;
  selectedStart = null;
  selectedEnd = null;
  foundWords = new Set();
  if (wordGrid) wordGrid.innerHTML = '';
  if (wordList) wordList.innerHTML = '';
  if (wordProgress) wordProgress.textContent = '0 de 10 encontradas';
  if (wordFeedback) {
    wordFeedback.textContent = '';
    wordFeedback.classList.remove('error', 'success');
  }
}

function setWordFeedback(message = '', type = '') {
  wordFeedback.textContent = message;
  wordFeedback.classList.remove('error', 'success');
  if (type) wordFeedback.classList.add(type);
}

function clearTempSelection() {
  document.querySelectorAll('.grid-cell.selected').forEach(cell => {
    if (!cell.classList.contains('found')) {
      cell.classList.remove('selected');
    }
  });
}

function handleCellClick(button) {
  if (button.classList.contains('found')) return;

  if (!selectedStart) {
    clearTempSelection();
    selectedStart = button;
    button.classList.add('selected');
    setWordFeedback('Agora escolha a última letra da palavra.', '');
    return;
  }

  if (selectedStart === button) {
    button.classList.remove('selected');
    selectedStart = null;
    setWordFeedback('Selecione a primeira e a última letra de uma palavra.', '');
    return;
  }

  selectedEnd = button;
  button.classList.add('selected');
  evaluateSelection();
}

function getLineCells(startCell, endCell) {
  const startRow = Number(startCell.dataset.row);
  const startCol = Number(startCell.dataset.col);
  const endRow = Number(endCell.dataset.row);
  const endCol = Number(endCell.dataset.col);

  const rowDiff = endRow - startRow;
  const colDiff = endCol - startCol;
  const stepRow = Math.sign(rowDiff);
  const stepCol = Math.sign(colDiff);

  const isStraight = rowDiff === 0 || colDiff === 0 || Math.abs(rowDiff) === Math.abs(colDiff);
  if (!isStraight) return [];

  const length = Math.max(Math.abs(rowDiff), Math.abs(colDiff)) + 1;
  const cells = [];

  for (let i = 0; i < length; i += 1) {
    const r = startRow + stepRow * i;
    const c = startCol + stepCol * i;
    const cell = document.querySelector(`.grid-cell[data-row="${r}"][data-col="${c}"]`);
    if (cell) cells.push(cell);
  }

  return cells;
}

function getPlacedWordCells(item) {
  const coords = [];
  for (let i = 0; i < item.word.length; i += 1) {
    coords.push({ row: item.row + item.dr * i, col: item.col + item.dc * i });
  }
  return coords;
}

function coordsMatch(coordsA, coordsB) {
  if (coordsA.length !== coordsB.length) return false;
  return coordsA.every((coord, index) => coord.row === coordsB[index].row && coord.col === coordsB[index].col);
}

function evaluateSelection() {
  const lineCells = getLineCells(selectedStart, selectedEnd);
  const coords = lineCells.map(cell => ({ row: Number(cell.dataset.row), col: Number(cell.dataset.col) }));
  const reversed = [...coords].reverse();

  const matchedWord = words.find(item => {
    if (foundWords.has(item.word)) return false;
    const placed = getPlacedWordCells(item);
    return coordsMatch(coords, placed) || coordsMatch(reversed, placed);
  });

  if (!matchedWord) {
    setWordFeedback('Essa sequência não revelou uma das palavras certas. Tenta outra combinação.', 'error');
    clearTempSelection();
    selectedStart = null;
    selectedEnd = null;
    return;
  }

  lineCells.forEach(cell => {
    cell.classList.remove('selected');
    cell.classList.add('found');
  });

  foundWords.add(matchedWord.word);
  const itemElement = document.querySelector(`.word-item[data-word="${matchedWord.word}"]`);
  if (itemElement) itemElement.classList.add('found');
  updateWordProgress();

  if (foundWords.size === words.length) {
    setWordFeedback('Agora sim… a frase inteira apareceu.', 'success');
    setTimeout(() => showPanel(finalPhrasePanel), 900);
  } else {
    setWordFeedback(`Você encontrou: ${matchedWord.label}. Continua…`, 'success');
  }

  selectedStart = null;
  selectedEnd = null;
}

function updateWordProgress() {
  wordProgress.textContent = `${foundWords.size} de ${words.length} encontradas`;
}

/* ===== Riddles ===== */
function loadRiddle() {
  const riddle = riddles[currentRiddleIndex];
  currentRiddleAttempts = 0;
  riddleNumber.textContent = String(currentRiddleIndex + 1);
  riddleQuestion.textContent = riddle.question;
  riddleInput.value = '';
  riddleFeedback.textContent = '';
  riddleFeedback.classList.remove('error', 'success');
  riddleAttempts.textContent = 'Tentativas restantes: 4';
  riddleHint.textContent = '';
  riddleHint.classList.add('hidden');
}

function setRiddleFeedback(message = '', type = '') {
  riddleFeedback.textContent = message;
  riddleFeedback.classList.remove('error', 'success');
  if (type) riddleFeedback.classList.add(type);
}

function showCheckpoint(passed, message) {
  checkpointTitle.textContent = passed ? 'Você passou.' : 'Essa escapou.';
  checkpointText.innerHTML = `${message}<br><br><strong>Tire um print dessa tela e me envie antes de continuar.</strong>`;
  checkpointNextAction = () => {
    if (currentRiddleIndex < riddles.length - 1) {
      currentRiddleIndex += 1;
      loadRiddle();
      showPanel(riddlePanel);
      setTimeout(() => riddleInput.focus(), 250);
    } else {
      updateWishAllowance();
      showPanel(riddleFinalPanel);
      setTimeout(() => wishInput.focus(), 250);
    }
  };
  showPanel(riddleCheckpointPanel);
}

function handleRiddleSubmit() {
  const riddle = riddles[currentRiddleIndex];
  const guess = normalizeAnswer(riddleInput.value);
  currentRiddleAttempts += 1;
  const remaining = Math.max(0, 4 - currentRiddleAttempts);
  riddleAttempts.textContent = `Tentativas restantes: ${remaining}`;

  if (riddle.answers.map(normalizeAnswer).includes(guess)) {
    setRiddleFeedback('Acertou. Agora respira e continua.', 'success');
    setTimeout(() => {
      riddlesCorrect += 1;
      showCheckpoint(true, `Você acertou a charada ${currentRiddleIndex + 1}.`);
    }, 600);
    return;
  }

  if (currentRiddleAttempts >= 3 && riddle.hint) {
    riddleHint.textContent = `Dica: ${riddle.hint}`;
    riddleHint.classList.remove('hidden');
  }

  if (currentRiddleAttempts >= 4) {
    setRiddleFeedback('O tempo dessa acabou. Vamos para a próxima.', 'error');
    setTimeout(() => {
      showCheckpoint(false, `Você usou todas as tentativas da charada ${currentRiddleIndex + 1}.`);
    }, 700);
    return;
  }

  setRiddleFeedback('Ainda não foi dessa vez.', 'error');
}

function updateWishAllowance() {
  if (correctCountText) correctCountText.textContent = String(riddlesCorrect);
  if (allowedWishCountText) allowedWishCountText.textContent = String(riddlesCorrect);
}

function getTomorrowAtNine() {
  const now = new Date();
  const target = new Date(now);
  target.setDate(now.getDate() + 1);
  target.setHours(21, 0, 0, 0);
  return target;
}

function startCountdown() {
  if (countdownInterval) clearInterval(countdownInterval);

  const tick = () => {
    const now = new Date();
    const target = getTomorrowAtNine();
    const diff = target - now;

    if (diff <= 0) {
      countHours.textContent = '00';
      countMinutes.textContent = '00';
      countSeconds.textContent = '00';
      countdownStatus.textContent = 'Chegou a hora. O próximo enigma já pode começar.';
      clearInterval(countdownInterval);
      countdownInterval = null;
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    countHours.textContent = String(hours).padStart(2, '0');
    countMinutes.textContent = String(minutes).padStart(2, '0');
    countSeconds.textContent = String(seconds).padStart(2, '0');
    countdownStatus.textContent = 'Hoje foi uma amostra do que está por vir. Amanhã, às 21:00, o grande enigma começa.';
  };

  tick();
  countdownInterval = setInterval(tick, 1000);
}

function resetEverything() {
  attempts = 0;
  attemptsText.textContent = 'Tentativas: 0';
  answerInput.value = '';
  setFeedback('');
  resetWordSearch();

  currentRiddleIndex = 0;
  currentRiddleAttempts = 0;
  riddlesCorrect = 0;
  riddleInput.value = '';
  setRiddleFeedback('');
  riddleAttempts.textContent = 'Tentativas restantes: 4';
  riddleHint.textContent = '';
  riddleHint.classList.add('hidden');
  wishInput.value = '';
  wishResult.classList.add('hidden');
  wishPreview.textContent = '';

  if (!tensionAudio.paused) {
    tensionAudio.pause();
    tensionAudio.currentTime = 0;
  }
  audioStarted = false;
  playAudioBtn.textContent = 'Ativar música de tensão';
  checkpointNextAction = null;
  showPanel(introPanel);
}
