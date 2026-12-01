# Smart Job Recommender

A static website that reads a GitHub user's public repositories, detects skills and recommends job roles, with job search links. No server, database or API key.

## Publish it free with GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `job-recommender`.
2. Click **Add file → Upload files**, drag in all the files from this folder, then **Commit changes**.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
5. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/job-recommender/`.

## Run it on your computer

Open `index.html` in a browser. An internet connection is needed to reach GitHub.

## How it works

1. Fetches up to 100 public repositories from the GitHub API; forks are ignored.
2. Detects skills from each repository's main language, topics, name and description.
3. Rates each skill by repository count (1 = 0.5, 2 = 0.75, 3+ = 1).
4. Scores each role as the weighted share of its skills that you have. A role needs at least one core skill.

This is rule-based matching, not a trained machine learning model.

## Limits

- GitHub allows about 60 unauthenticated requests per hour per IP address. Each search uses 2.
- The job links open searches on external sites; the site does not store or list vacancies.

## Customize

Edit `data.js` to add skills or job roles.
