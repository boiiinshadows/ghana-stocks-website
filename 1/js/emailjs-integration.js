// --- EmailJS Configuration ---
// TODO: Replace these placeholders with your actual EmailJS credentials.
// You can find these in your EmailJS dashboard under:
// - Account -> Public Key (for EMAILJS_PUBLIC_KEY)
// - Email Services -> Your Service -> Service ID
// - Email Templates -> Your Template -> Template ID
const EMAILJS_PUBLIC_KEY = 'K6C9TaMYJt8mPfkEL'; // Formerly User ID
const EMAILJS_SERVICE_ID = 'service_jzeipbh';
const EMAILJS_TEMPLATE_ID = 'template_ildsmip';

// Initialize EmailJS SDK
(function() {
    emailjs.init(EMAILJS_PUBLIC_KEY);
})();

/**
 * Sends an email alert using EmailJS.
 * @param {object} templateParams - The parameters for the email template.
 * e.g., { to_email, stock_symbol, stock_name, signal, price, time }
 */
function sendEmailAlert(templateParams) {
    const userEmail = localStorage.getItem('gsb_notify_email');
    if (!userEmail) {
        console.log('Email not sent: No user email configured.');
        return;
    }

    // Add the user's email to the template parameters
    const fullParams = {
        ...templateParams,
        to_email: userEmail
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, fullParams)
        .then((response) => {
            console.log('SUCCESS! Email sent.', response.status, response.text);
            // TODO: Add to a log of sent emails to prevent spamming
        }, (error) => {
            console.error('FAILED to send email.', error);
        });
}

/**
 * Example of how to call the sendEmailAlert function.
 * This would be called from the alert trigger logic.
 */
function exampleTriggerEmail() {
    const exampleParams = {
        stock_symbol: 'MTNGH',
        stock_name: 'MTN Ghana',
        signal: 'Rocket 🚀',
        price: '4.52',
        time: new Date().toLocaleString()
    };
    // sendEmailAlert(exampleParams);
}
