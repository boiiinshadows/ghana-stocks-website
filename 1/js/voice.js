// --- Web Speech API ---
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;

/**
 * Initializes the voice assistant.
 */
function initializeVoiceAssistant() {
    const voiceBtn = document.getElementById('ai-voice-btn');
    if (!voiceBtn || !recognition) {
        if(voiceBtn) voiceBtn.style.display = 'none'; // Hide button if not supported
        return;
    }

    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    voiceBtn.addEventListener('click', startVoiceRecognition);

    recognition.onresult = (event) => {
        const speechResult = event.results[0][0].transcript;
        document.getElementById('ai-input').value = speechResult;
        handleAIQuery(); // Trigger the AI helper with the transcribed text
    };

    recognition.onspeechend = () => {
        recognition.stop();
        voiceBtn.textContent = '🎤';
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        voiceBtn.textContent = '🎤';
    };
}

/**
 * Starts the voice recognition process.
 */
function startVoiceRecognition() {
    if (recognition) {
        recognition.start();
        document.getElementById('ai-voice-btn').textContent = '...';
    }
}

/**
 * Uses the Web Speech API to speak a given text.
 * @param {string} text - The text to be spoken.
 */
function speakText(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
    }
}

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', initializeVoiceAssistant);
