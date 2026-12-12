# Leaves&Gohy Family

我们家的博客 · Our family blog · Blog gia đình — 中文 / English / Tiếng Việt

A static site (no build step) hosted on GitHub Pages. It has a family post feed and a
**SQL course**: 19 illustrated lessons (two of them on the real Chinook database) with 3 exercises
each, plus 2 projects where the learner builds a database from an empty file step by step —
two review sets after lesson 6 and two JOIN drill sets (24 questions, easy to hard) after the
JOIN lessons — 104 exercises in all. Everything runs in the browser (SQLite via [sql.js](https://sql.js.org)) with automatic
grading and step-by-step solutions.

Family members can also **post, upload photos/videos and comment right on the website** once the
live posting database is set up (below). Until then everything still works from `js/site.js`.

## 在网站上发文章 · Post from the website · Đăng bài trên web

After the one-time setup below, family members click **写文章 / New post / Viết bài** in the sidebar,
sign in, write in any of the three languages, add photos or videos, and publish. Everyone can read;
only family can post and comment; each person can delete their own posts and comments.

### One-time setup (about 10 minutes, free)

1. Sign up at [supabase.com](https://supabase.com) and create a new project (any name, any region close to you).
2. **SQL Editor → New query**: paste [`supabase/setup.sql`](supabase/setup.sql), change the two example
   rows in the `insert into public.family` part to real family emails + display names, and click **Run**.
3. **Authentication → Sign In / Providers**: turn **off** "Allow new users to sign up".
   (Accounts are created by you, so strangers can't make one.)
4. **Authentication → Users → Add user → Create new user**: for each family member enter their email and a
   password, tick **Auto Confirm User**. Use the same emails as in step 2.
5. **Project Settings → API** (or **Connect**): copy the **Project URL** and the **anon / publishable** key into
   [`js/config.js`](js/config.js). Never use the `service_role` / secret key.
6. Commit and push. The sign-in link appears in the sidebar.

To add someone later: add a row to `public.family` (Table Editor) **and** create their user (step 4).
To change a password: Authentication → Users → … → Reset / change password.

Free plan limits: 500 MB database, 1 GB file storage, 50 MB per file. Photos are shrunk to ≤1600 px
in the browser (and their location data removed) before uploading, so 1 GB holds thousands of photos;
videos use the most space. Free projects pause after 7 days with no visits — open the dashboard to wake it.

## 学习进度 · Study progress · Tiến độ học

Uses the same database (no extra setup if `setup.sql` was run after this feature was added — if you ran
an older copy, just run the whole file again; it is safe to re-run). When a family member is signed in:

- every exercise they solve is saved to their account, so progress follows them to any device
  (anything solved on the device before signing in is uploaded the first time they sign in);
- wrong checks and opened answers are counted too;
- **学习进度 / Study progress** in the sidebar shows everyone's progress: how many solved, solved today,
  last active, the exercises they're stuck on (tried but not solved), and a lesson-by-lesson grid.

Only signed-in family can see this page; visitors can't. Each person can only save their own progress.

## 用代码发文章 · Add a post in code · Đăng bài bằng mã

1. Put photos / videos in `images/posts/` (use `.jpg` / `.mp4` for best browser support).
2. Open `js/site.js`, copy one object in `POSTS`, give it a new `id` and `date`,
   and fill `title`, `summary`, `body` in `zh`, `en`, `vi`. Newest posts show first.
3. Commit and push — GitHub Pages updates in about a minute.

```bash
git add -A && git commit -m "New post" && git push
```

## Files

| Path | What |
| --- | --- |
| `index.html` | Page shell |
| `css/style.css` | Styles (light + dark mode) |
| `js/site.js` | Site name, tags and **blog posts** written in code |
| `js/config.js` | Supabase project URL + public key for posting from the website |
| `supabase/setup.sql` | Tables, security rules and photo storage for the live database (posts, comments, study progress) |
| `js/app.js` | Routing, language switch, SQL runner, exercise grading, sign-in / posting / comments / shared study progress |
| `js/db.js` | Sample database used by the SQL course |
| `js/lessons-*.js` | SQL lessons and exercises (zh / en / vi); `lessons-5.js` uses the real database, `lessons-6.js` holds the two projects |
| `js/review-*.js`, `js/join-drill.js` | Extra practice: reviews of lessons 1–6, and the two JOIN drill sets |
| `js/rewards.js` | Points, schnauzer levels, streaks, badges, confetti and sounds |
| `js/schnauzer.js` | Draws the schnauzer mascot (8 stages, 4 moods) as SVG |
| `js/sql-help.js` | Friendly explanations for common SQLite errors |
| `data/chinook.sqlite` | Real practice database — [Chinook](https://github.com/lerocha/chinook-database) by Luis Rocha, MIT license (`data/CHINOOK_LICENSE.md`) |
| `images/*.svg` | Lesson diagrams — regenerate with `python3 tools/make_diagrams.py` |
| `images/posts/` | Photos and videos for posts |

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
