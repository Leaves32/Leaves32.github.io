// SQL course · review after lesson 6 · two mixed questions on lessons 1–6 · 中文 / English / Tiếng Việt
// Inserted into LESSONS right after "group-by" (load this file after the lesson files).
var LESSONS = (typeof LESSONS !== "undefined" && LESSONS) || [];

(function () {
  const review = {
    id: "review-1-6",
    review: true,
    title: { zh: "综合练习（一）：第 1–6 课", en: "Review 1: lessons 1–6", vi: "Ôn tập 1: bài 1–6" },
    summary: {
      zh: "两道综合题，一次用上 SELECT、WHERE、ORDER BY、LIMIT、NULL、聚合函数和 GROUP BY / HAVING。",
      en: "Two mixed questions that use SELECT, WHERE, ORDER BY, LIMIT, NULL, aggregates and GROUP BY / HAVING together.",
      vi: "Hai câu hỏi tổng hợp dùng cùng lúc SELECT, WHERE, ORDER BY, LIMIT, NULL, hàm tổng hợp và GROUP BY / HAVING.",
    },
    sections: [
      {
        h: { zh: "动手前先复习一下顺序", en: "Before you start: the order of the clauses", vi: "Trước khi làm: thứ tự các mệnh đề" },
        html: {
          zh: "<p>前六课学的子句可以全部写进同一条查询里，但<b>书写顺序</b>是固定的：</p><p><code>SELECT</code> → <code>FROM</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>ORDER BY</code> → <code>LIMIT</code></p><p>数据库<b>执行</b>的顺序却不一样：先 FROM 找到表，WHERE 筛选行，GROUP BY 分组，HAVING 筛选组，然后才算 SELECT 里的列，最后 ORDER BY 排序、LIMIT 截取。所以：</p><ul><li>筛选<b>单行</b>的条件写在 WHERE，筛选<b>汇总结果</b>的条件写在 HAVING；</li><li>ORDER BY 可以用 SELECT 里起的别名，WHERE 不行。</li></ul><p>下面两道题没有标准的“一步到位”写法：先写出能跑的一小段，看结果对不对，再一点点往上加。</p>",
          en: "<p>Every clause from the first six lessons can go into one query, but the <b>writing order</b> is fixed:</p><p><code>SELECT</code> → <code>FROM</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>ORDER BY</code> → <code>LIMIT</code></p><p>The database <b>runs</b> them in a different order: FROM finds the table, WHERE filters rows, GROUP BY makes groups, HAVING filters groups, only then are the SELECT columns computed, and finally ORDER BY sorts and LIMIT cuts. So:</p><ul><li>conditions on <b>single rows</b> go in WHERE; conditions on <b>totals</b> go in HAVING;</li><li>ORDER BY may use an alias from SELECT; WHERE may not.</li></ul><p>Don't try to write these two in one go: write a small piece that runs, check the result, then add the next piece.</p>",
          vi: "<p>Mọi mệnh đề của sáu bài đầu có thể nằm chung trong một truy vấn, nhưng <b>thứ tự viết</b> là cố định:</p><p><code>SELECT</code> → <code>FROM</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>ORDER BY</code> → <code>LIMIT</code></p><p>Cơ sở dữ liệu lại <b>thực hiện</b> theo thứ tự khác: FROM tìm bảng, WHERE lọc dòng, GROUP BY chia nhóm, HAVING lọc nhóm, rồi mới tính các cột trong SELECT, cuối cùng ORDER BY sắp xếp và LIMIT cắt bớt. Vì vậy:</p><ul><li>điều kiện trên <b>từng dòng</b> viết ở WHERE; điều kiện trên <b>kết quả tổng hợp</b> viết ở HAVING;</li><li>ORDER BY dùng được bí danh trong SELECT; WHERE thì không.</li></ul><p>Đừng cố viết một lần là xong: hãy viết một đoạn nhỏ chạy được, xem kết quả, rồi thêm dần từng phần.</p>",
        },
        figure: "images/group_by.svg",
        caption: {
          zh: "<b>回顾：</b>WHERE 先筛掉不要的行，GROUP BY 再把剩下的行分组汇总，HAVING 最后筛掉不要的组。",
          en: "<b>Recap:</b> WHERE drops unwanted rows first, GROUP BY then summarises what's left, and HAVING finally drops unwanted groups.",
          vi: "<b>Ôn lại:</b> WHERE bỏ các dòng không cần trước, GROUP BY tổng hợp phần còn lại, cuối cùng HAVING bỏ các nhóm không cần.",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "订单综合分析", en: "Order analysis", vi: "Phân tích đơn hàng" },
        prompt: {
          zh: "只看 <b>2024-01-01 到 2024-05-31</b> 之间、并且状态<b>不是</b> <code>'cancelled'</code> 的订单，按 <code>category</code> 统计四列：<ul><li><code>category</code></li><li><code>order_count</code>：订单数</li><li><code>revenue</code>：销售额，即 <code>quantity * price</code> 的总和</li><li><code>avg_price</code>：平均单价 <code>AVG(price)</code>，保留 1 位小数</li></ul>只保留销售额<b>超过 1000</b> 的类别，按销售额从高到低排列。",
          en: "Look only at orders between <b>2024-01-01 and 2024-05-31</b> whose status is <b>not</b> <code>'cancelled'</code>. Per <code>category</code>, show four columns:<ul><li><code>category</code></li><li><code>order_count</code>: number of orders</li><li><code>revenue</code>: the sum of <code>quantity * price</code></li><li><code>avg_price</code>: the average unit price <code>AVG(price)</code>, rounded to 1 decimal</li></ul>Keep only categories with revenue <b>above 1000</b>, highest revenue first.",
          vi: "Chỉ xét các đơn từ <b>2024-01-01 đến 2024-05-31</b> và có trạng thái <b>khác</b> <code>'cancelled'</code>. Theo từng <code>category</code>, hiển thị bốn cột:<ul><li><code>category</code></li><li><code>order_count</code>: số đơn</li><li><code>revenue</code>: doanh thu, tức tổng <code>quantity * price</code></li><li><code>avg_price</code>: đơn giá trung bình <code>AVG(price)</code>, làm tròn 1 chữ số thập phân</li></ul>Chỉ giữ các loại có doanh thu <b>lớn hơn 1000</b>, doanh thu cao nhất xếp trước.",
        },
        hint: {
          zh: "分三步写：① 先 <code>SELECT * FROM orders WHERE order_date BETWEEN ... AND ... AND status != 'cancelled'</code> 看看剩下哪些行；② 再加 <code>GROUP BY category</code> 和四个汇总列；③ 最后加 <code>HAVING SUM(quantity * price) > 1000</code> 和 <code>ORDER BY revenue DESC</code>。保留小数用 <code>ROUND(AVG(price), 1)</code>。",
          en: "Build it in three steps: ① <code>SELECT * FROM orders WHERE order_date BETWEEN ... AND ... AND status != 'cancelled'</code> to see which rows are left; ② add <code>GROUP BY category</code> and the four summary columns; ③ add <code>HAVING SUM(quantity * price) > 1000</code> and <code>ORDER BY revenue DESC</code>. Round with <code>ROUND(AVG(price), 1)</code>.",
          vi: "Làm theo ba bước: ① <code>SELECT * FROM orders WHERE order_date BETWEEN ... AND ... AND status != 'cancelled'</code> để xem còn những dòng nào; ② thêm <code>GROUP BY category</code> và bốn cột tổng hợp; ③ thêm <code>HAVING SUM(quantity * price) > 1000</code> và <code>ORDER BY revenue DESC</code>. Làm tròn bằng <code>ROUND(AVG(price), 1)</code>.",
        },
        solution: "SELECT category,\n       COUNT(*)                AS order_count,\n       SUM(quantity * price)   AS revenue,\n       ROUND(AVG(price), 1)    AS avg_price\nFROM orders\nWHERE order_date BETWEEN '2024-01-01' AND '2024-05-31'\n  AND status != 'cancelled'\nGROUP BY category\nHAVING SUM(quantity * price) > 1000\nORDER BY revenue DESC;",
        ordered: true,
        steps: {
          zh: [
            "<b>WHERE（第 2 课）</b>：<code>BETWEEN</code> 去掉 6 月的订单 12，<code>status != 'cancelled'</code> 去掉订单 6（Bookshelf）。12 笔订单剩 10 笔。两个条件用 <code>AND</code> 连起来。",
            "<b>GROUP BY + 聚合（第 5、6 课）</b>：按类别分成 3 组。Electronics 5 笔，销售额 6999 + 198 + 899 + 3198 + 499 = 11793；Furniture 剩 2 笔（1299 + 259 = 1558）；Food 3 笔，只有 665。",
            "<b>HAVING（第 6 课）</b>：“销售额超过 1000”是对<b>组</b>的条件，所以写在 HAVING，不能写在 WHERE。Food 被筛掉。",
            "<b>ORDER BY（第 3 课）</b>：可以直接用别名 <code>revenue</code>，Electronics 在前。平均单价 Electronics = (6999 + 99 + 899 + 1599 + 499) ÷ 5 = 2019.0；Furniture = (1299 + 259) ÷ 2 = 779.0。",
            "常见错误：忘了排除 cancelled，Furniture 会多出 Bookshelf；忘了日期范围，Furniture 会多出 6 月的 Desk Chair。",
          ],
          en: [
            "<b>WHERE (lesson 2)</b>: <code>BETWEEN</code> drops June's order 12, and <code>status != 'cancelled'</code> drops order 6 (Bookshelf). 10 of the 12 orders remain. The two conditions are joined with <code>AND</code>.",
            "<b>GROUP BY + aggregates (lessons 5, 6)</b>: 3 groups by category. Electronics has 5 orders, revenue 6999 + 198 + 899 + 3198 + 499 = 11793; Furniture has 2 left (1299 + 259 = 1558); Food has 3 but only 665.",
            "<b>HAVING (lesson 6)</b>: “revenue above 1000” is a condition on a <b>group</b>, so it goes in HAVING, not WHERE. Food is dropped.",
            "<b>ORDER BY (lesson 3)</b>: it can use the alias <code>revenue</code>; Electronics comes first. Average price for Electronics = (6999 + 99 + 899 + 1599 + 499) ÷ 5 = 2019.0; Furniture = (1299 + 259) ÷ 2 = 779.0.",
            "Common mistakes: forgetting to exclude cancelled adds the Bookshelf to Furniture; forgetting the date range adds June's Desk Chair.",
          ],
          vi: [
            "<b>WHERE (bài 2)</b>: <code>BETWEEN</code> loại đơn 12 của tháng 6, còn <code>status != 'cancelled'</code> loại đơn 6 (Bookshelf). Còn lại 10 trong 12 đơn. Hai điều kiện nối bằng <code>AND</code>.",
            "<b>GROUP BY + hàm tổng hợp (bài 5, 6)</b>: chia 3 nhóm theo loại. Electronics có 5 đơn, doanh thu 6999 + 198 + 899 + 3198 + 499 = 11793; Furniture còn 2 đơn (1299 + 259 = 1558); Food có 3 đơn nhưng chỉ 665.",
            "<b>HAVING (bài 6)</b>: “doanh thu lớn hơn 1000” là điều kiện trên <b>nhóm</b>, nên viết ở HAVING chứ không phải WHERE. Food bị loại.",
            "<b>ORDER BY (bài 3)</b>: dùng được bí danh <code>revenue</code>; Electronics đứng đầu. Đơn giá trung bình của Electronics = (6999 + 99 + 899 + 1599 + 499) ÷ 5 = 2019.0; Furniture = (1299 + 259) ÷ 2 = 779.0.",
            "Lỗi hay gặp: quên loại cancelled thì Furniture có thêm Bookshelf; quên giới hạn ngày thì Furniture có thêm Desk Chair của tháng 6.",
          ],
        },
      },
      {
        title: { zh: "员工综合统计", en: "Staff summary", vi: "Thống kê nhân viên" },
        prompt: {
          zh: "只看 <b>2018-01-01 及以后</b>入职的员工，按部门统计四列：<ul><li><code>dept</code>：部门编号 <code>dept_id</code>，<b>没有部门（NULL）的显示为 0</b></li><li><code>headcount</code>：人数</li><li><code>with_email</code>：其中<b>有邮箱</b>的人数</li><li><code>max_salary</code>：最高工资</li></ul>按人数从多到少排；人数相同的，按 dept 从小到大。<b>只显示前 3 行</b>。",
          en: "Look only at employees hired <b>on or after 2018-01-01</b>. Per department, show four columns:<ul><li><code>dept</code>: the <code>dept_id</code>, <b>shown as 0 when it's NULL</b></li><li><code>headcount</code>: number of people</li><li><code>with_email</code>: how many of them <b>have an e-mail</b></li><li><code>max_salary</code>: the highest salary</li></ul>Sort by headcount, largest first; for equal headcounts, by dept ascending. <b>Show only the first 3 rows.</b>",
          vi: "Chỉ xét nhân viên vào làm <b>từ 2018-01-01 trở đi</b>. Theo từng phòng ban, hiển thị bốn cột:<ul><li><code>dept</code>: mã phòng ban <code>dept_id</code>, <b>nếu là NULL thì hiển thị 0</b></li><li><code>headcount</code>: số người</li><li><code>with_email</code>: số người <b>có email</b> trong đó</li><li><code>max_salary</code>: lương cao nhất</li></ul>Sắp theo số người từ nhiều đến ít; bằng nhau thì theo dept tăng dần. <b>Chỉ hiển thị 3 dòng đầu.</b>",
        },
        hint: {
          zh: "NULL 变 0 用 <code>COALESCE(dept_id, 0)</code>（第 4 课）。数“有邮箱的人”可以用 <code>COUNT(email)</code>——它会自动跳过 NULL，而 <code>COUNT(*)</code> 不会。最后 <code>ORDER BY headcount DESC, dept</code> 再 <code>LIMIT 3</code>。",
          en: "Turn NULL into 0 with <code>COALESCE(dept_id, 0)</code> (lesson 4). To count people with an e-mail, use <code>COUNT(email)</code> — it skips NULLs, while <code>COUNT(*)</code> doesn't. Finish with <code>ORDER BY headcount DESC, dept</code> and <code>LIMIT 3</code>.",
          vi: "Đổi NULL thành 0 bằng <code>COALESCE(dept_id, 0)</code> (bài 4). Để đếm người có email, dùng <code>COUNT(email)</code> — nó bỏ qua NULL, còn <code>COUNT(*)</code> thì không. Kết thúc bằng <code>ORDER BY headcount DESC, dept</code> và <code>LIMIT 3</code>.",
        },
        solution: "SELECT COALESCE(dept_id, 0) AS dept,\n       COUNT(*)              AS headcount,\n       COUNT(email)          AS with_email,\n       MAX(salary)           AS max_salary\nFROM employees\nWHERE hire_date >= '2018-01-01'\nGROUP BY dept\nORDER BY headcount DESC, dept\nLIMIT 3;",
        ordered: true,
        steps: {
          zh: [
            "<b>WHERE（第 2 课）</b>：日期是 <code>'YYYY-MM-DD'</code> 文字，可以直接比大小。<code>hire_date >= '2018-01-01'</code> 去掉 2017 年的 David 和 2016 年的 Henry，剩 8 人。",
            "<b>NULL（第 4 课）</b>：实习生 Jack 没有部门，<code>COALESCE(dept_id, 0)</code> 让他归到 0 号。邮箱也有 NULL：<code>COUNT(email)</code> 只数有邮箱的人。",
            "<b>GROUP BY + 聚合（第 5、6 课）</b>：部门 1 有 Alice、Bob、Carol 3 人，其中 2 人有邮箱，最高 28000；部门 3 有 Frank、Grace 2 人，1 人有邮箱；部门 0、2、4 各 1 人。",
            "<b>ORDER BY + LIMIT（第 3 课）</b>：先按人数降序，部门 1（3 人）、部门 3（2 人）；剩下 0、2、4 都是 1 人，按 dept 升序，0 号排在最前，所以第 3 行是 Jack 所在的 0 号。",
            "如果没用 COALESCE，NULL 在升序排序中也会排在最前，第 3 行的 dept 会显示 NULL 而不是 0，判题会算错。",
          ],
          en: [
            "<b>WHERE (lesson 2)</b>: dates are <code>'YYYY-MM-DD'</code> text, so they compare directly. <code>hire_date >= '2018-01-01'</code> drops David (2017) and Henry (2016), leaving 8 people.",
            "<b>NULL (lesson 4)</b>: Jack the intern has no department; <code>COALESCE(dept_id, 0)</code> puts him under 0. E-mails have NULLs too: <code>COUNT(email)</code> counts only people who have one.",
            "<b>GROUP BY + aggregates (lessons 5, 6)</b>: dept 1 has Alice, Bob and Carol — 3 people, 2 with e-mail, top salary 28000; dept 3 has Frank and Grace — 2 people, 1 with e-mail; depts 0, 2 and 4 have 1 person each.",
            "<b>ORDER BY + LIMIT (lesson 3)</b>: by headcount first — dept 1 (3), dept 3 (2); 0, 2 and 4 tie at 1, so dept ascending puts 0 first, and the 3rd row is Jack's dept 0.",
            "Without COALESCE, NULL would also sort first, but the 3rd row would show NULL instead of 0 and the grader would mark it wrong.",
          ],
          vi: [
            "<b>WHERE (bài 2)</b>: ngày là chuỗi <code>'YYYY-MM-DD'</code> nên so sánh trực tiếp được. <code>hire_date >= '2018-01-01'</code> loại David (2017) và Henry (2016), còn 8 người.",
            "<b>NULL (bài 4)</b>: thực tập sinh Jack không có phòng ban; <code>COALESCE(dept_id, 0)</code> xếp anh vào mã 0. Email cũng có NULL: <code>COUNT(email)</code> chỉ đếm người có email.",
            "<b>GROUP BY + hàm tổng hợp (bài 5, 6)</b>: phòng 1 có Alice, Bob, Carol — 3 người, 2 người có email, lương cao nhất 28000; phòng 3 có Frank, Grace — 2 người, 1 người có email; phòng 0, 2, 4 mỗi phòng 1 người.",
            "<b>ORDER BY + LIMIT (bài 3)</b>: sắp theo số người trước — phòng 1 (3), phòng 3 (2); 0, 2, 4 cùng 1 người nên xếp dept tăng dần, 0 đứng đầu, vậy dòng thứ 3 là phòng 0 của Jack.",
            "Nếu không dùng COALESCE, NULL cũng xếp đầu nhưng dòng thứ 3 sẽ hiện NULL thay vì 0 và bị chấm sai.",
          ],
        },
      },
    ],
  };

  const at = LESSONS.findIndex((l) => l.id === "group-by");
  LESSONS.splice(at >= 0 ? at + 1 : LESSONS.length, 0, review);
})();

if (typeof module !== "undefined") module.exports = { LESSONS };
