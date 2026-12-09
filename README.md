# Tasknest

A planner and tracker for K–12 students, college students and working people. Part of **Era**.

- **Plan:** tasks and homework with notes and repeats, a month calendar, projects with steps
- **Track:** a focus timer whose breaks grow with how long you worked, grades (with Genesis PDF import and college GPA), habits, wellness (mood, water, meals, journal, wins) and stats
- **Make it yours:** three modes (School, College, Work & life), light and dark mode, five color schemes, five fonts and five backgrounds
- Works on phones, with a bottom tab bar

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `style.css` | All the styling |
| `app.js` | All the app logic |
| `config.js` | Your Supabase URL and key (empty means accounts are off) |
| `favicon.svg` | The sticky-note tab icon |
| `supabase/schema.sql` | Database setup for accounts |

## Put it on GitHub Pages

1. Make a new repo on GitHub (for example `tasknest`).
2. Upload every file in this folder, keeping `supabase/` as a folder.
3. Go to **Settings > Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, then save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/tasknest/`.

Without Supabase, everything saves in the visitor's own browser.

## Turn on accounts (Supabase)

1. Make a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor > New query**, paste `supabase/schema.sql` and click **Run**.
3. Open **Project Settings > API**. Copy the **Project URL** and the **anon public** key into `config.js`.
4. Open **Authentication > URL Configuration**. Set **Site URL** to your GitHub Pages address and add it under **Redirect URLs**.
5. Commit `config.js`. Email sign-up and sign-in now work, and each person's planner syncs across their devices.

**Google sign-in (optional):** in **Authentication > Providers > Google**, turn it on and paste a Client ID and Secret from Google Cloud Console (APIs & Services > Credentials > OAuth client ID, type *Web application*). Use the callback URL that Supabase shows you as the authorized redirect URI.

Never put the **service_role** key in `config.js`. Only the anon key goes there.

## Genesis import

Students open Genesis > Gradebook, press Ctrl+P (Cmd+P on Mac), save as PDF, then pick **Import Genesis PDF** on the Grades page. The PDF is read in the browser and never uploaded. They untick anything that looks wrong before importing.
