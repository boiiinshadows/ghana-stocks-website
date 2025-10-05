// --- DOM Elements ---
const topMoversContainer = document.getElementById('top-movers-container');
const watchlistContainer = document.getElementById('watchlist-container');
const offlineBanner = document.getElementById('offline-banner');

/**
 * Initializes the main UI components and event listeners.
 */
function initializeUI() {
    // Event listeners for dynamic content will be added here or in specific modules
    console.log('UI Initialized');
}

/**
 * Renders the list of stocks to the specified container.
 * @param {Array} stocks - The array of stock objects to render.
 * @param {HTMLElement} container - The container element to append the cards to.
 */
function renderStockList(stocks, container) {
    if (!container) return;
    container.innerHTML = ''; // Clear existing content
    stocks.forEach(stock => {
        const stockCard = createStockCard(stock);
        container.appendChild(stockCard);
    });
}

/**
 * Creates a single stock card HTML element.
 * @param {object} stock - The stock data object.
 * @returns {HTMLElement} - The created stock card element.
 */
function createStockCard(stock) {
    const card = document.createElement('div');
    card.className = 'stock-card';
    card.dataset.symbol = stock.symbol;

    const changeClass = stock.percent_change >= 0 ? 'positive' : 'negative';
    const arrow = stock.percent_change >= 0 ? '▲' : '▼';
    
    const trendEmoji = {
        rocket: '🚀',
        strong_buy: '🟢',
        watch: '🟡',
        falling: '🔴'
    }[stock.trendSignal] || '⚪';

    card.innerHTML = `
        <div class="trend-badge" title="${stock.trendReason || ''}">${trendEmoji}</div>
        <div class="card-header">
            <h3>${stock.symbol}</h3>
            <div class="traffic-light ${getTrafficLightColor(stock.trendScore)}"></div>
        </div>
        <p class="stock-name">${stock.name}</p>
        <h2 class="card-price">GHS ${stock.price.toFixed(2)}</h2>
        <p class="card-change ${changeClass}">
            ${arrow} ${stock.change.toFixed(2)} (${stock.percent_change.toFixed(2)}%)
        </p>
        <canvas class="sparkline" width="250" height="50"></canvas>
        <div class="card-actions">
            <button class="btn-add-portfolio">Add to Portfolio</button>
            <button class="btn-set-alert">Set Alert</button>
        </div>
    `;

    // Render the sparkline
    const sparklineCanvas = card.querySelector('.sparkline');
    renderSparkline(sparklineCanvas, stock.sparkline, changeClass === 'positive');

    return card;
}

/**
 * Renders a simple sparkline on a canvas element.
 * @param {HTMLCanvasElement} canvas - The canvas to draw on.
 * @param {Array<number>} data - The array of price data.
 * @param {boolean} isPositive - Whether the trend is positive, for coloring.
 */
function renderSparkline(canvas, data, isPositive) {
    if (!canvas || !data || data.length === 0) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    ctx.clearRect(0, 0, width, height);
    ctx.beginPath();
    ctx.strokeStyle = isPositive ? 'var(--success-color)' : 'var(--danger-color)';
    ctx.lineWidth = 2;

    data.forEach((point, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((point - min) / range) * height;
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();
}

/**
 * Determines the traffic light color based on the trend score.
 * @param {number} score - The trend score (0-100).
 * @returns {string} - The color class ('green', 'yellow', or 'red').
 */
function getTrafficLightColor(score) {
    if (score >= 60) return 'green';
    if (score >= 40) return 'yellow';
    return 'red';
}

/**
 * Shows or hides the offline mode banner.
 * @param {boolean} isOffline - Whether to show the offline banner.
 */
function showOfflineBanner(isOffline) {
    if (offlineBanner) {
        offlineBanner.style.display = isOffline ? 'block' : 'none';
    }
}
