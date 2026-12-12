// =====================================================================
//  Site settings & blog posts  ·  网站设置与文章  ·  Cài đặt & bài viết
// ---------------------------------------------------------------------
//  To publish a new post: copy one object in POSTS below, give it a new
//  unique `id`, a date, and write title / summary / body in zh, en, vi.
//  Newest posts appear first automatically. Images go in images/posts/.
//
//  发新文章：复制下面 POSTS 里的一个对象，改一个新的 id 和日期，
//  分别写中文 / 英文 / 越南语的标题、摘要和正文即可，最新的会自动排在最前。
//
//  Đăng bài mới: sao chép một mục trong POSTS, đặt `id` mới và ngày,
//  rồi viết tiêu đề / tóm tắt / nội dung bằng zh, en, vi.
// =====================================================================

const SITE = {
  title: { zh: "Leaves&Gohy Family", en: "Leaves&Gohy Family", vi: "Leaves&Gohy Family" },
  tagline: {
    zh: "记录我们一家的学习、生活和点点滴滴。",
    en: "Where our family writes down what we learn, make and live.",
    vi: "Nơi gia đình chúng tôi ghi lại những gì học được, làm được và trải qua.",
  },
  cover: "images/posts/nap-time.jpg",
};

// Tags shown on posts · 标签 · Thẻ
const TAGS = {
  family: { zh: "家庭", en: "Family", vi: "Gia đình" },
  learning: { zh: "学习", en: "Learning", vi: "Học tập" },
  sql: { zh: "SQL", en: "SQL", vi: "SQL" },
};

const POSTS = [
  {
    id: "family-moments",
    date: "2026-11-28",
    tags: ["family"],
    cover: "images/posts/nap-time.jpg",
    title: { zh: "家里的小日常", en: "Little moments at home", vi: "Những khoảnh khắc nhỏ ở nhà" },
    summary: {
      zh: "一张午睡照片和一段家里的小视频 —— 我们博客的第一批家庭回忆。",
      en: "A nap-time photo and a short video from home — the first family memories on our blog.",
      vi: "Một bức ảnh giấc ngủ trưa và một đoạn video ngắn ở nhà — những kỷ niệm gia đình đầu tiên trên blog.",
    },
    body: {
      zh: `<p>平凡的日子里最珍贵的，就是这些安安静静的小瞬间。</p>
<figure class="media"><img src="images/posts/nap-time.jpg" alt="午睡时光" loading="lazy"><figcaption>午睡时光，小狗也一起睡着了 🐶</figcaption></figure>
<figure class="media"><video src="images/posts/family-video.mp4" controls playsinline preload="metadata"></video><figcaption>家里的一个小片段 🎬</figcaption></figure>`,
      en: `<p>The most precious things are often the quiet little moments of ordinary days.</p>
<figure class="media"><img src="images/posts/nap-time.jpg" alt="Nap time" loading="lazy"><figcaption>Nap time — the pup fell asleep too 🐶</figcaption></figure>
<figure class="media"><video src="images/posts/family-video.mp4" controls playsinline preload="metadata"></video><figcaption>A little clip from home 🎬</figcaption></figure>`,
      vi: `<p>Điều quý giá nhất thường là những khoảnh khắc nhỏ bình yên trong những ngày bình thường.</p>
<figure class="media"><img src="images/posts/nap-time.jpg" alt="Giờ ngủ trưa" loading="lazy"><figcaption>Giờ ngủ trưa — cún con cũng ngủ thiếp đi 🐶</figcaption></figure>
<figure class="media"><video src="images/posts/family-video.mp4" controls playsinline preload="metadata"></video><figcaption>Một đoạn clip nhỏ ở nhà 🎬</figcaption></figure>`,
    },
  },
  {
    id: "welcome",
    date: "2026-11-28",
    tags: ["family"],
    title: { zh: "欢迎来到我们家的博客", en: "Welcome to our family blog", vi: "Chào mừng đến với blog gia đình" },
    summary: {
      zh: "这是我们家的小角落。以后我们会在这里分享学习笔记、生活记录和各种有趣的东西。",
      en: "This is our family's little corner of the internet. We'll share study notes, everyday moments and anything fun here.",
      vi: "Đây là góc nhỏ của gia đình trên mạng. Chúng tôi sẽ chia sẻ ghi chép học tập, khoảnh khắc thường ngày và mọi điều thú vị ở đây.",
    },
    body: {
      zh: `<p>你好！欢迎来到我们家的博客。</p>
<p>我们是一个说中文、英文和越南语的家庭，所以这里的每篇文章都会尽量提供三种语言，右上角可以随时切换。</p>
<p>第一个系列是 <a href="#/sql">SQL 学习笔记</a>：每个知识点都有图解和 3 道可以直接在浏览器里运行的练习题。以后还会有更多内容，敬请期待！</p>`,
      en: `<p>Hi! Welcome to our family blog.</p>
<p>We are a family that speaks Chinese, English and Vietnamese, so every post here tries to come in all three languages — switch any time in the top-right corner.</p>
<p>Our first series is <a href="#/sql">SQL Study Notes</a>: every topic has a diagram and three exercises you can run right in the browser. More is coming soon!</p>`,
      vi: `<p>Xin chào! Chào mừng bạn đến với blog gia đình chúng tôi.</p>
<p>Gia đình chúng tôi nói tiếng Trung, tiếng Anh và tiếng Việt, nên mỗi bài viết ở đây đều cố gắng có đủ ba ngôn ngữ — bạn có thể chuyển đổi bất cứ lúc nào ở góc trên bên phải.</p>
<p>Chuỗi bài đầu tiên là <a href="#/sql">Ghi chép học SQL</a>: mỗi chủ đề có hình minh họa và ba bài tập chạy ngay trên trình duyệt. Sắp tới sẽ còn nhiều nội dung nữa!</p>`,
    },
  },
  {
    id: "sql-series-launch",
    date: "2026-11-28",
    tags: ["learning", "sql"],
    title: { zh: "新系列：图解学 SQL", en: "New series: Learn SQL visually", vi: "Chuỗi bài mới: Học SQL bằng hình ảnh" },
    summary: {
      zh: "19 课 + 2 套第 1–6 课综合练习、2 套 JOIN 专项练习、2 个从零搭建的实战项目、104 道练习题，从 SELECT 一直学到建表、索引和事务，全部可以在浏览器里练习。",
      en: "19 lessons, 2 review sets, 2 JOIN drill sets, 2 build-from-scratch projects and 104 exercises — from SELECT all the way to tables, indexes and transactions, all practised in the browser.",
      vi: "19 bài học, 2 bộ ôn tập, 2 bộ luyện JOIN, 2 dự án tự xây từ đầu và 104 bài tập — từ SELECT đến tạo bảng, chỉ mục và giao dịch, tất cả luyện tập ngay trên trình duyệt.",
    },
    body: {
      zh: `<p>SQL 是和数据打交道最常用的语言。这个系列按照由浅入深的顺序整理：</p>
<ul><li>基础查询：SELECT、WHERE、ORDER BY、NULL</li><li>汇总分析：聚合函数、GROUP BY / HAVING</li><li>多表查询：INNER JOIN、LEFT JOIN、子查询</li><li>进阶技巧：CASE、CTE、窗口函数</li><li>修改数据：INSERT / UPDATE / DELETE</li></ul>
<p>每课都有一张原理图，三道练习题（入门 / 进阶 / 挑战），提交后自动判题，答案附带分步图解。<a href="#/sql">现在开始 →</a></p>`,
      en: `<p>SQL is the most common language for working with data. This series goes step by step:</p>
<ul><li>Basics: SELECT, WHERE, ORDER BY, NULL</li><li>Summaries: aggregate functions, GROUP BY / HAVING</li><li>Multiple tables: INNER JOIN, LEFT JOIN, subqueries</li><li>Advanced: CASE, CTEs, window functions</li><li>Changing data: INSERT / UPDATE / DELETE</li></ul>
<p>Each lesson has a diagram and three exercises (easy / medium / hard) with automatic grading and step-by-step illustrated solutions. <a href="#/sql">Start now →</a></p>`,
      vi: `<p>SQL là ngôn ngữ phổ biến nhất để làm việc với dữ liệu. Chuỗi bài này đi từng bước:</p>
<ul><li>Cơ bản: SELECT, WHERE, ORDER BY, NULL</li><li>Tổng hợp: hàm tổng hợp, GROUP BY / HAVING</li><li>Nhiều bảng: INNER JOIN, LEFT JOIN, truy vấn con</li><li>Nâng cao: CASE, CTE, hàm cửa sổ</li><li>Thay đổi dữ liệu: INSERT / UPDATE / DELETE</li></ul>
<p>Mỗi bài có một hình minh họa và ba bài tập (dễ / trung bình / khó), tự động chấm điểm và có lời giải minh họa từng bước. <a href="#/sql">Bắt đầu ngay →</a></p>`,
    },
  },
];
