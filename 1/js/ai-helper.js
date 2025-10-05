/**
 * Initializes the AI Helper functionality.
 */
function initializeAIHelper() {
    const askBtn = document.getElementById('ai-ask-btn');
    askBtn.addEventListener('click', handleAIQuery);

    const input = document.getElementById('ai-input');
    input.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            handleAIQuery();
        }
    });
}

/**
 * Handles the user's query to the AI helper.
 */
function handleAIQuery() {
    const input = document.getElementById('ai-input');
    const query = input.value.toLowerCase().trim();
    if (!query) return;

    addMessageToAIBox('user', query);
    input.value = '';

    // Process the query with the local rule-based system
    const response = getLocalAIResponse(query);
    setTimeout(() => addMessageToAIBox('buddy', response), 500);
}

/**
 * A simple rule-based system to respond to common queries.
 * @param {string} query - The user's query.
 * @returns {string} - The AI's response.
 */
function getLocalAIResponse(query) {
    // TODO: For production, replace this with a call to a secure backend
    // that proxies requests to a real AI like Gemini.
    // NEVER expose API keys on the client-side.

    if (query.includes('top gainers') || query.includes('hot stocks')) {
        const topGainer = appStocks.sort((a, b) => b.percent_change - a.percent_change)[0];
        return `The top gainer right now is ${topGainer.symbol}, up ${topGainer.percent_change.toFixed(2)}%! Looks like a strong performer today.`;
    }
    if (query.includes('top losers')) {
        const topLoser = appStocks.sort((a, b) => a.percent_change - b.percent_change)[0];
        return `The biggest loser is ${topLoser.symbol}, down ${topLoser.percent_change.toFixed(2)}%. It might be a good time to be cautious with that one.`;
    }
    if (query.includes('mtn') || query.includes('mtngh')) {
        const mtn = appStocks.find(s => s.symbol === 'MTNGH');
        if (mtn) {
            return `MTN Ghana (${mtn.symbol}) is currently trading at GHS ${mtn.price.toFixed(2)}. The trend signal is ${mtn.trendSignal} (${mtn.trendScore}/100).`;
        }
        return "I couldn't find the latest data for MTN Ghana.";
    }
    if (query.includes('help') || query.includes('what can you do')) {
        return "You can ask me about 'top gainers', 'top losers', or the status of a specific stock like 'What's MTN doing?'.";
    }

    return "I'm not sure how to answer that yet. I'm still learning! Try asking about 'top gainers'.";
}

/**
 * Adds a message to the AI chat box UI.
 * @param {'user' | 'buddy'} sender - Who sent the message.
 * @param {string} message - The message content.
 */
function addMessageToAIBox(sender, message) {
    const chatBox = document.getElementById('ai-responses');
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${sender}`;
    msgDiv.textContent = message;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to the latest message
}

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', initializeAIHelper);
