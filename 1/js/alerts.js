// --- Constants ---
const ALERTS_KEY = 'gsb_alerts';
const NOTIFY_EMAIL_KEY = 'gsb_notify_email';

// --- State ---
let alerts = [];

/**
 * Initializes the alerts page, loading data and setting up event listeners.
 */
function initializeAlertsPage() {
    loadAlerts();
    renderActiveAlerts();
    setupAlertsEventListeners();
    
    // Load email settings
    const emailToggle = document.getElementById('email-notifications-toggle');
    const savedEmail = localStorage.getItem(NOTIFY_EMAIL_KEY);
    if (savedEmail) {
        document.getElementById('global-email-input').value = savedEmail;
        emailToggle.checked = true;
    } else {
        emailToggle.checked = false;
    }
    toggleEmailInputContainer(emailToggle.checked);
}

/**
 * Sets up all event listeners for the alerts page.
 */
function setupAlertsEventListeners() {
    const form = document.getElementById('create-alert-form');
    form.addEventListener('submit', handleCreateAlert);

    const alertTypeSelect = document.getElementById('alert-type');
    alertTypeSelect.addEventListener('change', toggleAlertValueFields);
    
    const emailToggle = document.getElementById('email-notifications-toggle');
    emailToggle.addEventListener('change', () => toggleEmailInputContainer(emailToggle.checked));
    
    const saveEmailBtn = document.getElementById('save-email-btn');
    saveEmailBtn.addEventListener('click', saveNotificationEmail);
}

/**
 * Handles the submission of the create alert form.
 * @param {Event} e - The form submission event.
 */
function handleCreateAlert(e) {
    e.preventDefault();
    const symbol = document.getElementById('alert-symbol').value.toUpperCase();
    const type = document.getElementById('alert-type').value;
    const value = (type === 'trend_signal') 
        ? document.getElementById('alert-signal').value
        : parseFloat(document.getElementById('alert-value').value);

    if (!symbol || !type || !value) {
        alert('Please fill in all fields.');
        return;
    }

    const newAlert = { id: Date.now(), symbol, type, value, triggered: false };
    alerts.push(newAlert);
    saveAlerts();
    renderActiveAlerts();
    form.reset();
}

/**
 * Shows or hides the appropriate input field based on the selected alert type.
 */
function toggleAlertValueFields() {
    const alertType = document.getElementById('alert-type').value;
    const valueInput = document.getElementById('alert-value');
    const signalSelect = document.getElementById('alert-signal');

    if (alertType === 'trend_signal') {
        valueInput.style.display = 'none';
        signalSelect.style.display = 'block';
    } else {
        valueInput.style.display = 'block';
        signalSelect.style.display = 'none';
    }
}

/**
 * Renders the list of active alerts to the page.
 */
function renderActiveAlerts() {
    const container = document.getElementById('active-alerts-container');
    if (!container) return;
    
    if (alerts.length === 0) {
        container.innerHTML = '<p>You have no active alerts.</p>';
        return;
    }

    container.innerHTML = alerts.map(alert => `
        <div class="alert-item">
            <p><strong>${alert.symbol}:</strong> ${formatAlertText(alert)}</p>
            <button onclick="deleteAlert(${alert.id})">Delete</button>
        </div>
    `).join('');
}

/**
 * Formats the alert object into a human-readable string.
 * @param {object} alert - The alert object.
 * @returns {string} - The formatted text.
 */
function formatAlertText(alert) {
    switch (alert.type) {
        case 'price_above': return `Notify when price is above GHS ${alert.value}`;
        case 'price_below': return `Notify when price is below GHS ${alert.value}`;
        case 'percent_move': return `Notify on a ${alert.value}% price move`;
        case 'trend_signal': return `Notify on a "${alert.value}" signal`;
        default: return 'Unknown alert type';
    }
}

/**
 * Deletes an alert by its ID.
 * @param {number} id - The ID of the alert to delete.
 */
function deleteAlert(id) {
    alerts = alerts.filter(alert => alert.id !== id);
    saveAlerts();
    renderActiveAlerts();
}

/**
 * Saves the current alerts array to localStorage.
 */
function saveAlerts() {
    localStorage.setItem(ALERTS_KEY, JSON.stringify(alerts));
}

/**
 * Loads alerts from localStorage.
 */
function loadAlerts() {
    const savedAlerts = localStorage.getItem(ALERTS_KEY);
    alerts = savedAlerts ? JSON.parse(savedAlerts) : [];
}

/**
 * Toggles the visibility of the email input container.
 * @param {boolean} show - Whether to show the container.
 */
function toggleEmailInputContainer(show) {
    const container = document.getElementById('email-input-container');
    if (container) {
        container.style.display = show ? 'block' : 'none';
    }
}

/**
 * Saves the user's notification email to localStorage.
 */
function saveNotificationEmail() {
    const emailInput = document.getElementById('global-email-input');
    const email = emailInput.value.trim();
    if (email) { // Basic validation
        localStorage.setItem(NOTIFY_EMAIL_KEY, email);
        alert('Notification email saved!');
    } else {
        alert('Please enter a valid email address.');
    }
}

// TODO: Implement the alert trigger check loop
// This would run periodically, check stock prices against alert rules,
// and trigger notifications (in-browser and email).
