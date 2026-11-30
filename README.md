# Jobdesk

Jobdesk is a personal workspace for saving and reviewing job postings. It runs on GitHub Pages without a build step or server. The core tracker needs no account or API key.

## Use it

1. Paste a posting URL and choose **Save link**. Saved links appear in the left panel on desktop and above the preview on mobile.
2. Select a saved job to see **Details & notes**. Use **Open original** for the full posting, or **Website → Try embedded preview** for sites that permit it. Some sites prohibit framing, so Jobdesk does not attempt an external preview by default.
3. Copy the text from the original posting and choose **Add job description** to save it. Use **Edit job** to record the title, company, location, or personal notes. Saved text remains readable even if the posting is removed. Jobdesk does not scrape external sites. Text previously saved in the combined notes field stays in **Personal notes**; move the posting text into **Job description** to use it with AI.

Links and notes are saved in this browser’s local storage. They aren’t uploaded to GitHub or synced across browsers or devices. Clearing site data removes them. Viewing a website preview sends a request to the posting site.

## Optional AI tools

1. In **AI settings**, enter the base URL and model ID for an OpenAI-compatible **Chat Completions** endpoint. Use the API prefix from your provider (for example, `https://your-provider.example/v1`); Jobdesk adds `/chat/completions` if it is not already present. Enter an API key only if required.
2. Save a job description, then select **AI tools**. Summarize the posting, compare it with your experience, prepare for an interview, or draft a cover letter. The experience comparison and cover letter require relevant experience. Verify results before using them.

Requests go directly from your browser to the configured API. The provider must accept cross-origin requests (CORS) from the Jobdesk origin, including the `Content-Type` and, when used, `Authorization` headers. Browsers may also restrict access to local endpoints. If your provider requires server-side credentials or does not allow browser requests, use a trusted, authenticated gateway that supports browser access; GitHub Pages cannot proxy requests for you. Use a restricted, revocable key intended for browser use, not a shared or production secret.

Settings and the API key stay in the tab's memory until reload or disconnect. On **Generate**, the provider receives the job description, saved title, company, location, and any experience entered for the request. The job URL and personal notes are excluded. Provider retention and charges depend on your provider. AI results and experience are not saved by Jobdesk.

## Deploy to GitHub Pages

1. Push these files to the root of a GitHub repository. Use a public repository if your plan doesn’t support Pages for private repositories.
2. In the repository, go to **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**.
3. Select the branch you pushed (for example, `main` or `master`) and **`/ (root)`**, then choose **Save**.
4. When deployment finishes, open the published link shown on the Pages settings screen.

## Preview locally

From this directory, run `python -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000`. Choose **Try a sample job** to test the preview without relying on a third-party site.
