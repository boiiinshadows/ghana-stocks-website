// --- Constants ---
const BATTLE_LEADERBOARD_KEY = 'gsb_battle_leaderboard';

// --- State ---
let leaderboard = [];
let currentBattle = { stock1: null, stock2: null };

/**
 * Initializes the battle page.
 */
function initializeBattlePage() {
    loadLeaderboard();
    renderLeaderboard();
    setupBattleEventListeners();
}

/**
 * Sets up event listeners for the battle page.
 */
function setupBattleEventListeners() {
    const startBtn = document.getElementById('start-battle-btn');
    startBtn.addEventListener('click', startBattle);
}

/**
 * Starts a new stock battle.
 */
async function startBattle() {
    const symbol1 = document.getElementById('stock1-symbol').value.toUpperCase();
    const symbol2 = document.getElementById('stock2-symbol').value.toUpperCase();

    if (!symbol1 || !symbol2 || symbol1 === symbol2) {
        alert('Please enter two different stock symbols.');
        return;
    }

    const stocks = await fetchLiveStocks();
    const stock1Data = stocks.find(s => s.symbol === symbol1);
    const stock2Data = stocks.find(s => s.symbol === symbol2);

    if (!stock1Data || !stock2Data) {
        alert('Could not find data for one or both stocks. Please check the symbols.');
        return;
    }

    currentBattle = { stock1: stock1Data, stock2: stock2Data };
    renderBattleArena();
}

/**
 * Renders the battle arena with the two chosen stocks.
 */
function renderBattleArena() {
    const arena = document.getElementById('battle-arena');
    const resultsDiv = document.getElementById('battle-results');
    const guessStock1Btn = document.getElementById('guess-stock1-btn');
    const guessStock2Btn = document.getElementById('guess-stock2-btn');

    resultsDiv.innerHTML = `
        <div class="competitor">
            <h4>${currentBattle.stock1.symbol}</h4>
            <p class="${currentBattle.stock1.percent_change >= 0 ? 'positive' : 'negative'}">
                Daily Change: ${currentBattle.stock1.percent_change.toFixed(2)}%
            </p>
        </div>
        <div class="competitor">
            <h4>${currentBattle.stock2.symbol}</h4>
            <p class="${currentBattle.stock2.percent_change >= 0 ? 'positive' : 'negative'}">
                Daily Change: ${currentBattle.stock2.percent_change.toFixed(2)}%
            </p>
        </div>
    `;

    guessStock1Btn.textContent = `Guess ${currentBattle.stock1.symbol}`;
    guessStock2Btn.textContent = `Guess ${currentBattle.stock2.symbol}`;
    
    guessStock1Btn.onclick = () => handleGuess(currentBattle.stock1.symbol);
    guessStock2Btn.onclick = () => handleGuess(currentBattle.stock2.symbol);

    arena.style.display = 'block';
}

/**
 * Handles the user's guess for the winner.
 * @param {string} guessedSymbol - The symbol of the stock the user guessed.
 */
function handleGuess(guessedSymbol) {
    const winner = currentBattle.stock1.percent_change > currentBattle.stock2.percent_change
        ? currentBattle.stock1.symbol
        : currentBattle.stock2.symbol;

    if (guessedSymbol === winner) {
        alert('Correct! You win a star! ⭐');
        updateLeaderboard(1);
    } else {
        alert(`Sorry, the winner was ${winner}. Better luck next time!`);
        updateLeaderboard(0);
    }
    
    document.getElementById('battle-arena').style.display = 'none'; // Hide after guess
}

/**
 * Updates the leaderboard with the result of the battle.
 * @param {number} score - The score to add (1 for a win, 0 for a loss).
 */
function updateLeaderboard(score) {
    // For this demo, we'll have a single player "Player 1"
    let player = leaderboard.find(p => p.name === 'Player 1');
    if (player) {
        player.score += score;
    } else {
        player = { name: 'Player 1', score: score };
        leaderboard.push(player);
    }
    
    leaderboard.sort((a, b) => b.score - a.score);
    saveLeaderboard();
    renderLeaderboard();
}

/**
 * Renders the leaderboard.
 */
function renderLeaderboard() {
    const list = document.getElementById('leaderboard-list');
    list.innerHTML = leaderboard.map(player => `<li>${player.name}: ${player.score} ⭐</li>`).join('');
}

/**
 * Saves the leaderboard to localStorage.
 */
function saveLeaderboard() {
    localStorage.setItem(BATTLE_LEADERBOARD_KEY, JSON.stringify(leaderboard));
}

/**
 * Loads the leaderboard from localStorage.
 */
function loadLeaderboard() {
    const saved = localStorage.getItem(BATTLE_LEADERBOARD_KEY);
    leaderboard = saved ? JSON.parse(saved) : [];
}
