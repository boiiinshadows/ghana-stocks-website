# Ghana Stock Buddy - Frontend Ultimate MVP

This is a frontend-only, multi-page MVP application that shows live Ghana stock prices, auto-discovers trending tickers, predicts short-term signals, and sends automatic email alerts via EmailJS.

## High-Level Features
- **Live Data:** Fetches live Ghana stock data from public endpoints with a fallback to local sample data.
- **Auto-Discovery:** Dynamically shows newly listed or trending tickers.
- **Trend Prediction:** Client-side heuristics to mark stocks with signals like 'rocket', 'strong_buy', 'watch', 'falling', 'sell'.
- **Email Alerts:** Sends automatic email notifications via EmailJS.
- **Kid-Friendly UI:** Emojis, traffic lights, simple language, and a Stock Battle game.
- **Offline Mode:** Caches the last known data in localStorage and shows a warning when offline.
- **Admin Control Room:** A demo admin panel to edit local news, toggle global alerts, and manage app state.

## How to Run Locally

### Option 1: Simple File Opening
1.  Open the `index.html` file directly in your web browser.
2.  **Note:** Some browsers may block local file requests (`fetch`) to the `data/*.json` files. If the app doesn't load data, use Option 2.

### Option 2: Using a Local Web Server (Recommended)
1.  Make sure you have Node.js installed.
2.  Open your terminal in the project's root directory.
3.  Install a simple HTTP server package:
    ```bash
    npx http-server
    ```
4.  Open your browser and navigate to the URL provided by `http-server` (usually `http://localhost:8080`).

Alternatively, if you have Python installed:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## How to Deploy to GitHub Pages
1.  Create a new repository on GitHub.
2.  Push all the project files to the `main` branch of the repository.
3.  In your repository's **Settings**, go to the **Pages** section.
4.  Under **Source**, select the `main` branch and the `/ (root)` folder, then click **Save**.
5.  GitHub will provide you with a URL for your live site (e.g., `https://your-username.github.io/your-repo-name/`). It may take a few minutes to become active.

## Setting Up EmailJS for Email Alerts
This project uses EmailJS to send email alerts without a backend. You will need to create a free account and configure it.

**1. Create an EmailJS Account:**
   - Go to [https://www.emailjs.com](https://www.emailjs.com) and sign up.

**2. Add an Email Service:**
   - In your EmailJS dashboard, go to **Email Services** and click **Add New Service**.
   - Choose your email provider (e.g., Gmail). Follow the instructions to connect your account.
   - Note the **Service ID** that is generated.

**3. Create an Email Template:**
   - Go to **Email Templates** and click **Create New Template**.
   - Design your template. You can use dynamic variables that the app will send. Here is a recommended setup:
     - **Subject:** `Ghana Stock Buddy Alert: {{signal}} for {{stock_symbol}}`
     - **Body:**
       ```
       Hello,

       This is an automated alert from Ghana Stock Buddy.

       Stock: {{stock_symbol}} ({{stock_name}})
       Signal: {{signal}}
       Price: {{price}}
       Time: {{time}}

       Log into the dashboard to act.

       — Ghana Stock Buddy
       ```
   - Note the **Template ID** of your new template.

**4. Find your Public User ID:**
   - Go to **Account** in the EmailJS dashboard. Your **Public Key** (formerly User ID) is listed there.

**5. Update the JavaScript File:**
   - Open the `js/emailjs-integration.js` file.
   - You will see placeholder constants at the top. Replace them with your actual EmailJS credentials:
     ```javascript
     // TODO: Replace with your actual EmailJS credentials
     const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY_HERE'; // Formerly User ID
     const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID_HERE';
     const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID_HERE';
     ```

**That's it!** Email alerts should now work when triggered in the app.

## For Developers: Next Steps & Production
- **Security:** The current admin panel and API fetching are client-side only. For a production application, you should:
  - Move all API calls to a secure backend proxy to protect against rate limits and to hide endpoint logic.
  - Replace the demo admin panel with a secure, server-side authentication system.
- **AI Helper:** The "Stock Buddy" is currently rule-based. The `ai-helper.js` file has a `TODO` comment indicating where you could integrate a real AI model like Gemini via a secure backend. **Never expose AI API keys on the client-side.**
