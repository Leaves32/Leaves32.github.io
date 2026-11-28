# Leaves&Gohy Family

我们家的博客 · Our family blog · Blog gia đình — 中文 / English / Tiếng Việt

A static site (no build step) hosted on GitHub Pages. It has a family post feed and a
**SQL course**: 13 illustrated lessons, each with 3 exercises that run in the browser
(SQLite via [sql.js](https://sql.js.org)) with automatic grading and step-by-step solutions.

## 发新文章 · Add a post · Đăng bài mới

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
| `js/site.js` | Site name, tags and **blog posts** |
| `js/app.js` | Routing, language switch, SQL runner, exercise grading |
| `js/db.js` | Sample database used by the SQL course |
| `js/lessons-*.js` | SQL lessons and exercises (zh / en / vi); `lessons-4.js` uses the real database |
| `data/chinook.sqlite` | Real practice database — [Chinook](https://github.com/lerocha/chinook-database) by Luis Rocha, MIT license (`data/CHINOOK_LICENSE.md`) |
| `images/*.svg` | Lesson diagrams — regenerate with `python3 tools/make_diagrams.py` |
| `images/posts/` | Photos and videos for posts |

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
