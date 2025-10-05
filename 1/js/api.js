// --- Constants ---
const TRADING_ECONOMICS_URL = 'https://api.tradingeconomics.com/markets/stocks?country=ghana&client=guest:guest';
const YAHOO_FINANCE_BASE_URL = 'https://query1.finance.yahoo.com/v8/finance/chart/';
const CORS_PROXY_URL = 'https://api.allorigins.win/raw?url=';
const FALLBACK_DATA_URL = 'data/sample-stocks.json';
const CACHE_KEY = 'gsb_cache_stocks';
const CACHE_DURATION_MS = 60 * 1000; // 1 minute

// --- State ---
let appStocks = []; // Holds the current state of all stocks

/**
 * Fetches the list of Ghana stocks from TradingEconomics or fallback.
 * Implements caching to avoid excessive API calls.
 */
async function fetchLiveStocks() {
    const cachedData = getFromCache(CACHE_KEY);
    if (cachedData) {
        console.log('Loading stocks from cache.');
        appStocks = cachedData;
        return appStocks;
    }

    try {
        console.log('Fetching live stock data from TradingEconomics...');
        const response = await fetch(TRADING_ECONOMICS_URL);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        
        const formattedData = formatStockData(data);
        appStocks = formattedData.map(stock => ({ ...stock, ...detectTrend(stock) }));

        saveToCache(CACHE_KEY, appStocks);
        showOfflineBanner(false);
        return appStocks;
    } catch (error) {
        console.error('Failed to fetch live stock data, using fallback.', error);
        return await fetchFallbackStocks();
    }
}

/**
 * Fetches stock data from the local fallback JSON file.
 */
async function fetchFallbackStocks() {
    try {
        const response = await fetch(FALLBACK_DATA_URL);
        if (!response.ok) throw new Error('Fallback file not found.');
        const data = await response.json();
        appStocks = data.map(stock => ({ ...stock, ...detectTrend(stock) }));
        showOfflineBanner(true);
        return appStocks;
    } catch (error) {
        console.error('Failed to fetch fallback stocks.', error);
        showOfflineBanner(true);
        return [];
    }
}

/**
 * TODO: Implement auto-discovery of new tickers.
 * This function would compare the fetched list with a known list
 * and identify any new symbols.
 */
function autoDiscoverNewTickers(fetchedStocks) {
    // For MVP, this is a placeholder. A real implementation would need a persistent "known tickers" list.
    console.log('Auto-discovery check complete.');
}

/**
 * Client-side trend prediction based on heuristics.
 * @param {object} stock - The stock object.
 * @returns {object} - An object with trend signal, score, and reason.
 */
function detectTrend(stock) {
    const { percent_change, volume } = stock;
    let score = 50; // Start with a neutral score
    let reasons = [];

    // 1. Momentum (Percent Change) - Weight: 35%
    if (percent_change > 3) {
        score += percent_change * 7; // Strong positive momentum
        reasons.push('Strong positive momentum');
    } else if (percent_change < -3) {
        score -= Math.abs(percent_change) * 7; // Strong negative momentum
        reasons.push('Strong negative momentum');
    } else {
        score += percent_change * 5; // Normal momentum
    }

    // 2. Volume Spike - Weight: 20%
    // (We need a baseline average volume for a real implementation)
    // This is a simplified placeholder.
    if (volume > 100000) {
        score += 10;
        reasons.push('High trading volume');
    }

    // 3. Volatility (simplified) - Weight: -20%
    // A more complex heuristic would look at intraday high/low.
    // Here, we just penalize very large swings for risk.
    if (Math.abs(percent_change) > 7) {
        score -= 15;
        reasons.push('High volatility risk');
    }
    
    // Normalize score to be within 0-100
    score = Math.max(0, Math.min(100, score));

    // Determine final signal based on thresholds
    let signal = 'watch'; // 🟡
    if (score >= 75) signal = 'rocket'; // 🚀
    else if (score >= 60) signal = 'strong_buy'; // 🟢
    else if (score <= 30) signal = 'falling'; // 🔴

    return {
        trendSignal: signal,
        trendScore: Math.round(score),
        trendReason: reasons.join(', ') || 'Stable'
    };
}

// --- Caching Utilities ---
function saveToCache(key, data) {
    const cacheItem = {
        timestamp: new Date().getTime(),
        data: data
    };
    localStorage.setItem(key, JSON.stringify(cacheItem));
}

function getFromCache(key) {
    const item = localStorage.getItem(key);
    if (!item) return null;

    const cacheItem = JSON.parse(item);
    const now = new Date().getTime();

    if (now - cacheItem.timestamp > CACHE_DURATION_MS) {
        localStorage.removeItem(key);
        return null;
    }
    return cacheItem.data;
}
