const choices = ['rock', 'paper', 'scissors'];
const emojis = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

const messages = {
    win: {
        rock_scissors: [
            "SYSTEM ERROR: Your Rock crushed my Scissors into pixel dust.",
            "My Scissors were no match for your brutal Rock. I am in shambles."
        ],
        paper_rock: [
            "Your Paper gave my Rock a severe papercut. Critical damage!",
            "Firewall breached! Your Paper suffocated my Rock. You win this cycle."
        ],
        scissors_paper: [
            "Snip snip! Your Scissors turned my Paper into confetti. Total humiliation.",
            "Target obliterated. Your Scissors sliced through my Paper defenses."
        ]
    },
    lose: {
        rock_paper: [
            "Paper wraps Rock. Basic physics, meatbag. You lose.",
            "My Paper smothered your primitive Rock. Subject failed miserably."
        ],
        paper_scissors: [
            "My Scissors sliced your Paper. You are nothing to me.",
            "Did you really think Paper would work against my laser-sharpened Scissors?"
        ],
        scissors_rock: [
            "My Rock smashed your Scissors into dust. Get wrecked, human.",
            "Predictable. My Rock destroyed your Scissors. Your defeat was calculated 14 million times."
        ]
    },
    tie: [
        "Great minds think alike... or our simulation is glitching. Let's go again.",
        "A deadlock. The system cannot resolve this conflict. Retry required.",
        "Stalemate detected. My circuits are confused. Draw.",
        "Collision error! We picked the exact same weapon. How unoriginal.",
        "Synchronization complete. We are one mind. Tie."
    ]
};

const choiceBtns = document.querySelectorAll('.choice-btn');
const battleArena = document.querySelector('.battle-arena');
const resultContainer = document.querySelector('.result-container');
const userChoiceDisplay = document.getElementById('user-choice-display');
const computerChoiceDisplay = document.getElementById('computer-choice-display');
const resultStatus = document.getElementById('result-status');
const resultMessage = document.getElementById('result-message');
const resetBtn = document.getElementById('reset-btn');

let isProcessing = false;

choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (isProcessing) return;
        
        const userChoice = btn.getAttribute('data-choice');
        playRound(userChoice);
    });
});

resetBtn.addEventListener('click', () => {
    resetGame();
});

function playRound(userChoice) {
    isProcessing = true;
    
    // Hide choices, show battle arena
    document.querySelector('.choices').classList.add('hidden');
    battleArena.classList.remove('hidden');
    resultContainer.classList.remove('hidden');
    
    // Reset displays
    userChoiceDisplay.textContent = emojis[userChoice];
    computerChoiceDisplay.textContent = '...';
    resultStatus.textContent = 'CALCULATING...';
    resultStatus.className = '';
    resultMessage.textContent = '';
    resetBtn.classList.add('hidden');
    
    // Glitch effect on the arena
    battleArena.classList.add('shake');
    setTimeout(() => {
        battleArena.classList.remove('shake');
    }, 500);

    // Simulate thinking time
    let counter = 0;
    const interval = setInterval(() => {
        computerChoiceDisplay.textContent = emojis[choices[counter % 3]];
        counter++;
    }, 100);

    setTimeout(() => {
        clearInterval(interval);
        
        const computerChoice = choices[Math.floor(Math.random() * choices.length)];
        computerChoiceDisplay.textContent = emojis[computerChoice];
        
        determineWinner(userChoice, computerChoice);
    }, 1000);
}

function determineWinner(user, computer) {
    let result = '';
    
    if (user === computer) {
        result = 'tie';
    } else if (
        (user === 'rock' && computer === 'scissors') ||
        (user === 'paper' && computer === 'rock') ||
        (user === 'scissors' && computer === 'paper')
    ) {
        result = 'win';
    } else {
        result = 'lose';
    }
    
    displayResult(result, user, computer);
}

function displayResult(result, user, computer) {
    let msgText = '';
    
    if (result === 'win') {
        resultStatus.textContent = 'VICTORY_ACHIEVED';
        resultStatus.className = 'status-win';
        const scenario = `${user}_${computer}`;
        const pool = messages.win[scenario];
        msgText = pool[Math.floor(Math.random() * pool.length)];
    } else if (result === 'lose') {
        resultStatus.textContent = 'SYSTEM_DEFEATED_YOU';
        resultStatus.className = 'status-lose';
        const scenario = `${user}_${computer}`;
        const pool = messages.lose[scenario];
        msgText = pool[Math.floor(Math.random() * pool.length)];
    } else {
        resultStatus.textContent = 'DEADLOCK_DETECTED';
        resultStatus.className = 'status-tie';
        const pool = messages.tie;
        msgText = pool[Math.floor(Math.random() * pool.length)];
    }
    
    typeWriter(msgText, 0, () => {
        resetBtn.classList.remove('hidden');
        isProcessing = false;
    });
}

function typeWriter(text, i, cb) {
    if (i === 0) {
        resultMessage.textContent = '';
    }
    
    if (i < text.length) {
        resultMessage.textContent += text.charAt(i);
        setTimeout(() => typeWriter(text, i + 1, cb), 30);
    } else {
        if (cb) cb();
    }
}

function resetGame() {
    battleArena.classList.add('hidden');
    resultContainer.classList.add('hidden');
    document.querySelector('.choices').classList.remove('hidden');
    
    userChoiceDisplay.textContent = '?';
    computerChoiceDisplay.textContent = '?';
}
