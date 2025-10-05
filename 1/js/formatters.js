/**
 * Formats the raw API response from TradingEconomics into the app's internal standard format.
 * @param {Array} apiData - The raw array of stock data from the API.
 * @returns {Array} - An array of stock objects in the standardized format.
 */
function formatStockData(apiData) {
    if (!Array.isArray(apiData)) {
        console.error('API data is not an array:', apiData);
        return [];
    }

    return apiData.map(stock => {
        // Basic validation and default values
        const symbol = stock.Symbol || 'N/A';
        const name = stock.Name || 'Unknown';
        const price = parseFloat(stock.Last) || 0;
        const change = parseFloat(stock.DailyChange) || 0;
        const percent_change = parseFloat(stock.DailyPercentualChange) || 0;
        const last_updated = stock.Date ? new Date(stock.Date).toISOString() : new Date().toISOString();
        
        // Volume is not provided by this specific endpoint, so we'll use a placeholder.
        // A more advanced implementation would fetch this from another source.
        const volume = Math.floor(Math.random() * 200000) + 10000; // Random volume for demo

        return {
            symbol: symbol.replace(' ', ''), // Ensure symbol has no spaces
            name: name,
            price: price,
            change: change,
            percent_change: percent_change,
            last_updated: last_updated,
            volume: volume,
            sparkline: generateRandomSparkline(price) // Generate fake sparkline for demo
        };
    }).filter(stock => stock.symbol !== 'N/A'); // Filter out any entries that failed to parse a symbol
}

/**
 * Generates a random sparkline array for demonstration purposes.
 * In a real app, this data would come from a historical price API.
 * @param {number} currentPrice - The current price to base the sparkline on.
 * @returns {Array<number>} - An array of numbers representing a simple price chart.
 */
function generateRandomSparkline(currentPrice) {
    const sparkline = [];
    let price = currentPrice * (1 - (Math.random() - 0.5) * 0.1); // Start slightly off
    for (let i = 0; i < 10; i++) {
        sparkline.push(price);
        price *= (1 + (Math.random() - 0.5) * 0.05); // Fluctuate price
    }
    sparkline[sparkline.length - 1] = currentPrice; // Ensure it ends on the current price
    return sparkline;
}
