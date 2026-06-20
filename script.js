const paragraphs = [
    "The quick brown fox jumps over the lazy dog.",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.",
    "Typing practice is a great way to improve your speed and accuracy. With regular practice, your fingers will learn to move faster and more accurately over time."
];

let currentParagraphIndex = 0;
let totalScore = 0;

const textEl = document.getElementById('text');
const inputEl = document.getElementById('input');
const timeEl = document.getElementById('time');
const wpmEl = document.getElementById('wpm');
const scoreEl = document.getElementById('score');
const submitBtn = document.getElementById('submit');
const retakeBtn = document.getElementById('retake');

let timeLimit = 60;
let timeLeft = timeLimit;
let timerStarted = false;
let timer;

// Load paragraph
function loadParagraph() {
    textEl.innerText = paragraphs[currentParagraphIndex];
    inputEl.value = '';
    inputEl.disabled = false;
    timeLeft = timeLimit;
    timeEl.innerText = timeLeft;
    wpmEl.innerText = '0';
    timerStarted = false;
    clearInterval(timer);
}

// Timer
function startTimer() {
    if (!timerStarted) {
        timerStarted = true;
        timer = setInterval(() => {
            timeLeft--;
            timeEl.innerText = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timer);
                inputEl.disabled = true;
                alert("Incomplete!");
                assignScore('incomplete');
            }
        }, 1000);
    }
}

// WPM calculation
function calculateWPM() {
    const words = textEl.innerText.split(' ').length;
    const minutes = (timeLimit - timeLeft) / 60;
    const wpm = Math.round(words / minutes) || 0;
    wpmEl.innerText = wpm;
}

// Score assignment
function assignScore(status) {
    if(status === 'correct') totalScore += 10;
    else if(status === 'incorrect') totalScore += 5;
    else totalScore += 0;
    scoreEl.innerText = totalScore;
}

// Submit
submitBtn.addEventListener('click', () => {
    clearInterval(timer);
    inputEl.disabled = true;

    if(inputEl.value === textEl.innerText && timeLeft > 0) {
        alert("Congratulations! You finished in time!");
        assignScore('correct');
        calculateWPM();
        nextParagraph();
    } else if(inputEl.value !== textEl.innerText && timeLeft > 0) {
        alert("Incorrect!");
        assignScore('incorrect');
        calculateWPM();
    } else if(timeLeft <= 0) {
        alert("Incomplete!");
        assignScore('incomplete');
    }
});

// Retake
retakeBtn.addEventListener('click', () => {
    currentParagraphIndex = 0;
    totalScore = 0;
    scoreEl.innerText = totalScore;
    loadParagraph();
});

// Move to next paragraph
function nextParagraph() {
    if(currentParagraphIndex < paragraphs.length - 1) {
        currentParagraphIndex++;
        loadParagraph();
    } else {
        alert(`You've completed all paragraphs! Total Score: ${totalScore}`);
    }
}

// Start timer when typing
inputEl.addEventListener('input', startTimer);

// Disable copy-paste
inputEl.addEventListener('paste', e => { e.preventDefault(); alert("Copy-paste not allowed!"); });
inputEl.addEventListener('keydown', e => {
    if((e.ctrlKey || e.metaKey) && ['c','v','x'].includes(e.key.toLowerCase())) {
        e.preventDefault(); alert("Copy, cut, paste disabled!");
    }
});

// Initial load
loadParagraph();





