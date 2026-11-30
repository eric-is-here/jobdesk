# Jobdesk

Jobdesk is a personal workspace for saving and reviewing job postings. It runs on GitHub Pages without a build step, server, API key, or account.

## Use it

1. Paste a posting URL and choose **Save link**. Saved links appear in the left panel on desktop and above the preview on mobile.
2. Select a saved job to see the original site in the **Website** tab. Use **Open original** if the site blocks embedding or the preview doesn’t load.
3. Choose **Edit job** to record the title, company, location, job description, or personal notes. These are available under **Details & notes**, even if the posting is removed from the source site. The app does not scrape job descriptions from external sites.

Links and notes are saved in this browser’s local storage. They aren’t uploaded to GitHub or synced across browsers or devices. Clearing site data removes them. Viewing a website preview sends a request to the posting site.

## Deploy to GitHub Pages

1. Push these files to the root of a GitHub repository. Use a public repository if your plan doesn’t support Pages for private repositories.
2. In the repository, go to **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**.
3. Select the branch you pushed (for example, `main` or `master`) and **`/ (root)`**, then choose **Save**.
4. When deployment finishes, open the published link shown on the Pages settings screen.

## Preview locally

From this directory, run `python -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000`. Choose **Try a sample job** to test the preview without relying on a third-party site.
