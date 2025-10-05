/**
 * Main data loading function for the dashboard.
 * Fetches live stocks, then renders them to the appropriate sections.
 */
async function loadDashboardData() {
    const stocks = await fetchLiveStocks();
    if (!stocks || stocks.length === 0) {
        console.log('No stock data to display.');
        return;
    }

    // Sort stocks to find top movers
    const sortedByChange = [...stocks].sort((a, b) => b.percent_change - a.percent_change);
    
    // For demo, we'll show top 5 gainers/losers as "Top Movers"
    const topGainers = sortedByChange.slice(0, 5);
    const topLosers = sortedByChange.slice(-5).reverse();
    const topMovers = [...topGainers, ...topLosers];

    renderStockList(topMovers, topMoversContainer);

    // For demo, watchlist is a subset of top movers.
    // A real implementation would use localStorage.
    const watchlistStocks = stocks.filter(s => ['MTNGH', 'GCB', 'TOTAL'].includes(s.symbol));
    renderStockList(watchlistStocks, watchlistContainer);
    
    // Load daily digest
    updateDailyDigest(topGainers, topLosers);
}

/**
 * Updates the Daily Digest widget with top gainers and losers.
 * @param {Array} gainers - Array of top gaining stocks.
 * @param {Array} losers - Array of top losing stocks.
 */
function updateDailyDigest(gainers, losers) {
    const digestContent = document.getElementById('digest-content');
    if (!digestContent) return;

    let content = '<h4>Top Gainers</h4><ul>';
    gainers.slice(0, 3).forEach(stock => {
        content += `<li>${stock.symbol}: +${stock.percent_change.toFixed(2)}%</li>`;
    });
    content += '</ul>';

    content += '<h4>Top Losers</h4><ul>';
    losers.slice(0, 3).forEach(stock => {
        content += `<li>${stock.symbol}: ${stock.percent_change.toFixed(2)}%</li>`;
    });
    content += '</ul>';
    
    // TODO: Add a news highlight
    content += '<p><strong>News:</strong> Market remains steady.</p>';

    digestContent.innerHTML = content;
}
