// --- Constants ---
const NEWS_DATA_URL = 'data/news.json';
const NEWS_CACHE_KEY = 'gsb_news';

/**
 * Initializes the news page.
 */
async function initializeNewsPage() {
    const news = await fetchNews();
    renderNews(news);
    setupNewsEventListeners();
}

/**
 * Fetches news from the local JSON file or localStorage cache.
 * @returns {Array} - An array of news articles.
 */
async function fetchNews() {
    // Admin can edit news, so we check localStorage first.
    const cachedNews = localStorage.getItem(NEWS_CACHE_KEY);
    if (cachedNews) {
        console.log('Loading news from localStorage cache.');
        return JSON.parse(cachedNews);
    }

    try {
        const response = await fetch(NEWS_DATA_URL);
        if (!response.ok) throw new Error('News file not found.');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch news.', error);
        return [];
    }
}

/**
 * Renders news articles to the page.
 * @param {Array} newsItems - The news articles to render.
 */
function renderNews(newsItems) {
    const container = document.getElementById('news-container');
    if (!container) return;

    container.innerHTML = newsItems.map(item => `
        <div class="news-item" data-id="${item.id}">
            <div class="news-sentiment ${item.sentiment}"></div>
            <div class="news-content">
                <h3>${item.emoji} ${item.headline}</h3>
                <p>Tags: ${item.tags.join(', ')}</p>
            </div>
        </div>
    `).join('');
    
    // Add click listeners to each news item
    document.querySelectorAll('.news-item').forEach(item => {
        item.addEventListener('click', () => openNewsModal(item.dataset.id, newsItems));
    });
}

/**
 * Opens the modal with details for a specific news article.
 * @param {string} id - The ID of the news article.
 * @param {Array} allNews - The array of all news items.
 */
function openNewsModal(id, allNews) {
    const newsItem = allNews.find(item => item.id == id);
    if (!newsItem) return;

    document.getElementById('modal-title').textContent = `${newsItem.emoji} ${newsItem.headline}`;
    document.getElementById('modal-summary').textContent = newsItem.summary;
    document.getElementById('modal-link').href = newsItem.link;
    document.getElementById('news-modal').style.display = 'block';
}

/**
 * Sets up event listeners for the news page (filter, modal close).
 */
function setupNewsEventListeners() {
    const modal = document.getElementById('news-modal');
    const closeButton = modal.querySelector('.close-button');
    closeButton.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
    
    // TODO: Implement filter logic
    const filterInput = document.getElementById('news-filter');
    filterInput.addEventListener('keyup', () => {
        // This would filter and re-render the news list
        console.log('Filtering news by:', filterInput.value);
    });
}
