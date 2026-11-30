# Jobdesk

Jobdesk is a personal workspace for saving and reviewing job postings. It runs on GitHub Pages without a build step or server. The core tracker needs no account or API key.

## Use it

1. Paste a posting URL and choose **Save link**. Saved links appear in the left panel on desktop and above the preview on mobile.
2. Select a saved job to see **Details & notes**. Use **Open original** for the full posting, or **Website → Try embedded preview** for sites that permit it. Some sites prohibit framing, so Jobdesk does not attempt an external preview by default.
3. New links are extracted automatically when **Auto-extract new links** is enabled. Extraction first tries the source website, including structured `JobPosting` data, then uses Jina Reader if direct browser access fails. **Extract from website** retries an existing link. Login requirements, bot protection, and Reader service limits can prevent extraction. You can paste the description through **Edit job** when needed.

Extraction preserves job text inside application forms, filters privacy notices and checks for job-related content before replacing saved details. When a page contains several structured vacancies, it uses the entry matching the saved URL. If no reliable details are found, saved content is preserved and the app asks you to paste the posting text. For previously mis-extracted content, select **Extract from website** again.

## Languages and bilingual details

Traditional Chinese is the default interface language. The language selector also offers English and Simplified Chinese and remembers your choice. AI tools respond in the selected language.

After extraction, a configured AI provider automatically organizes available details into a table with field, original excerpt, and translation columns. Rows cover the information present in the source, such as salary, responsibilities, requirements, benefits, and deadlines. **Organize & translate** works with pasted descriptions too. Switching languages creates a translation when a provider is connected, and cached translations remain available after reload. Editing source details clears translations so they can be regenerated.

Translation uses small batches with a worked JSON example for the selected language. Each row has a source ID, a field label, and a translation. Jobdesk fills the original column from the saved posting. Missing rows get one additional request in tab-separated format. A partial result can fill a new table, while a previously saved table is retained until a complete translation is available. Batches and retries may use additional API credits.

The public posting URL is sent to `r.jina.ai` when direct extraction fails. If anonymous reading requires authentication, enter an optional Jina Reader key in AI settings. Jobdesk saves the key in this browser and sends it only to Jina Reader. Reader settings can be saved independently of AI settings. Translation sends extracted text to your chosen AI provider and may incur provider usage charges. Automatic extraction can be disabled with the checkbox.

Links and notes are saved in this browser’s local storage. They aren’t uploaded to GitHub or synced across browsers or devices. Clearing site data removes them. Viewing a website preview sends a request to the posting site.

## Optional AI tools

1. In **AI settings**, enter the base URL and model ID for an OpenAI-compatible **Chat Completions** endpoint. Use the API prefix from your provider (for example, `https://your-provider.example/v1`); Jobdesk adds `/chat/completions` if it is not already present. Enter an API key only if required.
   **Test connection** uses the current form values to send a short prompt to that model before saving. It reports authentication, endpoint, quota, timeout and browser connection errors. The test may use provider credits.
2. Save a job description, then select **AI tools**. Summarize the posting, compare it with your experience, prepare for an interview, or draft a cover letter. The experience comparison and cover letter require relevant experience. Verify results before using them.
3. Choose **Mock interview** to practise with up to five questions tailored to the saved posting and optional experience. Submit an answer to get the next question. Ask for feedback early after any submitted answer, or answer the fifth question for feedback automatically. The selected AI provider receives the job details, optional experience and submitted answers. The transcript stays in the current tab.

Requests go directly from your browser to the configured API. The provider must accept cross-origin requests (CORS) from the Jobdesk origin, including the `Content-Type` and, when used, `Authorization` headers. Browsers may also restrict access to local endpoints. If your provider requires server-side credentials or does not allow browser requests, use a trusted, authenticated gateway that supports browser access; GitHub Pages cannot proxy requests for you. Use a restricted, revocable key intended for browser use, not a shared or production secret.

**Save settings** stores the API base URL, model ID, and keys in browser storage for this site. They survive a reload or browser restart. **Disconnect** or clearing this site's browser data removes them. On **Generate**, the provider receives the job description, saved title, company, location, and any experience entered for the request. Personal notes are excluded. Extracted text can include source URLs. Provider retention and charges depend on your provider. The bilingual table is saved with the job, while AI tool results and candidate experience stay in memory.

## Deploy to GitHub Pages

1. Push these files to the root of a GitHub repository. Use a public repository if your plan doesn’t support Pages for private repositories.
2. In the repository, go to **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**.
3. Select the branch you pushed (for example, `main` or `master`) and **`/ (root)`**, then choose **Save**.
4. When deployment finishes, open the published link shown on the Pages settings screen.

## Preview locally

From this directory, run `python -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000`. Choose **Try a sample job** to test the preview without relying on a third-party site.
