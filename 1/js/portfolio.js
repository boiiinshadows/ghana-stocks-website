// --- Constants ---
const PORTFOLIO_KEY = 'gsb_portfolio';

// --- State ---
let portfolio = [];

/**
 * Initializes the portfolio page.
 */
function initializePortfolioPage() {
    loadPortfolio();
    renderPortfolio();
    setupPortfolioEventListeners();
}

/**
 * Sets up event listeners for the portfolio page.
 */
function setupPortfolioEventListeners() {
    const form = document.getElementById('add-holding-form');
    form.addEventListener('submit', handleAddHolding);

    const exportBtn = document.getElementById('export-csv-btn');
    exportBtn.addEventListener('click', exportPortfolioToCSV);
}

/**
 * Handles the form submission for adding/updating a holding.
 * @param {Event} e - The form submission event.
 */
function handleAddHolding(e) {
    e.preventDefault();
    const symbol = document.getElementById('holding-symbol').value.toUpperCase();
    const qty = parseInt(document.getElementById('holding-qty').value);
    const buyPrice = parseFloat(document.getElementById('holding-buy-price').value);

    if (!symbol || isNaN(qty) || isNaN(buyPrice) || qty <= 0 || buyPrice <= 0) {
        alert('Please enter valid details for the holding.');
        return;
    }

    // Check if holding already exists
    const existingHoldingIndex = portfolio.findIndex(h => h.symbol === symbol);
    if (existingHoldingIndex > -1) {
        // Update existing holding
        portfolio[existingHoldingIndex] = { symbol, qty, buyPrice };
    } else {
        // Add new holding
        portfolio.push({ symbol, qty, buyPrice });
    }

    savePortfolio();
    renderPortfolio();
    e.target.reset();
}

/**
 * Renders the entire portfolio table and summary.
 */
async function renderPortfolio() {
    const holdingsTbody = document.getElementById('holdings-tbody');
    if (!holdingsTbody) return;

    // We need current prices to calculate P/L
    const stocks = await fetchLiveStocks();

    holdingsTbody.innerHTML = '';
    let totalValue = 0;
    let totalCost = 0;

    portfolio.forEach(holding => {
        const currentStock = stocks.find(s => s.symbol === holding.symbol);
        const currentPrice = currentStock ? currentStock.price : holding.buyPrice; // Fallback to buy price if not found
        
        const value = holding.qty * currentPrice;
        const cost = holding.qty * holding.buyPrice;
        const pl = value - cost;
        const plPercent = (cost > 0) ? (pl / cost) * 100 : 0;

        totalValue += value;
        totalCost += cost;

        const row = `
            <tr>
                <td>${holding.symbol}</td>
                <td>${currentStock ? currentStock.name : 'N/A'}</td>
                <td>${holding.qty}</td>
                <td>${holding.buyPrice.toFixed(2)}</td>
                <td>${currentPrice.toFixed(2)}</td>
                <td>${value.toFixed(2)}</td>
                <td class="${pl >= 0 ? 'positive' : 'negative'}">${pl.toFixed(2)}</td>
                <td class="${pl >= 0 ? 'positive' : 'negative'}">${plPercent.toFixed(2)}%</td>
                <td><button onclick="removeHolding('${holding.symbol}')">Remove</button></td>
            </tr>
        `;
        holdingsTbody.innerHTML += row;
    });

    updatePortfolioSummary(totalValue, totalCost);
}

/**
 * Updates the summary section of the portfolio page.
 * @param {number} totalValue - The total current value of the portfolio.
 * @param {number} totalCost - The total cost basis of the portfolio.
 */
function updatePortfolioSummary(totalValue, totalCost) {
    const totalPl = totalValue - totalCost;
    const totalPlPercent = (totalCost > 0) ? (totalPl / totalCost) * 100 : 0;

    document.getElementById('total-value').textContent = `GHS ${totalValue.toFixed(2)}`;
    document.getElementById('total-pl').textContent = `GHS ${totalPl.toFixed(2)}`;
    document.getElementById('total-pl-percent').textContent = `${totalPlPercent.toFixed(2)}%`;
    
    const emoji = document.getElementById('portfolio-emoji');
    emoji.textContent = totalPl >= 0 ? '🤑' : '😢';
}

/**
 * Removes a holding from the portfolio.
 * @param {string} symbol - The symbol of the holding to remove.
 */
function removeHolding(symbol) {
    portfolio = portfolio.filter(h => h.symbol !== symbol);
    savePortfolio();
    renderPortfolio();
}

/**
 * Saves the portfolio to localStorage.
 */
function savePortfolio() {
    localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(portfolio));
}

/**
 * Loads the portfolio from localStorage.
 */
function loadPortfolio() {
    const savedPortfolio = localStorage.getItem(PORTFOLIO_KEY);
    portfolio = savedPortfolio ? JSON.parse(savedPortfolio) : [];
}

/**
 * Exports the current portfolio to a CSV file.
 */
function exportPortfolioToCSV() {
    let csvContent = "data:text/csv;charset=utf-8,Symbol,Quantity,Buy Price\n";
    portfolio.forEach(h => {
        csvContent += `${h.symbol},${h.qty},${h.buyPrice}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "my_portfolio.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
