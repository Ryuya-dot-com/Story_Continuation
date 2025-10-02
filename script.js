// =====================
// Dataset: Target word lists (counterbalanced)
// =====================
const WORD_LISTS = {
  list1: [
    { id: 'L1-W1', order: 1, en: 'epitome',     ja: '典型',     syllables: 4 },
    { id: 'L1-W2', order: 2, en: 'serendipity', ja: '幸運',     syllables: 5 },
    { id: 'L1-W3', order: 3, en: 'paradigm',    ja: '範例',     syllables: 3 },
    { id: 'L1-W4', order: 4, en: 'catalyst',    ja: '触媒',     syllables: 3 },
    { id: 'L1-W5', order: 5, en: 'mollify',     ja: 'なだめる', syllables: 3 },
    { id: 'L1-W6', order: 6, en: 'foster',      ja: '育む',     syllables: 2 },
    { id: 'L1-W7', order: 7, en: 'galvanize',   ja: '奮い立たせる', syllables: 3 },
    { id: 'L1-W8', order: 8, en: 'abrogate',    ja: '廃止する', syllables: 3 },
    { id: 'L1-W9', order: 9, en: 'benevolent',  ja: '慈悲深い', syllables: 4 },
    { id: 'L1-W10', order: 10, en: 'resilient',   ja: '強靭な',   syllables: 4 }
  ],
  list2: [
    { id: 'L2-W1', order: 1, en: 'myriad',      ja: '無数',     syllables: 3 },
    { id: 'L2-W2', order: 2, en: 'luminary',    ja: '傑人',     syllables: 4 },
    { id: 'L2-W3', order: 3, en: 'conundrum',   ja: '難問',     syllables: 3 },
    { id: 'L2-W4', order: 4, en: 'hiatus',      ja: '中断',     syllables: 3 },
    { id: 'L2-W5', order: 5, en: 'instigate',   ja: '扇動する', syllables: 3 },
    { id: 'L2-W6', order: 6, en: 'belittle',    ja: 'けなす',   syllables: 3 },
    { id: 'L2-W7', order: 7, en: 'exacerbate',  ja: '悪化させる', syllables: 4 },
    { id: 'L2-W8', order: 8, en: 'wane',        ja: '衰える',   syllables: 1 },
    { id: 'L2-W9', order: 9, en: 'tentative',   ja: '仮の',     syllables: 3 },
    { id: 'L2-W10', order: 10, en: 'onerous',     ja: '過酷な',   syllables: 3 }
  ],
  list3: [
    { id: 'L3-W1', order: 11, en: 'happy',      ja: '幸せな',   syllables: 2 },
    { id: 'L3-W2', order: 12, en: 'student',    ja: '学生',     syllables: 2 },
    { id: 'L3-W3', order: 13, en: 'teacher',    ja: '教師',     syllables: 2 },
    { id: 'L3-W4', order: 14, en: 'book',       ja: '本',       syllables: 1 },
    { id: 'L3-W5', order: 15, en: 'study',      ja: '勉強する', syllables: 2 },
    { id: 'L3-W6', order: 16, en: 'friend',     ja: '友達',     syllables: 1 },
    { id: 'L3-W7', order: 17, en: 'family',     ja: '家族',     syllables: 3 },
    { id: 'L3-W8', order: 18, en: 'coffee',     ja: 'コーヒー', syllables: 2 },
    { id: 'L3-W9', order: 19, en: 'dinner',     ja: '夕食',     syllables: 2 },
    { id: 'L3-W10', order: 20, en: 'morning',   ja: '朝',       syllables: 2 },
    { id: 'L3-W11', order: 21, en: 'simple',    ja: '簡単な',   syllables: 2 },
    { id: 'L3-W12', order: 22, en: 'answer',    ja: '答え',     syllables: 2 },
    { id: 'L3-W13', order: 23, en: 'question',  ja: '質問',     syllables: 2 },
    { id: 'L3-W14', order: 24, en: 'music',     ja: '音楽',     syllables: 2 },
    { id: 'L3-W15', order: 25, en: 'computer',  ja: 'コンピュータ', syllables: 3 },
    { id: 'L3-W16', order: 26, en: 'summer',    ja: '夏',       syllables: 2 },
    { id: 'L3-W17', order: 27, en: 'winter',    ja: '冬',       syllables: 2 },
    { id: 'L3-W18', order: 28, en: 'beach',     ja: 'ビーチ',   syllables: 1 },
    { id: 'L3-W19', order: 29, en: 'city',      ja: '都市',     syllables: 2 },
    { id: 'L3-W20', order: 30, en: 'travel',    ja: '旅行',     syllables: 2 }
  ],
  list4: [
    { id: 'L4-W1', order: 11, en: 'water',      ja: '水',       syllables: 2 },
    { id: 'L4-W2', order: 12, en: 'garden',     ja: '庭',       syllables: 2 },
    { id: 'L4-W3', order: 13, en: 'market',     ja: '市場',     syllables: 2 },
    { id: 'L4-W4', order: 14, en: 'table',      ja: 'テーブル', syllables: 2 },
    { id: 'L4-W5', order: 15, en: 'paper',      ja: '紙',       syllables: 2 },
    { id: 'L4-W6', order: 16, en: 'window',     ja: '窓',       syllables: 2 },
    { id: 'L4-W7', order: 17, en: 'letter',     ja: '手紙',     syllables: 2 },
    { id: 'L4-W8', order: 18, en: 'phone',      ja: '電話',     syllables: 1 },
    { id: 'L4-W9', order: 19, en: 'money',      ja: 'お金',     syllables: 2 },
    { id: 'L4-W10', order: 20, en: 'weather',   ja: '天気',     syllables: 2 },
    { id: 'L4-W11', order: 21, en: 'office',    ja: 'オフィス', syllables: 2 },
    { id: 'L4-W12', order: 22, en: 'doctor',    ja: '医者',     syllables: 2 },
    { id: 'L4-W13', order: 23, en: 'hospital',  ja: '病院',     syllables: 3 },
    { id: 'L4-W14', order: 24, en: 'movie',     ja: '映画',     syllables: 2 },
    { id: 'L4-W15', order: 25, en: 'picture',   ja: '写真',     syllables: 2 },
    { id: 'L4-W16', order: 26, en: 'children',  ja: '子供たち', syllables: 2 },
    { id: 'L4-W17', order: 27, en: 'party',     ja: 'パーティー', syllables: 2 },
    { id: 'L4-W18', order: 28, en: 'birthday',  ja: '誕生日',   syllables: 2 },
    { id: 'L4-W19', order: 29, en: 'gift',      ja: 'プレゼント', syllables: 1 },
    { id: 'L4-W20', order: 30, en: 'smile',     ja: '笑顔',     syllables: 1 }
  ]
};

// =====================
// Dataset: Nonword counterparts
// =====================
const NONWORD_LISTS = {
  list1: [
    { id: 'L1-N1',  order: 1,  pairId: 'L1-W1',  word: 'avirelo',    syllables: 4 },
    { id: 'L1-N2',  order: 2,  pairId: 'L1-W2',  word: 'molavitaria', syllables: 5 },
    { id: 'L1-N3',  order: 3,  pairId: 'L1-W3',  word: 'sonavik',    syllables: 3 },
    { id: 'L1-N4',  order: 4,  pairId: 'L1-W4',  word: 'derunox',    syllables: 3 },
    { id: 'L1-N5',  order: 5,  pairId: 'L1-W5',  word: 'tasarim',    syllables: 3 },
    { id: 'L1-N6',  order: 6,  pairId: 'L1-W6',  word: 'velrun',     syllables: 2 },
    { id: 'L1-N7',  order: 7,  pairId: 'L1-W7',  word: 'merduline',  syllables: 3 },
    { id: 'L1-N8',  order: 8,  pairId: 'L1-W8',  word: 'polavex',    syllables: 3 },
    { id: 'L1-N9',  order: 9,  pairId: 'L1-W9',  word: 'carimodan',  syllables: 4 },
    { id: 'L1-N10', order: 10, pairId: 'L1-W10', word: 'taverenos',  syllables: 4 }
  ],
  list2: [
    { id: 'L2-N1',  order: 1,  pairId: 'L2-W1',  word: 'sulaven',    syllables: 3 },
    { id: 'L2-N2',  order: 2,  pairId: 'L2-W2',  word: 'volaneris',  syllables: 4 },
    { id: 'L2-N3',  order: 3,  pairId: 'L2-W3',  word: 'pelastrix',  syllables: 3 },
    { id: 'L2-N4',  order: 4,  pairId: 'L2-W4',  word: 'malerun',    syllables: 3 },
    { id: 'L2-N5',  order: 5,  pairId: 'L2-W5',  word: 'tribanor',   syllables: 3 },
    { id: 'L2-N6',  order: 6,  pairId: 'L2-W6',  word: 'soradex',    syllables: 3 },
    { id: 'L2-N7',  order: 7,  pairId: 'L2-W7',  word: 'minoveris',  syllables: 4 },
    { id: 'L2-N8',  order: 8,  pairId: 'L2-W8',  word: 'drelt',      syllables: 1 },
    { id: 'L2-N9',  order: 9,  pairId: 'L2-W9',  word: 'seladric',   syllables: 3 },
    { id: 'L2-N10', order: 10, pairId: 'L2-W10', word: 'culafren',   syllables: 3 }
  ],
  list3: [
    { id: 'L3-N1',  order: 11, pairId: 'L3-W1',  word: 'bappy',     syllables: 2 },
    { id: 'L3-N2',  order: 12, pairId: 'L3-W2',  word: 'stulent',   syllables: 2 },
    { id: 'L3-N3',  order: 13, pairId: 'L3-W3',  word: 'teacker',   syllables: 2 },
    { id: 'L3-N4',  order: 14, pairId: 'L3-W4',  word: 'blook',     syllables: 1 },
    { id: 'L3-N5',  order: 15, pairId: 'L3-W5',  word: 'stufy',     syllables: 2 },
    { id: 'L3-N6',  order: 16, pairId: 'L3-W6',  word: 'friond',    syllables: 1 },
    { id: 'L3-N7',  order: 17, pairId: 'L3-W7',  word: 'famuly',    syllables: 3 },
    { id: 'L3-N8',  order: 18, pairId: 'L3-W8',  word: 'colfee',    syllables: 2 },
    { id: 'L3-N9',  order: 19, pairId: 'L3-W9',  word: 'dinler',    syllables: 2 },
    { id: 'L3-N10', order: 20, pairId: 'L3-W10', word: 'morping',   syllables: 2 },
    { id: 'L3-N11', order: 21, pairId: 'L3-W11', word: 'simble',    syllables: 2 },
    { id: 'L3-N12', order: 22, pairId: 'L3-W12', word: 'anster',    syllables: 2 },
    { id: 'L3-N13', order: 23, pairId: 'L3-W13', word: 'questian',  syllables: 2 },
    { id: 'L3-N14', order: 24, pairId: 'L3-W14', word: 'musec',     syllables: 2 },
    { id: 'L3-N15', order: 25, pairId: 'L3-W15', word: 'compuler',  syllables: 3 },
    { id: 'L3-N16', order: 26, pairId: 'L3-W16', word: 'summar',    syllables: 2 },
    { id: 'L3-N17', order: 27, pairId: 'L3-W17', word: 'winler',    syllables: 2 },
    { id: 'L3-N18', order: 28, pairId: 'L3-W18', word: 'bleach',    syllables: 1 },
    { id: 'L3-N19', order: 29, pairId: 'L3-W19', word: 'cety',      syllables: 2 },
    { id: 'L3-N20', order: 30, pairId: 'L3-W20', word: 'trevel',    syllables: 2 }
  ],
  list4: [
    { id: 'L4-N1',  order: 11, pairId: 'L4-W1',  word: 'waler',     syllables: 2 },
    { id: 'L4-N2',  order: 12, pairId: 'L4-W2',  word: 'gardin',    syllables: 2 },
    { id: 'L4-N3',  order: 13, pairId: 'L4-W3',  word: 'markel',    syllables: 2 },
    { id: 'L4-N4',  order: 14, pairId: 'L4-W4',  word: 'taple',     syllables: 2 },
    { id: 'L4-N5',  order: 15, pairId: 'L4-W5',  word: 'paler',     syllables: 2 },
    { id: 'L4-N6',  order: 16, pairId: 'L4-W6',  word: 'windol',    syllables: 2 },
    { id: 'L4-N7',  order: 17, pairId: 'L4-W7',  word: 'lettar',    syllables: 2 },
    { id: 'L4-N8',  order: 18, pairId: 'L4-W8',  word: 'phome',     syllables: 1 },
    { id: 'L4-N9',  order: 19, pairId: 'L4-W9',  word: 'monly',     syllables: 2 },
    { id: 'L4-N10', order: 20, pairId: 'L4-W10', word: 'weathar',   syllables: 2 },
    { id: 'L4-N11', order: 21, pairId: 'L4-W11', word: 'offise',    syllables: 2 },
    { id: 'L4-N12', order: 22, pairId: 'L4-W12', word: 'docler',    syllables: 2 },
    { id: 'L4-N13', order: 23, pairId: 'L4-W13', word: 'hospidal',  syllables: 3 },
    { id: 'L4-N14', order: 24, pairId: 'L4-W14', word: 'movey',     syllables: 2 },
    { id: 'L4-N15', order: 25, pairId: 'L4-W15', word: 'pictura',   syllables: 2 },
    { id: 'L4-N16', order: 26, pairId: 'L4-W16', word: 'childron',  syllables: 2 },
    { id: 'L4-N17', order: 27, pairId: 'L4-W17', word: 'parfy',     syllables: 2 },
    { id: 'L4-N18', order: 28, pairId: 'L4-W18', word: 'birthlay',  syllables: 2 },
    { id: 'L4-N19', order: 29, pairId: 'L4-W19', word: 'geft',      syllables: 1 },
    { id: 'L4-N20', order: 30, pairId: 'L4-W20', word: 'smole',     syllables: 1 }
  ]
};

const READING_WORD_IDS = [];

const JUDGEMENT_PRACTICE_ITEMS = [
  { id: 'P1', baseWord: 'tranquil', display: 'tranquil', expected: 'J', shouldBeNo: false, kind: 'practice-target', group: 'practice', wordId: null, variantType: 'practice-target' },
  { id: 'P2', baseWord: 'florend', display: 'florend', expected: 'F', shouldBeNo: true, kind: 'practice-nonword', group: 'practice', wordId: null, variantType: 'practice-nonword' },
  { id: 'P3', baseWord: 'radiant', display: 'radiant', expected: 'J', shouldBeNo: false, kind: 'practice-target', group: 'practice', wordId: null, variantType: 'practice-target' },
  { id: 'P4', baseWord: 'bepra', display: 'bepra', expected: 'F', shouldBeNo: true, kind: 'practice-nonword', group: 'practice', wordId: null, variantType: 'practice-nonword' }
];

// =====================
// Reading text for Task 1 (simple English, no target words)
// =====================
const READING_TEXT = `
It is Monday morning. Two students sit in a quiet campus lounge. One holds a notebook, the other checks the time. They wait for their group to arrive so they can finish a small class project.

While they wait, they talk about the weekend. They share a few easy jokes and make sure everyone has the same goal. When the last classmate arrives, they smile and open their laptops. The meeting begins.
`;

// =====================
// Task definitions
// =====================
const TASKS = {
  task1: {
    key: 'task1',
    title: 'Task 1 – Story Continuation',
    prompt: '上の読解テキストの続きとして、Target Words 1–10 をすべて使いながら英語で書きなさい。読み手が状況を想像できるように分かりやすくまとめなさい。目安: 100–150語。',
    phraseRange: [1, 10],
    showReading: true,
    timeLimitSec: 20 * 60,
    minWords: 100,
    wordGoalNote: '目安 100–150語 / 制限 20分'
  },
  task2: {
    key: 'task2',
    title: 'Task 2 – Composition',
    prompt: 'Target Words 1–10 をすべて組み合わせ、英語で一貫したストーリーを書きなさい。読み手状況を想像できるように分かりやすく構成しなさい。目安: 180–230語。',
    phraseRange: [1, 10],
    showReading: false,
    timeLimitSec: 20 * 60,
    minWords: 150,
    wordGoalNote: '目安 180–230語 / 制限 20分'
  }
};

const LDT_ROUNDS = 2;

function getItemsPerRound() {
  return state.itemsPerRound || 0;
}

function getTotalJudgementItems() {
  return getItemsPerRound() * LDT_ROUNDS;
}

const WARNING_THRESHOLDS = [300, 60];
const WARNING_MESSAGES = {
  300: '残り5分です。',
  60: '残り1分です。'
};
const TIMER_UPDATE_INTERVAL = 250;
const FIXATION_DURATION_MS = 500;

const state = {
  participant: { name: '', studentId: '' },
  order: [],
  phase: 'intro',
  currentTaskIndex: 0,
  writingEntries: [],
  judgements: [],
  translationResponses: [],
  currentJudgement: null,
  timer: null,
  wordListKey: 'list1',
  listOrder: [],
  taskWordSets: {},
  activeTargets: [],
  activeNonwords: [],
  translationItems: [],
  itemsPerRound: 0,
  taskWordOrders: {},
  activeTaskKey: null
};

const blocks = {};
let writingInput;
let wordCountNode;
let timerDisplayNode;
let timerNoteNode;
let wordNoteNode;
let toastContainer;
let progressSteps;
let welcomeScreen;
let mainContainer;
let mainHeader;

window.addEventListener('DOMContentLoaded', () => {
  blocks.judgement = document.getElementById('judgementBlock');
  blocks.reading = document.getElementById('readingBlock');
  blocks.task = document.getElementById('taskBlock');
  blocks.break = document.getElementById('breakBlock');
  blocks.translation = document.getElementById('translationBlock');
  blocks.completion = document.getElementById('completionBlock');

  writingInput = document.getElementById('writing');
  wordCountNode = document.getElementById('wordCount');
  timerDisplayNode = document.getElementById('timerDisplay');
  timerNoteNode = document.getElementById('timerNote');
  wordNoteNode = document.getElementById('wordNote');
  toastContainer = document.getElementById('toastContainer');
  progressSteps = document.getElementById('progressSteps');
  welcomeScreen = document.getElementById('welcomeScreen');
  mainContainer = document.getElementById('mainContainer');
  mainHeader = document.getElementById('mainHeader');

  if (writingInput) {
    writingInput.addEventListener('input', () => {
      if (wordCountNode) {
        wordCountNode.textContent = countWords(writingInput.value);
      }
    });
  }

  const welcomeStartBtn = document.getElementById('welcomeStartBtn');
  const judgementStartBtn = document.getElementById('judgementStartBtn');
  const judgementPracticeRetryBtn = document.getElementById('judgementPracticeRetryBtn');
  const judgementPracticeContinueBtn = document.getElementById('judgementPracticeContinueBtn');
  const judgementYesBtn = document.getElementById('judgementYesBtn');
  const judgementNoBtn = document.getElementById('judgementNoBtn');
  const judgementContinueBtn = document.getElementById('judgementContinueBtn');
  const nextBtn = document.getElementById('nextBtn');
  const breakContinueBtn = document.getElementById('breakContinueBtn');
  const translationSubmitBtn = document.getElementById('translationSubmitBtn');
  const downloadExcelBtn = document.getElementById('downloadExcelBtn');

  if (welcomeStartBtn) welcomeStartBtn.addEventListener('click', handleWelcomeStart);
  if (judgementStartBtn) judgementStartBtn.addEventListener('click', beginJudgementTrials);
  if (judgementPracticeRetryBtn) judgementPracticeRetryBtn.addEventListener('click', retryPractice);
  if (judgementPracticeContinueBtn) judgementPracticeContinueBtn.addEventListener('click', startMainJudgement);
  if (judgementYesBtn) judgementYesBtn.addEventListener('click', () => handleJudgementResponse('J'));
  if (judgementNoBtn) judgementNoBtn.addEventListener('click', () => handleJudgementResponse('F'));
  if (judgementContinueBtn) judgementContinueBtn.addEventListener('click', proceedAfterJudgement);
  if (nextBtn) nextBtn.addEventListener('click', handleWritingNext);
  if (breakContinueBtn) breakContinueBtn.addEventListener('click', handleBreakContinue);
  if (translationSubmitBtn) translationSubmitBtn.addEventListener('click', handleTranslationSubmit);
  if (downloadExcelBtn) downloadExcelBtn.addEventListener('click', handleDownloadExcel);

  window.addEventListener('keydown', globalKeyHandler);

  hideAllMainBlocks();
  toggleWordPanel(false);
  clearTimerUI();
});

// =====================
// UI Control Functions
// =====================
function setTaskFocusMode(enable) {
  // ヘッダーを非表示にして集中モードに
  if (mainHeader) {
    mainHeader.classList.toggle('hidden', enable);
  }
  
  // プログレス情報も非表示に
  const progressNode = document.getElementById('judgementProgress');
  const phaseLabelNode = document.getElementById('judgementPhaseLabel');
  if (progressNode && phaseLabelNode) {
    progressNode.classList.toggle('hidden', enable);
    phaseLabelNode.classList.toggle('hidden', enable);
  }
}

// =====================
// Progress Steps Management
// =====================
function updateProgressSteps(currentPhase) {
  if (!progressSteps) return;
  
  const steps = progressSteps.querySelectorAll('.step');
  const phaseMap = {
    'intro': '',
    'preJudgement': 'pre',
    'writing': 'writing',
    'postJudgement': 'post',
    'translation': 'translation',
    'complete': 'complete'
  };
  
  const currentStep = phaseMap[currentPhase];
  const stepOrder = ['pre', 'writing', 'post', 'translation', 'complete'];
  const currentIndex = stepOrder.indexOf(currentStep);
  
  steps.forEach(step => {
    const stepName = step.dataset.step;
    const stepIndex = stepOrder.indexOf(stepName);
    
    step.classList.remove('active', 'completed');
    
    if (stepIndex < currentIndex) {
      step.classList.add('completed');
    } else if (stepIndex === currentIndex) {
      step.classList.add('active');
    }
  });
  
  progressSteps.classList.toggle('hidden', currentPhase === 'intro');
}

// =====================
// Welcome Screen Handler
// =====================
function handleWelcomeStart() {
  const name = document.getElementById('nameInput').value.trim();
  const sid = document.getElementById('sidInput').value.trim();
  
  if (!name || !sid) {
    showToast('氏名と学籍番号を入力してください。', 'error');
    return;
  }

  state.participant.name = name;
  state.participant.studentId = sid;
  state.order = pickOrder(sid);
  const listOrder = determineListOrder(sid);
  initializeWordMaterials(listOrder);
  
  // Hide welcome screen and show main container
  if (welcomeScreen) welcomeScreen.classList.add('hidden');
  if (mainContainer) mainContainer.classList.remove('hidden');
  
  state.phase = 'preJudgement';
  state.currentTaskIndex = 0;
  state.writingEntries = [];
  state.judgements = [];
  state.translationResponses = [];
  state.currentJudgement = null;
  state.timer = null;

  const translationList = document.getElementById('translationList');
  if (translationList) {
    translationList.innerHTML = '';
    delete translationList.dataset.rendered;
  }

  if (toastContainer) {
    toastContainer.innerHTML = '';
    toastContainer.classList.add('hidden');
  }

  updateProgressSteps(state.phase);
  startPreJudgement();
}

// =====================
// Phase management
// =====================
function handleStart() {
  const name = document.getElementById('name').value.trim();
  const sid = document.getElementById('sid').value.trim();
  if (!name || !sid) {
    showToast('氏名と学籍番号を入力してください。', 'error');
    return;
  }

  state.participant.name = name;
  state.participant.studentId = sid;
  state.order = pickOrder(sid);
  const listOrder = determineListOrder(sid);
  initializeWordMaterials(listOrder);
  state.phase = 'preJudgement';
  state.currentTaskIndex = 0;
  state.writingEntries = [];
  state.judgements = [];
  state.translationResponses = [];
  state.currentJudgement = null;
  state.timer = null;

  const translationList = document.getElementById('translationList');
  if (translationList) {
    translationList.innerHTML = '';
    delete translationList.dataset.rendered;
  }

  if (toastContainer) {
    toastContainer.innerHTML = '';
    toastContainer.classList.add('hidden');
  }

  const orderInfo = document.getElementById('orderInfo');
  const orderLabel = state.order.map(taskKey => taskKey.toUpperCase()).join(' → ');
  const listLabel = formatListOrderLabel(listOrder);
  orderInfo.innerHTML = `順序: <b>${orderLabel}</b><br>Word List Order: <b>${listLabel}</b>`;
  orderInfo.classList.remove('hidden');

  document.getElementById('startBtn').disabled = true;
  updateProgressSteps(state.phase);
  startPreJudgement();
}

function startPreJudgement() {
  state.phase = 'preJudgement';
  updateProgressSteps(state.phase);
  prepareJudgement('pre');
}

function startPostJudgement() {
  state.phase = 'postJudgement';
  updateProgressSteps(state.phase);
  prepareJudgement('post');
}

function prepareJudgement(phase) {
  hideAllMainBlocks();
  toggleWordPanel(false);
  clearTimerUI();
  const intro = document.getElementById('judgementIntro');
  const task = document.getElementById('judgementTask');
  const complete = document.getElementById('judgementComplete');
  const practiceComplete = document.getElementById('judgementPracticeComplete');

  intro.classList.remove('hidden');
  task.classList.add('hidden');
  complete.classList.add('hidden');
  practiceComplete.classList.add('hidden');
  blocks.judgement.classList.remove('hidden');

  const introText = intro.querySelector('.judgement-intro p');
  if (introText) {
    let html = `表示された単語の意味を知っているかどうか、キーボードの <span class="keyboard-hint">J</span>（知っている）または <span class="keyboard-hint">F</span>（知らない）で回答してください。<br><br>`;
    html += `タップ操作の場合は下のボタンを使用してください。反応はできるだけ速く行ってください。<br><br>`;
    html += `<span class="keyboard-hint">Space</span> を押すか、ボタンをクリックして練習を開始します。<br><br>`;
    html += `最初に練習問題で操作を確認してから本番に進みます。`;
    introText.innerHTML = html;
  }

  document.getElementById('judgementStartBtn').textContent = phase === 'pre' ? 'タスクを開始' : '再テストを開始';
  document.getElementById('judgementContinueBtn').textContent = phase === 'pre' ? 'ライティングに進む' : '意味記入テストへ';

  document.getElementById('judgementProgress').textContent = `0 / ${getTotalJudgementItems()}`;
  document.getElementById('judgementPhaseLabel').textContent = phase === 'pre' ? '事前測定：J=知っている / F=知らない' : '事後測定：J=知っている / F=知らない';
  
  const phraseNode = document.getElementById('judgementPhrase');
  phraseNode.textContent = 'ready';
  phraseNode.classList.remove('active');

  state.currentJudgement = {
    phase,
    mode: 'practice',
    practice: {
      items: generatePracticeItems(),
      index: 0,
      completed: false
    },
    items: generateJudgementItems(),
    index: 0,
    startTime: null,
    awaiting: false,
    fixationTimeout: null
  };

  if (!state.currentJudgement.practice.items.length) {
    state.currentJudgement.mode = 'main';
  }
}

function beginJudgementTrials() {
  if (!state.currentJudgement) return;
  const intro = document.getElementById('judgementIntro');
  const task = document.getElementById('judgementTask');
  const complete = document.getElementById('judgementComplete');
  const practiceComplete = document.getElementById('judgementPracticeComplete');

  intro.classList.add('hidden');
  complete.classList.add('hidden');
  practiceComplete.classList.add('hidden');
  task.classList.remove('hidden');

  const current = state.currentJudgement;
  if (current.mode === 'practice' && current.practice.items.length) {
    document.getElementById('judgementPhaseLabel').textContent = '練習：J=知っている / F=知らない';
    // 練習中は集中モードを無効（フィードバックを表示するため）
    setTaskFocusMode(false);
    showJudgementItem();
  } else {
    startMainJudgement();
  }
}

function clearFixationTimer(current) {
  if (current && current.fixationTimeout) {
    clearTimeout(current.fixationTimeout);
    current.fixationTimeout = null;
  }
}

function showJudgementItem() {
  const current = state.currentJudgement;
  if (!current) return;

  clearFixationTimer(current);

  let item;
  let progressText;
  if (current.mode === 'practice') {
    const practice = current.practice;
    item = practice.items[practice.index];
    progressText = `練習 ${practice.index + 1} / ${practice.items.length}`;
  } else {
    item = current.items[current.index];
    const itemsPerRound = Math.max(1, getItemsPerRound());
    const roundInfo = `Round ${item.round}: ${item.roundOrder} / ${itemsPerRound}`;
    progressText = `${current.index + 1} / ${current.items.length} (${roundInfo})`;
  }
  const phraseNode = document.getElementById('judgementPhrase');
  const progressNode = document.getElementById('judgementProgress');

  progressNode.textContent = progressText;
  current.awaiting = false;
  current.activeItem = item;
  current.startTime = null;
  phraseNode.textContent = '+';
  phraseNode.classList.remove('active');

  current.fixationTimeout = setTimeout(() => {
    current.fixationTimeout = null;
    phraseNode.textContent = item.display;
    phraseNode.classList.add('active');
    current.startTime = performance.now();
    current.awaiting = true;
  }, FIXATION_DURATION_MS);
}

function handleJudgementResponse(key) {
  const current = state.currentJudgement;
  if (!current || !current.awaiting) return;

  const now = performance.now();
  const item = current.activeItem || (current.mode === 'practice'
    ? current.practice.items[current.practice.index]
    : current.items[current.index]);
  const responseKey = key.toUpperCase();

  if (current.mode === 'practice') {
    current.awaiting = false;
    const correct = responseKey === (item.expected || 'J');
    if (correct) {
      showToast('✓ 正解です。', 'success');
    } else {
      const correctKey = item.expected === 'J' ? '知っている (J)' : '知らない (F)';
      showToast(`正解は ${correctKey} です。`, 'warning');
    }
    const practice = current.practice;
    practice.index += 1;
    if (practice.index >= practice.items.length) {
      practice.completed = true;
      finishPracticePhase();
    } else {
      setTimeout(() => showJudgementItem(), 800);
    }
    return;
  }

  const reactionTime = Math.round(now - current.startTime);
  const sdtOutcome = computeSdtOutcome(item.expected, responseKey);
  const isCorrect = responseKey === item.expected;
  const timestamp = new Date().toISOString();

  state.judgements.push({
    phase: current.phase,
    order: current.index + 1,
    itemId: item.id,
    baseId: item.baseId,
    wordId: item.wordId,
    pairId: item.pairId,
    round: item.round,
    roundOrder: item.roundOrder,
    listKey: item.listKey || state.wordListKey,
    baseWord: item.baseWord,
    displayedWord: item.display,
    condition: item.shouldBeNo ? 'no' : 'yes',
    expected: item.expected,
    response: responseKey,
    reactionTime,
    timestamp,
    stimulusType: item.kind,
    taskGroup: item.group,
    variantType: item.variantType,
    signalStatus: item.expected === 'J' ? 'signal' : 'noise',
    sdtOutcome,
    isCorrect
  });

  current.awaiting = false;
  current.index += 1;

  if (current.index >= current.items.length) {
    finishJudgementPhase();
  } else {
    showJudgementItem();
  }
}

function finishJudgementPhase() {
  const current = state.currentJudgement;
  if (!current) return;

  clearFixationTimer(current);
  current.awaiting = false;
  const task = document.getElementById('judgementTask');
  const complete = document.getElementById('judgementComplete');

  task.classList.add('hidden');
  complete.classList.remove('hidden');
  const phraseNode = document.getElementById('judgementPhrase');
  phraseNode.textContent = 'ready';
  phraseNode.classList.remove('active');
  
  // 集中モードを解除（ヘッダーを再表示）
  setTaskFocusMode(false);
}

function proceedAfterJudgement() {
  if (!state.currentJudgement) return;
  const phase = state.currentJudgement.phase;
  state.currentJudgement = null;

  if (phase === 'pre') {
    startWritingPhase();
  } else {
    startTranslationPhase();
  }
}

function startWritingPhase() {
  state.phase = 'writing';
  updateProgressSteps(state.phase);
  hideAllMainBlocks();
  toggleWordPanel(true);

  writingInput.value = '';
  wordCountNode.textContent = '0';
  document.getElementById('nextBtn').classList.remove('hidden');

  showCurrentTask();
}

function showCurrentTask() {
  const taskKey = state.order[state.currentTaskIndex];
  const task = TASKS[taskKey];
  if (!task) return;

  state.activeTaskKey = taskKey;
  setTaskUI(task);
  blocks.task.classList.remove('hidden');

  writingInput.disabled = false;
  writingInput.value = '';
  wordCountNode.textContent = '0';
  timerNoteNode.textContent = task.wordGoalNote || '';
  if (wordNoteNode) {
    const [start, end] = task.phraseRange || [];
    const listLabel = getListLabel(getTaskListKey(taskKey));
    wordNoteNode.textContent = start && end ? `Target Words #${start}–#${end} (${listLabel})` : '';
  }
  setTimerDisplay(task.timeLimitSec || null);
  startTaskTimer(task);

  const nextBtn = document.getElementById('nextBtn');
  nextBtn.textContent = state.currentTaskIndex === state.order.length - 1 ? 'タスク完了' : '次へ';
}

function handleWritingNext() {
  if (state.phase !== 'writing') return;
  const taskKey = state.order[state.currentTaskIndex];
  const task = TASKS[taskKey];
  if (!task) return;

  const text = writingInput.value.trim();
  const words = countWords(text);
  const minWords = task.minWords || 0;

  if (minWords && words < minWords) {
    const proceed = confirm(`語数が目安（${minWords}語）に届いていません。次へ進みますか？`);
    if (!proceed) return;
  }

  const timerInfo = stopTaskTimer();
  const timeSpentSec = typeof timerInfo.elapsedSec === 'number' ? timerInfo.elapsedSec : null;

  state.writingEntries.push({
    taskKey,
    title: task.title,
    prompt: task.prompt,
    orderIndex: state.currentTaskIndex + 1,
    response: text,
    wordCount: words,
    timestamp: new Date().toISOString(),
    timeLimitSec: task.timeLimitSec || null,
    timeSpentSec,
    timerExpired: !!timerInfo.expired
  });

  state.currentTaskIndex += 1;

  // If there are more tasks and we just completed task 1, show break screen
  if (state.currentTaskIndex < state.order.length && state.currentTaskIndex === 1) {
    showBreakScreen();
  } else if (state.currentTaskIndex >= state.order.length) {
    // All tasks completed - move to post judgement
    writingInput.value = '';
    wordCountNode.textContent = '0';
    document.getElementById('phraseList').innerHTML = '';
    toggleWordPanel(false);
    clearTimerUI();
    hideAllMainBlocks();
    startPostJudgement();
  } else {
    // Continue to next task (shouldn't happen with current 2-task design)
    showCurrentTask();
  }
}

function startTranslationPhase() {
  state.phase = 'translation';
  updateProgressSteps(state.phase);
  hideAllMainBlocks();
  blocks.translation.classList.remove('hidden');
  toggleWordPanel(false);
  clearTimerUI();
  renderTranslationList();
}

function showBreakScreen() {
  hideAllMainBlocks();
  toggleWordPanel(false);
  clearTimerUI();
  blocks.break.classList.remove('hidden');
  writingInput.value = '';
  wordCountNode.textContent = '0';
}

function handleBreakContinue() {
  hideAllMainBlocks();
  toggleWordPanel(true);  // Re-enable word panel for Task 2
  showCurrentTask();
}

function renderTranslationList() {
  const list = document.getElementById('translationList');
  if (list.dataset.rendered === 'true') return;
  list.innerHTML = '';

  const items = shuffle(state.translationItems || []);

  items.forEach(item => {
    const row = document.createElement('div');
    row.className = 'translation-row';

    const label = document.createElement('div');
    label.className = 'translation-label';
    // Display only the word without List number and order
    label.textContent = item.word;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'translation-input';
    input.placeholder = '意味（日本語）';
    input.autocomplete = 'off';
    input.dataset.itemId = item.id;
    input.dataset.word = item.word;
    input.dataset.baseWord = item.baseWord;
    input.dataset.kind = item.kind;
    input.dataset.listKey = item.listKey || state.wordListKey;
    input.dataset.wordOrder = item.order || '';

    row.appendChild(label);
    row.appendChild(input);
    list.appendChild(row);
  });

  list.dataset.rendered = 'true';
}

function handleTranslationSubmit() {
  const inputs = Array.from(document.querySelectorAll('.translation-input'));
  if (!inputs.length) return;

  const timestamp = new Date().toISOString();
  state.translationResponses = inputs.map((input, index) => ({
    order: index + 1,
    itemId: input.dataset.itemId,
    word: input.dataset.word,
    baseWord: input.dataset.baseWord,
    kind: input.dataset.kind,
    listKey: input.dataset.listKey || state.wordListKey,
    wordOrder: input.dataset.wordOrder || '',
    response: input.value.trim(),
    timestamp
  }));

  enterCompletionPhase();
}

function enterCompletionPhase() {
  state.phase = 'complete';
  updateProgressSteps(state.phase);
  hideAllMainBlocks();
  blocks.completion.classList.remove('hidden');
  clearTimerUI();
  const startBtn = document.getElementById('startBtn');
  if (startBtn) startBtn.disabled = false;
  showToast('✓ すべてのタスクが完了しました。', 'success');
}

function handleDownloadExcel() {
  if (state.phase !== 'complete') {
    showToast('すべてのタスクを完了してからダウンロードしてください。', 'warning');
    return;
  }
  if (!state.translationResponses.length) {
    showToast('意味記入テストの回答が記録されていません。', 'error');
    return;
  }
  if (typeof XLSX === 'undefined' || !XLSX.utils || !XLSX.utils.book_new) {
    showToast('Excelライブラリの読み込みに失敗しました。ネットワーク環境を確認してください。', 'error');
    return;
  }

  const exportedAt = new Date().toISOString();
  const workbook = XLSX.utils.book_new();

  appendSheet(workbook, 'Meta', buildMetaSheet(exportedAt));
  appendSheet(workbook, 'Pre_Word_Judgement', buildJudgementSheet('pre'));
  appendSheet(workbook, 'Post_Word_Judgement', buildJudgementSheet('post'));
  appendSheet(workbook, 'Writing', buildWritingSheet());
  appendSheet(workbook, 'Translation', buildTranslationSheet());

  const filename = `writing_word_${state.participant.studentId || 'noid'}.xlsx`;
  XLSX.writeFile(workbook, filename);
  showToast('✓ Excelファイルを保存しました。', 'success');
}

function appendSheet(workbook, name, rows) {
  const safeRows = rows && rows.length ? rows : [['No data']];
  const sheet = XLSX.utils.aoa_to_sheet(safeRows);
  XLSX.utils.book_append_sheet(workbook, sheet, name);
}

function buildMetaSheet(exportedAt) {
  const sid = state.participant.studentId;
  const name = state.participant.name;
  const preTrials = state.judgements.filter(entry => entry.phase === 'pre').length;
  const postTrials = state.judgements.filter(entry => entry.phase === 'post').length;
  const noTrials = state.judgements.filter(entry => entry.condition === 'no').length;
  const yesTrials = state.judgements.filter(entry => entry.condition === 'yes').length;
  return [
    ['Field', 'Value'],
    ['Name', name],
    ['Student ID', sid],
    ['Task Order', state.order.map(taskKey => taskKey.toUpperCase()).join(' → ')],
    ['Word List Order', formatListOrderLabel(state.listOrder)],
    ['Judgement Trials', state.judgements.length],
    ['Pre Judgement Trials', preTrials],
    ['Post Judgement Trials', postTrials],
    ['Expected F (No) Trials', noTrials],
    ['Expected J (Yes) Trials', yesTrials],
    ['Writing Tasks Completed', state.writingEntries.length],
    ['Translation Items', state.translationResponses.length],
    ['Exported At', exportedAt]
  ];
}

function buildJudgementSheet(phase) {
  const header = ['studentId','name','phase','trial','itemId','baseId','wordId','pairId','round','roundOrder','listKey','taskGroup','stimulusType','variantType','condition','signalStatus','expectedResponse','participantResponse','sdtOutcome','isCorrect','reactionTimeMs','displayedWord','baseWord','timestamp'];
  const rows = [header];
  const sid = state.participant.studentId;
  const name = state.participant.name;
  const filtered = state.judgements.filter(entry => entry.phase === phase);

  filtered.forEach(entry => {
    rows.push([
      sid,
      name,
      entry.phase,
      entry.order,
      entry.itemId,
      entry.baseId,
      entry.wordId ?? '',
      entry.pairId ?? '',
      entry.round,
      entry.roundOrder,
      entry.listKey,
      entry.taskGroup,
      entry.stimulusType,
      entry.variantType,
      entry.condition,
      entry.signalStatus,
      entry.expected,
      entry.response,
      entry.sdtOutcome,
      entry.isCorrect,
      entry.reactionTime,
      entry.displayedWord,
      entry.baseWord,
      entry.timestamp
    ]);
  });

  if (!filtered.length) {
    const empty = Array.from({ length: header.length }, () => '');
    empty[2] = phase;
    rows.push(empty);
  }

  return rows;
}

function buildWritingSheet() {
  const header = ['studentId','name','taskKey','taskTitle','order','timeLimitSec','timeSpentSec','timerExpired','wordCount','prompt','response','timestamp'];
  const rows = [header];
  const sid = state.participant.studentId;
  const name = state.participant.name;

  state.writingEntries.forEach(entry => {
    rows.push([
      sid,
      name,
      entry.taskKey,
      entry.title,
      entry.orderIndex,
      entry.timeLimitSec,
      entry.timeSpentSec,
      entry.timerExpired,
      entry.wordCount,
      entry.prompt,
      entry.response,
      entry.timestamp
    ]);
  });

  if (!state.writingEntries.length) {
    rows.push(['', '', '', '', '', '', '', '', '', '', '', '']);
  }

  return rows;
}

function buildTranslationSheet() {
  const header = ['studentId','name','order','itemId','baseWord','displayedWord','listKey','wordOrder','kind','response','timestamp'];
  const rows = [header];
  const sid = state.participant.studentId;
  const name = state.participant.name;

  state.translationResponses.forEach(entry => {
    rows.push([
      sid,
      name,
      entry.order,
      entry.itemId,
      entry.baseWord,
      entry.word,
      entry.listKey,
      entry.wordOrder,
      entry.kind,
      entry.response,
      entry.timestamp
    ]);
  });

  if (!state.translationResponses.length) {
    const empty = Array.from({ length: header.length }, () => '');
    rows.push(empty);
  }

  return rows;
}

function computeSdtOutcome(expected, response) {
  if (expected === 'J') {
    return response === 'J' ? 'hit' : 'miss';
  }
  if (expected === 'F') {
    return response === 'F' ? 'correctRejection' : 'falseAlarm';
  }
  return 'n/a';
}

function setTimerDisplay(seconds) {
  if (!timerDisplayNode) return;
  if (seconds === null || Number.isNaN(seconds)) {
    timerDisplayNode.textContent = '--:--';
    return;
  }
  const clamped = Math.max(0, Math.floor(seconds));
  timerDisplayNode.textContent = formatSeconds(clamped);
  
  // Update timer visual state
  const timerElement = timerDisplayNode.closest('.timer');
  if (timerElement) {
    timerElement.classList.remove('warning', 'danger');
    if (clamped <= 60 && clamped > 0) {
      timerElement.classList.add('danger');
    } else if (clamped <= 300 && clamped > 60) {
      timerElement.classList.add('warning');
    }
  }
}

function clearTimerUI() {
  setTimerDisplay(null);
  if (timerNoteNode) timerNoteNode.textContent = '';
  if (wordNoteNode) wordNoteNode.textContent = '';
  const timerElement = timerDisplayNode ? timerDisplayNode.closest('.timer') : null;
  if (timerElement) {
    timerElement.classList.remove('warning', 'danger');
  }
}

function startTaskTimer(task) {
  if (state.timer && state.timer.intervalId) {
    clearInterval(state.timer.intervalId);
  }
  state.timer = null;

  if (!task.timeLimitSec) {
    setTimerDisplay(null);
    return;
  }

  const now = Date.now();
  state.timer = {
    taskKey: task.key,
    durationSec: task.timeLimitSec,
    startedAt: now,
    deadline: now + task.timeLimitSec * 1000,
    intervalId: null,
    warningsFired: new Set(),
    expired: false,
    elapsedSec: 0,
    expiryPrompted: false
  };

  setTimerDisplay(task.timeLimitSec);
  state.timer.intervalId = setInterval(updateActiveTimer, TIMER_UPDATE_INTERVAL);
}

function updateActiveTimer() {
  if (!state.timer) return;
  const now = Date.now();
  const remainingMs = state.timer.deadline - now;
  const remainingSec = Math.max(0, Math.ceil(remainingMs / 1000));
  setTimerDisplay(remainingSec);

  const elapsedSec = Math.min(state.timer.durationSec, Math.round((now - state.timer.startedAt) / 1000));
  state.timer.elapsedSec = elapsedSec;

  WARNING_THRESHOLDS.forEach(threshold => {
    if (remainingSec <= threshold && !state.timer.warningsFired.has(threshold) && state.timer.durationSec > threshold) {
      state.timer.warningsFired.add(threshold);
      const message = WARNING_MESSAGES[threshold] || `残り${Math.round(threshold / 60)}分です。`;
      showToast(message, 'warning');
    }
  });

  if (remainingSec <= 0 && !state.timer.expired) {
    state.timer.expired = true;
    state.timer.elapsedSec = state.timer.durationSec;
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    handleTimeExpired();
  }
}

function stopTaskTimer() {
  if (!state.timer) {
    return { elapsedSec: 0, expired: false };
  }

  if (state.timer.intervalId) {
    clearInterval(state.timer.intervalId);
    state.timer.intervalId = null;
  }

  const now = Date.now();
  const duration = state.timer.durationSec || 0;
  let elapsed = state.timer.elapsedSec || 0;

  if (!state.timer.expired) {
    elapsed = Math.min(duration, Math.round((now - state.timer.startedAt) / 1000));
  }

  const info = {
    elapsedSec: elapsed,
    expired: !!state.timer.expired
  };

  state.timer = null;
  return info;
}

function handleTimeExpired() {
  if (!state.timer) return;
  writingInput.disabled = true;
  setTimerDisplay(0);
  showToast('制限時間が終了しました。', 'error');

  if (!state.timer.expiryPrompted) {
    state.timer.expiryPrompted = true;
    setTimeout(() => {
      const proceed = confirm('制限時間が終了しました。次へ進みますか?');
      if (proceed) {
        handleWritingNext();
      }
    }, 50);
  }
}

function showToast(message, type = 'info') {
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  toastContainer.classList.remove('hidden');
  setTimeout(() => dismissToast(toast), 4000);
}

function dismissToast(toast) {
  if (!toast || !toast.parentNode) return;
  toast.style.animation = 'slideIn 0.3s ease reverse';
  setTimeout(() => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
    if (toastContainer && toastContainer.children.length === 0) {
      toastContainer.classList.add('hidden');
    }
  }, 300);
}

function clearAllToasts() {
  if (!toastContainer) return;
  while (toastContainer.firstChild) {
    toastContainer.removeChild(toastContainer.firstChild);
  }
  toastContainer.classList.add('hidden');
}

function formatSeconds(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function hideAllMainBlocks() {
  Object.values(blocks).forEach(el => {
    if (el) el.classList.add('hidden');
  });
}

function toggleWordPanel(show) {
  const panel = document.getElementById('phraseCard');
  if (!panel) return;
  panel.classList.toggle('hidden', !show);
  if (!show) {
    document.getElementById('phraseList').innerHTML = '';
  }
}

function renderWordList(range) {
  if (!range) {
    const list = document.getElementById('phraseList');
    if (list) list.innerHTML = '';
    return;
  }
  const [start, end] = range;
  const list = document.getElementById('phraseList');
  if (!list) return;
  const header = document.querySelector('#phraseCard h2');
  if (header) {
    const activeKey = state.activeTaskKey || 'task1';
    header.textContent = `Target Words – ${getListLabel(getTaskListKey(activeKey))}`;
  }
  list.innerHTML = '';
  const activeKey = state.activeTaskKey || 'task1';
  const source = (state.taskWordOrders && state.taskWordOrders[activeKey])
    ? state.taskWordOrders[activeKey]
    : (state.taskWordSets[activeKey] || []);
  const words = source
    .filter(p => p.order >= start && p.order <= end)
    .slice();
  words.forEach(p => {
    const row = document.createElement('div');
    row.className = 'phrase';
    row.innerHTML = `<div class="en"><span class="badge">#${p.order}</span> ${p.en}</div><div class="ja">${p.ja}</div>`;
    list.appendChild(row);
  });
}

function renderReadingGlossary() {
  const container = document.getElementById('readingGlossary');
  if (!container) return;
  if (!READING_WORD_IDS.length) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }
  const items = (state.activeTargets || []).filter(p => READING_WORD_IDS.includes(p.order));
  if (!items.length) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }
  container.classList.remove('hidden');
  container.innerHTML = items.map(p => `<div><strong>${p.en}</strong> – ${p.ja}</div>`).join('');
}

function setTaskUI(task) {
  document.getElementById('taskTitle').textContent = task.title;
  document.getElementById('taskPrompt').textContent = task.prompt;
  document.getElementById('readingBlock').classList.toggle('hidden', !task.showReading);
  renderWordList(task.phraseRange);
  if (task.showReading) {
    document.getElementById('readingText').innerHTML = READING_TEXT;
    renderReadingGlossary();
  }
}

function countWords(text) {
  return (text.trim().match(/\b[\w'-]+\b/g) || []).length;
}

function pickOrder(studentId) {
  const digits = (studentId || '').replace(/\D/g, '');
  const last = digits ? Number(digits[digits.length - 1]) : NaN;
  if (Number.isNaN(last)) return ['task1', 'task2'];
  return last % 2 === 0 ? ['task1', 'task2'] : ['task2', 'task1'];
}

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getListLabel(listKey) {
  return listKey === 'list2' ? 'List 2' : 'List 1';
}

function formatListOrderLabel(order) {
  if (!Array.isArray(order) || !order.length) return getListLabel('list1');
  return order.map(getListLabel).join(' → ');
}

function determineListOrder(studentId) {
  const digits = (studentId || '').replace(/\D/g, '');
  const lastDigit = digits ? Number(digits[digits.length - 1]) : NaN;
  if (Number.isNaN(lastDigit)) return ['list1', 'list2'];
  return lastDigit % 2 === 0 ? ['list1', 'list2'] : ['list2', 'list1'];
}

function initializeWordMaterials(listOrder) {
  const [firstKey = 'list1', secondKey = 'list2'] = Array.isArray(listOrder) && listOrder.length
    ? listOrder
    : ['list1', 'list2'];
  
  // Task用の単語（難しい単語）
  const firstTargets = (WORD_LISTS[firstKey] || []).map(entry => ({ ...entry, listKey: firstKey }));
  const secondTargets = (WORD_LISTS[secondKey] || []).map(entry => ({ ...entry, listKey: secondKey }));
  
  // LDT用の簡単な単語も追加
  const easyTargets1 = (WORD_LISTS['list3'] || []).map(entry => ({ ...entry, listKey: 'list3' }));
  const easyTargets2 = (WORD_LISTS['list4'] || []).map(entry => ({ ...entry, listKey: 'list4' }));
  
  // LDT用：すべての単語を含む
  const allTargetsForLDT = [...firstTargets, ...secondTargets, ...easyTargets1, ...easyTargets2];

  const firstNonwords = (NONWORD_LISTS[firstKey] || []).map(entry => ({ ...entry, listKey: firstKey }));
  const secondNonwords = (NONWORD_LISTS[secondKey] || []).map(entry => ({ ...entry, listKey: secondKey }));
  const easyNonwords1 = (NONWORD_LISTS['list3'] || []).map(entry => ({ ...entry, listKey: 'list3' }));
  const easyNonwords2 = (NONWORD_LISTS['list4'] || []).map(entry => ({ ...entry, listKey: 'list4' }));
  
  const allNonwords = [...firstNonwords, ...secondNonwords, ...easyNonwords1, ...easyNonwords2];

  state.wordListKey = firstKey;
  state.listOrder = [firstKey, secondKey];
  state.taskWordSets = {
    task1: firstTargets,
    task2: secondTargets
  };
  state.taskWordOrders = {
    task1: shuffle(firstTargets.slice()),
    task2: shuffle(secondTargets.slice())
  };
  state.activeTargets = allTargetsForLDT;
  state.activeNonwords = allNonwords;
  state.itemsPerRound = allTargetsForLDT.length + allNonwords.length;
  
  // Translation用は難しい単語のみ
  state.translationItems = [...firstTargets, ...secondTargets].map(entry => ({
    id: `${entry.id}-T`,
    word: entry.en,
    baseWord: entry.en,
    kind: 'target',
    order: entry.order,
    listKey: entry.listKey
  }));
}

function getTaskListKey(taskKey) {
  const set = state.taskWordSets && state.taskWordSets[taskKey];
  if (set && set.length) return set[0].listKey;
  if (Array.isArray(state.listOrder) && state.listOrder.length) return state.listOrder[0];
  return state.wordListKey || 'list1';
}

function generateJudgementItems() {
  const targets = state.activeTargets || [];
  const nonwords = state.activeNonwords || [];
  if (!targets.length || !nonwords.length) return [];

  const targetTemplate = targets.map(entry => ({
    baseId: entry.id,
    baseWord: entry.en,
    display: entry.en,
    shouldBeNo: false,
    expected: 'J',
    kind: 'target',
    group: entry.listKey,
    wordId: entry.id,
    variantType: 'target',
    pairId: entry.id,
    listKey: entry.listKey,
    order: entry.order
  }));

  const nonwordTemplate = nonwords.map(entry => ({
    baseId: entry.id,
    baseWord: entry.word,
    display: entry.word,
    shouldBeNo: true,
    expected: 'F',
    kind: 'nonword',
    group: 'Nonword',
    wordId: null,
    variantType: 'nonword',
    pairId: entry.pairId,
    listKey: entry.listKey,
    order: entry.order
  }));

  const rounds = [];
  for (let round = 1; round <= LDT_ROUNDS; round += 1) {
    const roundItems = [
      ...targetTemplate.map(item => ({
        ...item,
        id: `${item.baseId}_R${round}`,
        round,
        roundOrder: 0
      })),
      ...nonwordTemplate.map(item => ({
        ...item,
        id: `${item.baseId}_R${round}`,
        round,
        roundOrder: 0
      }))
    ];

    const ordered = shuffleWithConstraint(roundItems);
    ordered.forEach((entry, index) => {
      entry.roundOrder = index + 1;
    });
    rounds.push(...ordered);
  }

  return rounds;
}

function shuffleWithConstraint(items) {
  const attempts = 500;
  for (let i = 0; i < attempts; i += 1) {
    const candidate = shuffle(items);
    if (!sequenceHasTripleNonword(candidate)) {
      return candidate;
    }
  }
  return arrangeWithoutTripleNonwords(items);
}

function sequenceHasTripleNonword(sequence) {
  let streak = 0;
  for (const item of sequence) {
    if (item.kind === 'nonword') {
      streak += 1;
      if (streak >= 3) {
        return true;
      }
    } else {
      streak = 0;
    }
  }
  return false;
}

function arrangeWithoutTripleNonwords(items) {
  const targets = shuffle(items.filter(item => item.kind !== 'nonword'));
  const nonwords = shuffle(items.filter(item => item.kind === 'nonword'));
  const pools = { yes: targets.slice(), no: nonwords.slice() };
  const result = [];

  while (pools.yes.length || pools.no.length) {
    const lastTwoAreNo = result.length >= 2
      && result[result.length - 1].kind === 'nonword'
      && result[result.length - 2].kind === 'nonword';

    let pickPool;
    if (lastTwoAreNo) {
      pickPool = pools.yes.length ? 'yes' : 'no';
    } else if (!pools.yes.length) {
      pickPool = 'no';
    } else if (!pools.no.length) {
      pickPool = 'yes';
    } else {
      pickPool = Math.random() < 0.5 ? 'yes' : 'no';
    }

    const pool = pickPool === 'yes' ? pools.yes : pools.no;
    if (!pool.length) {
      break;
    }

    result.push(pool.shift());
  }

  if (result.length !== items.length || sequenceHasTripleNonword(result)) {
    return interleaveAlternating(targets, nonwords);
  }

  return result;
}

function interleaveAlternating(targets, nonwords) {
  const yesQueue = targets.slice();
  const noQueue = nonwords.slice();
  const result = [];
  while (yesQueue.length || noQueue.length) {
    if (yesQueue.length) {
      result.push(yesQueue.shift());
    }
    if (noQueue.length) {
      result.push(noQueue.shift());
    }
  }
  return result;
}

function generatePracticeItems() {
  return shuffle(JUDGEMENT_PRACTICE_ITEMS).map(item => ({ ...item }));
}

function finishPracticePhase() {
  const current = state.currentJudgement;
  if (!current) return;
  clearFixationTimer(current);
  current.awaiting = false;
  const task = document.getElementById('judgementTask');
  const practiceComplete = document.getElementById('judgementPracticeComplete');
  task.classList.add('hidden');
  practiceComplete.classList.remove('hidden');
  const label = current.phase === 'pre' ? '事前測定：J=知っている / F=知らない' : '事後測定：J=知っている / F=知らない';
  document.getElementById('judgementPhaseLabel').textContent = label;
  document.getElementById('judgementProgress').textContent = `0 / ${current.items.length}`;
  const phraseNode = document.getElementById('judgementPhrase');
  phraseNode.textContent = 'ready';
  phraseNode.classList.remove('active');
}

function retryPractice() {
  const current = state.currentJudgement;
  if (!current) return;
  
  // 練習をリセット
  clearFixationTimer(current);
  clearAllToasts();
  current.mode = 'practice';
  current.practice = {
    items: generatePracticeItems(),
    index: 0,
    completed: false
  };
  current.awaiting = false;
  current.activeItem = null;
  
  const practiceComplete = document.getElementById('judgementPracticeComplete');
  const task = document.getElementById('judgementTask');
  practiceComplete.classList.add('hidden');
  task.classList.remove('hidden');
  
  document.getElementById('judgementPhaseLabel').textContent = '練習：J=知っている / F=知らない';
  
  // 練習では集中モードを解除（フィードバックを表示するため）
  setTaskFocusMode(false);
  
  showJudgementItem();
}

function startMainJudgement() {
  const current = state.currentJudgement;
  if (!current) return;
  current.mode = 'main';
  current.index = 0;
  current.awaiting = false;
  current.activeItem = null;
  const task = document.getElementById('judgementTask');
  const practiceComplete = document.getElementById('judgementPracticeComplete');
  practiceComplete.classList.add('hidden');
  clearAllToasts();
  task.classList.remove('hidden');
  const label = current.phase === 'pre' ? '事前測定：J=知っている / F=知らない' : '事後測定：J=知っている / F=知らない';
  document.getElementById('judgementPhaseLabel').textContent = label;
  
  // 本番では集中モードを有効化（ヘッダーとプログレス情報を非表示）
  setTaskFocusMode(true);
  
  showJudgementItem();
}

function globalKeyHandler(event) {
  // Handle Space key for various screens
  if (event.code === 'Space' || event.key === ' ') {
    // Break screen
    const breakBlock = document.getElementById('breakBlock');
    if (breakBlock && !breakBlock.classList.contains('hidden')) {
      event.preventDefault();
      handleBreakContinue();
      return;
    }
    
    // Judgement screens
    if (state.currentJudgement) {
      const intro = document.getElementById('judgementIntro');
      const practiceComplete = document.getElementById('judgementPracticeComplete');
      if (intro && !intro.classList.contains('hidden')) {
        event.preventDefault();
        beginJudgementTrials();
        return;
      }
      if (practiceComplete && !practiceComplete.classList.contains('hidden')) {
        event.preventDefault();
        startMainJudgement();
        return;
      }
    }
  }

  if (!state.currentJudgement || !state.currentJudgement.awaiting) return;
  const key = event.key.toLowerCase();
  if (key === 'j') {
    event.preventDefault();
    handleJudgementResponse('J');
  } else if (key === 'f') {
    event.preventDefault();
    handleJudgementResponse('F');
  }
}
