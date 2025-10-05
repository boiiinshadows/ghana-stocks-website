// --- Constants ---
const ADMIN_TOKEN_KEY = 'gsb_admin_token';
const DEMO_TOKEN = 'letmein-demo';

/**
 * Initializes the admin page.
 */
function initializeAppAdmin() {
    const savedToken = localStorage.getItem(ADMIN_TOKEN_KEY);
    if (savedToken === DEMO_TOKEN) {
        showAdminControls();
    }
    setupAdminEventListeners();
}

/**
 * Sets up event listeners for the admin page.
 */
function setupAdminEventListeners() {
    const loginBtn = document.getElementById('admin-login-btn');
    loginBtn.addEventListener('click', handleAdminLogin);

    const saveNewsBtn = document.getElementById('save-news-btn');
    saveNewsBtn.addEventListener('click', saveNewsToLocalStorage);

    const downloadStateBtn = document.getElementById('download-state-btn');
    downloadStateBtn.addEventListener('click', downloadAppState);

    const clearStorageBtn = document.getElementById('clear-storage-btn');
    clearStorageBtn.addEventListener('click', clearAllLocalStorage);
}

/**
 * Handles the admin login attempt.
 */
function handleAdminLogin() {
    const tokenInput = document.getElementById('admin-token-input');
    const errorMsg = document.getElementById('login-error');
    if (tokenInput.value === DEMO_TOKEN) {
        localStorage.setItem(ADMIN_TOKEN_KEY, DEMO_TOKEN);
        showAdminControls();
        errorMsg.style.display = 'none';
    } else {
        errorMsg.style.display = 'block';
    }
}

/**
 * Shows the admin controls and hides the login form.
 */
async function showAdminControls() {
    document.getElementById('admin-login-container').style.display = 'none';
    document.getElementById('admin-controls-container').style.display = 'block';
    
    // Load current news into the editor
    const news = await fetchNews(); // From news.js
    const newsEditor = document.getElementById('news-json-editor');
    newsEditor.value = JSON.stringify(news, null, 2);
}

/**
 * Saves the content of the news editor to localStorage.
 */
function saveNewsToLocalStorage() {
    const newsEditor = document.getElementById('news-json-editor');
    try {
        const newsData = JSON.parse(newsEditor.value);
        localStorage.setItem('gsb_news', JSON.stringify(newsData));
        alert('News data saved to your browser\'s localStorage!');
    } catch (error) {
        alert('Invalid JSON format. Please check your syntax.');
        console.error('Error parsing news JSON:', error);
    }
}

/**
 * Gathers all app data from localStorage and downloads it as a JSON file.
 */
function downloadAppState() {
    const appState = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('gsb_')) {
            appState[key] = JSON.parse(localStorage.getItem(key));
        }
    }

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "ghana_stock_buddy_state.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
}

/**
 * Clears all application-related data from localStorage.
 */
function clearAllLocalStorage() {
    if (confirm('Are you sure you want to delete ALL app data from your browser? This cannot be undone.')) {
        Object.keys(localStorage)
            .filter(key => key.startsWith('gsb_'))
            .forEach(key => localStorage.removeItem(key));
        alert('All app data has been cleared.');
        // For simplicity, we reload. A more complex app might update the UI.
        location.reload();
    }
}
