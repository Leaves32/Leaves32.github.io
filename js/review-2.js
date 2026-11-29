// SQL course · review 2 after lesson 6 · one small exercise per lesson + two find-the-bug questions · 中文 / English / Tiếng Việt
// Inserted right after "review-1-6" (load this file after review-1.js).
var LESSONS = (typeof LESSONS !== "undefined" && LESSONS) || [];

(function () {
  const row = (c) => "<tr><td>" + c.join("</td><td>") + "</td></tr>";
  const cheat = (head, rows) => '<div class="result-wrap data-wrap"><table class="result cheat"><thead><tr><th>' + head.join("</th><th>") + "</th></tr></thead><tbody>" + rows.map(row).join("") + "</tbody></table></div>";

  const review = {
    id: "review-1-6-b",
    review: true,
    title: { zh: "综合练习（二）：巩固第 1–6 课", en: "Review 2: lessons 1–6 again", vi: "Ôn tập 2: củng cố bài 1–6" },
    summary: {
      zh: "一张速查表，每课一道小练习，再加两道“找错”题，把前六课真正消化掉。",
      en: "A cheat sheet, one small exercise per lesson, and two find-the-bug questions to make lessons 1–6 really stick.",
      vi: "Một bảng tra nhanh, mỗi bài một bài tập nhỏ, thêm hai câu “tìm lỗi” để thật sự nắm chắc bài 1–6.",
    },
    sections: [
      {
        h: { zh: "速查表", en: "Cheat sheet", vi: "Bảng tra nhanh" },
        html: {
          zh: cheat(["课", "写法", "一句话"], [
            ["1", "<code>SELECT 列, 列 * 12 AS 别名 FROM 表</code>", "选哪些列，可以计算，可以起名字"],
            ["2", "<code>WHERE 条件 AND / OR 条件</code>", "筛选行。<code>BETWEEN a AND b</code> 包含两端；<code>IN (1, 3)</code> 等于其中任意一个；<code>LIKE 'A%'</code> 以 A 开头"],
            ["3", "<code>ORDER BY 列 DESC, 列</code> · <code>LIMIT n</code> · <code>DISTINCT</code>", "排序（默认从小到大）、只要前 n 行、去掉重复"],
            ["4", "<code>IS NULL</code> · <code>IS NOT NULL</code> · <code>COALESCE(列, 默认值)</code>", "NULL 不能用 = 或 != 比较；COALESCE 把 NULL 换成别的值"],
            ["5", "<code>COUNT(*)</code> · <code>COUNT(列)</code> · <code>SUM AVG MAX MIN</code>", "把很多行汇总成一个数。<code>COUNT(列)</code> 不数 NULL"],
            ["6", "<code>GROUP BY 列 HAVING 条件</code>", "先分组再汇总；筛选汇总结果用 HAVING"],
          ]) + '<p><b>⚠️ 最常见的 4 个错误</b></p><ol><li><code>= NULL</code> / <code>!= NULL</code> 永远查不到，要写 <code>IS NULL</code> / <code>IS NOT NULL</code>。</li><li>聚合函数写进 WHERE：<code>WHERE COUNT(*) > 1</code> 会报错，要放进 HAVING。</li><li>ORDER BY 忘了写 <code>DESC</code>：“最高 / 最新 / 最多”要从大到小排。</li><li>文字和日期忘了加单引号：<code>WHERE city = Shanghai</code> 会被当成列名。</li></ol>',
          en: cheat(["Lesson", "Syntax", "In one line"], [
            ["1", "<code>SELECT col, col * 12 AS alias FROM table</code>", "pick columns; you can calculate and rename"],
            ["2", "<code>WHERE cond AND / OR cond</code>", "filter rows. <code>BETWEEN a AND b</code> includes both ends; <code>IN (1, 3)</code> means any of them; <code>LIKE 'A%'</code> starts with A"],
            ["3", "<code>ORDER BY col DESC, col</code> · <code>LIMIT n</code> · <code>DISTINCT</code>", "sort (smallest first by default), keep the first n rows, remove duplicates"],
            ["4", "<code>IS NULL</code> · <code>IS NOT NULL</code> · <code>COALESCE(col, fallback)</code>", "NULL can't be compared with = or !=; COALESCE swaps NULL for another value"],
            ["5", "<code>COUNT(*)</code> · <code>COUNT(col)</code> · <code>SUM AVG MAX MIN</code>", "squash many rows into one number. <code>COUNT(col)</code> skips NULLs"],
            ["6", "<code>GROUP BY col HAVING cond</code>", "make groups, then summarise; filter the totals with HAVING"],
          ]) + '<p><b>⚠️ The 4 most common mistakes</b></p><ol><li><code>= NULL</code> / <code>!= NULL</code> never match — write <code>IS NULL</code> / <code>IS NOT NULL</code>.</li><li>Aggregates in WHERE: <code>WHERE COUNT(*) > 1</code> is an error; it belongs in HAVING.</li><li>Forgetting <code>DESC</code>: “highest / newest / most” means largest first.</li><li>Missing single quotes around text and dates: <code>WHERE city = Shanghai</code> is read as a column name.</li></ol>',
          vi: cheat(["Bài", "Cú pháp", "Một câu tóm tắt"], [
            ["1", "<code>SELECT cột, cột * 12 AS bí_danh FROM bảng</code>", "chọn cột; có thể tính toán và đặt tên"],
            ["2", "<code>WHERE đk AND / OR đk</code>", "lọc dòng. <code>BETWEEN a AND b</code> gồm cả hai đầu; <code>IN (1, 3)</code> là bằng một trong các giá trị; <code>LIKE 'A%'</code> bắt đầu bằng A"],
            ["3", "<code>ORDER BY cột DESC, cột</code> · <code>LIMIT n</code> · <code>DISTINCT</code>", "sắp xếp (mặc định nhỏ trước), lấy n dòng đầu, bỏ trùng"],
            ["4", "<code>IS NULL</code> · <code>IS NOT NULL</code> · <code>COALESCE(cột, mặc_định)</code>", "NULL không so sánh được bằng = hay !=; COALESCE thay NULL bằng giá trị khác"],
            ["5", "<code>COUNT(*)</code> · <code>COUNT(cột)</code> · <code>SUM AVG MAX MIN</code>", "gộp nhiều dòng thành một số. <code>COUNT(cột)</code> bỏ qua NULL"],
            ["6", "<code>GROUP BY cột HAVING đk</code>", "chia nhóm rồi tổng hợp; lọc kết quả tổng hợp bằng HAVING"],
          ]) + '<p><b>⚠️ 4 lỗi hay gặp nhất</b></p><ol><li><code>= NULL</code> / <code>!= NULL</code> không bao giờ khớp — phải viết <code>IS NULL</code> / <code>IS NOT NULL</code>.</li><li>Đặt hàm tổng hợp trong WHERE: <code>WHERE COUNT(*) > 1</code> sẽ báo lỗi; phải đặt trong HAVING.</li><li>Quên <code>DESC</code>: “cao nhất / mới nhất / nhiều nhất” là xếp lớn trước.</li><li>Quên nháy đơn quanh chuỗi và ngày: <code>WHERE city = Shanghai</code> bị hiểu là tên cột.</li></ol>',
        },
        callout: {
          zh: "<b>💡 今天怎么练</b>每道题先<b>不看提示</b>自己写，答错了先看报错和提示再改；同一道题错了两次以上，就回到对应的那一课（题目标题里写了第几课）重新看一遍例子，再回来做。",
          en: "<b>💡 How to practise today</b>Write each answer <b>without the hint</b> first. If it's wrong, read the error and the hint, then fix it. If the same question goes wrong twice, go back to that lesson (its number is in the title), re-run the examples, then try again.",
          vi: "<b>💡 Hôm nay luyện thế nào</b>Tự viết từng câu <b>khi chưa xem gợi ý</b>. Sai thì đọc thông báo lỗi và gợi ý rồi sửa. Nếu một câu sai từ hai lần trở lên, hãy quay lại bài tương ứng (số bài ghi trong tiêu đề), chạy lại các ví dụ, rồi làm lại.",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "第 1 课 · 算年薪", en: "Lesson 1 · Annual salary", vi: "Bài 1 · Lương cả năm" },
        prompt: {
          zh: "列出部门 2（<code>dept_id = 2</code>）员工的 <code>name</code>、<code>salary</code>，以及年薪 <code>annual</code>（月薪 × 12）。",
          en: "For employees in department 2 (<code>dept_id = 2</code>), show <code>name</code>, <code>salary</code> and the yearly pay <code>annual</code> (monthly salary × 12).",
          vi: "Với nhân viên phòng 2 (<code>dept_id = 2</code>), hiển thị <code>name</code>, <code>salary</code> và lương cả năm <code>annual</code> (lương tháng × 12).",
        },
        hint: { zh: "<code>salary * 12 AS annual</code>", en: "<code>salary * 12 AS annual</code>", vi: "<code>salary * 12 AS annual</code>" },
        solution: "SELECT name, salary, salary * 12 AS annual\nFROM employees\nWHERE dept_id = 2;",
        steps: {
          zh: ["SELECT 里不只能写列名，还能写算式：<code>salary * 12</code>。", "<code>AS annual</code> 给算出来的列起名字，不然列名会是 “salary * 12”。", "部门 2 只有 David（240000）和 Emma（180000）。"],
          en: ["SELECT can hold calculations, not just column names: <code>salary * 12</code>.", "<code>AS annual</code> names the calculated column; otherwise it would be called “salary * 12”.", "Department 2 has only David (240000) and Emma (180000)."],
          vi: ["Trong SELECT không chỉ ghi tên cột mà còn có thể tính toán: <code>salary * 12</code>.", "<code>AS annual</code> đặt tên cho cột tính ra; nếu không, tên cột sẽ là “salary * 12”.", "Phòng 2 chỉ có David (240000) và Emma (180000)."],
        },
      },
      {
        title: { zh: "第 2 课 · 工资区间 + 部门", en: "Lesson 2 · Salary range + department", vi: "Bài 2 · Khoảng lương + phòng ban" },
        prompt: {
          zh: "找出工资在 12000 到 20000 之间（<b>包含</b>两端），并且在部门 1 <b>或</b>部门 3 的员工。显示 <code>name</code>、<code>dept_id</code>、<code>salary</code>，按工资从低到高。",
          en: "Find employees whose salary is between 12000 and 20000 (<b>both included</b>) and who are in department 1 <b>or</b> 3. Show <code>name</code>, <code>dept_id</code>, <code>salary</code>, lowest salary first.",
          vi: "Tìm nhân viên có lương từ 12000 đến 20000 (<b>gồm cả hai đầu</b>) và thuộc phòng 1 <b>hoặc</b> phòng 3. Hiển thị <code>name</code>, <code>dept_id</code>, <code>salary</code>, lương thấp nhất trước.",
        },
        hint: { zh: "<code>salary BETWEEN 12000 AND 20000 AND dept_id IN (1, 3)</code>", en: "<code>salary BETWEEN 12000 AND 20000 AND dept_id IN (1, 3)</code>", vi: "<code>salary BETWEEN 12000 AND 20000 AND dept_id IN (1, 3)</code>" },
        solution: "SELECT name, dept_id, salary\nFROM employees\nWHERE salary BETWEEN 12000 AND 20000\n  AND dept_id IN (1, 3)\nORDER BY salary;",
        ordered: true,
        steps: {
          zh: ["<code>BETWEEN 12000 AND 20000</code> 包含两端，所以工资正好 12000 的 Frank 也算。", "“部门 1 或 3”用 <code>IN (1, 3)</code> 最简单。如果写成 <code>dept_id = 1 OR dept_id = 3</code>，要加括号：<code>AND (dept_id = 1 OR dept_id = 3)</code>，因为 AND 比 OR 先算。", "结果：Frank 12000、Grace 13500、Bob 18000。Carol 21000 超出范围，David 20000 在部门 2。"],
          en: ["<code>BETWEEN 12000 AND 20000</code> includes both ends, so Frank at exactly 12000 counts.", "“Department 1 or 3” is simplest as <code>IN (1, 3)</code>. With <code>dept_id = 1 OR dept_id = 3</code> you need brackets — <code>AND (dept_id = 1 OR dept_id = 3)</code> — because AND is worked out before OR.", "Result: Frank 12000, Grace 13500, Bob 18000. Carol (21000) is out of range and David (20000) is in department 2."],
          vi: ["<code>BETWEEN 12000 AND 20000</code> gồm cả hai đầu, nên Frank lương đúng 12000 cũng được tính.", "“Phòng 1 hoặc 3” viết gọn nhất là <code>IN (1, 3)</code>. Nếu viết <code>dept_id = 1 OR dept_id = 3</code> thì cần ngoặc — <code>AND (dept_id = 1 OR dept_id = 3)</code> — vì AND được tính trước OR.", "Kết quả: Frank 12000, Grace 13500, Bob 18000. Carol (21000) vượt khoảng, còn David (20000) ở phòng 2."],
        },
      },
      {
        title: { zh: "第 3 课 · 有哪些职位", en: "Lesson 3 · Which job titles exist", vi: "Bài 3 · Có những chức danh nào" },
        prompt: {
          zh: "列出公司里所有<b>不重复</b>的职位 <code>title</code>，按字母顺序排列。",
          en: "List every <b>distinct</b> job <code>title</code> in the company, in alphabetical order.",
          vi: "Liệt kê mọi chức danh <code>title</code> <b>không trùng lặp</b> trong công ty, theo thứ tự chữ cái.",
        },
        hint: { zh: "<code>SELECT DISTINCT title ... ORDER BY title</code>", en: "<code>SELECT DISTINCT title ... ORDER BY title</code>", vi: "<code>SELECT DISTINCT title ... ORDER BY title</code>" },
        solution: "SELECT DISTINCT title\nFROM employees\nORDER BY title;",
        ordered: true,
        steps: {
          zh: ["10 个员工里，Engineer 和 Sales Rep 各出现两次。", "<code>DISTINCT</code> 紧跟在 SELECT 后面，把完全相同的行合并成一行，剩 8 个职位。", "<code>ORDER BY title</code> 默认从小到大，文字就是按字母顺序。"],
          en: ["Among the 10 employees, Engineer and Sales Rep each appear twice.", "<code>DISTINCT</code> goes right after SELECT and merges identical rows into one, leaving 8 titles.", "<code>ORDER BY title</code> sorts smallest first, which for text means alphabetical."],
          vi: ["Trong 10 nhân viên, Engineer và Sales Rep mỗi chức danh xuất hiện hai lần.", "<code>DISTINCT</code> đặt ngay sau SELECT, gộp các dòng giống hệt nhau làm một, còn 8 chức danh.", "<code>ORDER BY title</code> mặc định xếp nhỏ trước, với chữ nghĩa là theo bảng chữ cái."],
        },
      },
      {
        title: { zh: "第 3 课 · 最新入职的 3 人", en: "Lesson 3 · The 3 newest hires", vi: "Bài 3 · 3 người mới vào nhất" },
        prompt: {
          zh: "找出<b>最近</b>入职的 3 位员工，显示 <code>name</code> 和 <code>hire_date</code>，最新的在最前面。",
          en: "Find the 3 <b>most recently</b> hired employees. Show <code>name</code> and <code>hire_date</code>, newest first.",
          vi: "Tìm 3 nhân viên vào làm <b>gần đây nhất</b>. Hiển thị <code>name</code> và <code>hire_date</code>, người mới nhất trước.",
        },
        hint: { zh: "“最新”= 日期最大 → <code>ORDER BY hire_date DESC LIMIT 3</code>", en: "“Newest” = largest date → <code>ORDER BY hire_date DESC LIMIT 3</code>", vi: "“Mới nhất” = ngày lớn nhất → <code>ORDER BY hire_date DESC LIMIT 3</code>" },
        solution: "SELECT name, hire_date\nFROM employees\nORDER BY hire_date DESC\nLIMIT 3;",
        ordered: true,
        steps: {
          zh: ["日期是 'YYYY-MM-DD' 格式的文字，越新的日期越“大”。", "<code>DESC</code> 从大到小排，最新的排最前；忘了 DESC 就会变成最早入职的 3 人。", "<code>LIMIT 3</code> 永远写在最后：Jack（2024）、Ivy（2023）、Frank（2022）。"],
          en: ["Dates are 'YYYY-MM-DD' text, so a newer date is a “larger” value.", "<code>DESC</code> sorts largest first, so the newest come first; without DESC you'd get the 3 earliest hires.", "<code>LIMIT 3</code> always goes last: Jack (2024), Ivy (2023), Frank (2022)."],
          vi: ["Ngày là chuỗi dạng 'YYYY-MM-DD', nên ngày càng mới thì giá trị càng “lớn”.", "<code>DESC</code> xếp lớn trước nên người mới nhất đứng đầu; quên DESC sẽ ra 3 người vào sớm nhất.", "<code>LIMIT 3</code> luôn đặt cuối cùng: Jack (2024), Ivy (2023), Frank (2022)."],
        },
      },
      {
        title: { zh: "第 4 课 · 信息不全的员工", en: "Lesson 4 · Missing information", vi: "Bài 4 · Thiếu thông tin" },
        prompt: {
          zh: "找出<b>没有邮箱</b>或者<b>没有经理</b>（<code>manager_id</code> 为空）的员工。显示 <code>name</code> 和 <code>email</code>，邮箱为空时显示 <code>'(none)'</code>。",
          en: "Find employees with <b>no e-mail</b> or <b>no manager</b> (<code>manager_id</code> is empty). Show <code>name</code> and <code>email</code>, showing <code>'(none)'</code> when the e-mail is empty.",
          vi: "Tìm nhân viên <b>không có email</b> hoặc <b>không có quản lý</b> (<code>manager_id</code> trống). Hiển thị <code>name</code> và <code>email</code>, email trống thì hiện <code>'(none)'</code>.",
        },
        hint: { zh: "<code>WHERE email IS NULL OR manager_id IS NULL</code>，显示用 <code>COALESCE(email, '(none)') AS email</code>。", en: "<code>WHERE email IS NULL OR manager_id IS NULL</code>, and show <code>COALESCE(email, '(none)') AS email</code>.", vi: "<code>WHERE email IS NULL OR manager_id IS NULL</code>, và hiển thị <code>COALESCE(email, '(none)') AS email</code>." },
        solution: "SELECT name,\n       COALESCE(email, '(none)') AS email\nFROM employees\nWHERE email IS NULL\n   OR manager_id IS NULL;",
        steps: {
          zh: ["判断空值只能用 <code>IS NULL</code>；写 <code>email = NULL</code> 一行都查不到。", "<code>OR</code>：两个条件满足一个就行。没邮箱的有 Carol、Frank、Jack；没经理的有 Alice、David、Henry、Ivy，一共 7 人。", "<code>COALESCE(email, '(none)')</code> 只改变<b>显示</b>，不会改表里的数据。"],
          en: ["Empty values can only be tested with <code>IS NULL</code>; <code>email = NULL</code> matches nothing.", "<code>OR</code>: either condition is enough. No e-mail: Carol, Frank, Jack; no manager: Alice, David, Henry, Ivy — 7 people.", "<code>COALESCE(email, '(none)')</code> only changes what's <b>shown</b>, not the data in the table."],
          vi: ["Giá trị trống chỉ kiểm tra được bằng <code>IS NULL</code>; <code>email = NULL</code> không khớp dòng nào.", "<code>OR</code>: thỏa một điều kiện là đủ. Không email: Carol, Frank, Jack; không quản lý: Alice, David, Henry, Ivy — 7 người.", "<code>COALESCE(email, '(none)')</code> chỉ đổi cách <b>hiển thị</b>, không đổi dữ liệu trong bảng."],
        },
      },
      {
        title: { zh: "第 5 课 · 一行看全公司", en: "Lesson 5 · The company in one row", vi: "Bài 5 · Cả công ty trong một dòng" },
        prompt: {
          zh: "用<b>一行</b>结果概括全体员工，四列：<code>total</code>（总人数）、<code>with_email</code>（有邮箱的人数）、<code>avg_salary</code>（平均工资，四舍五入到整数）、<code>gap</code>（最高工资减最低工资）。",
          en: "Summarise all employees in <b>one row</b>, four columns: <code>total</code> (number of people), <code>with_email</code> (how many have an e-mail), <code>avg_salary</code> (average salary rounded to a whole number), <code>gap</code> (highest salary minus lowest).",
          vi: "Tóm tắt toàn bộ nhân viên trong <b>một dòng</b>, bốn cột: <code>total</code> (tổng số người), <code>with_email</code> (số người có email), <code>avg_salary</code> (lương trung bình làm tròn thành số nguyên), <code>gap</code> (lương cao nhất trừ lương thấp nhất).",
        },
        hint: { zh: "<code>COUNT(*)</code>、<code>COUNT(email)</code>、<code>ROUND(AVG(salary))</code>、<code>MAX(salary) - MIN(salary)</code>，不需要 GROUP BY。", en: "<code>COUNT(*)</code>, <code>COUNT(email)</code>, <code>ROUND(AVG(salary))</code>, <code>MAX(salary) - MIN(salary)</code> — no GROUP BY needed.", vi: "<code>COUNT(*)</code>, <code>COUNT(email)</code>, <code>ROUND(AVG(salary))</code>, <code>MAX(salary) - MIN(salary)</code> — không cần GROUP BY." },
        solution: "SELECT COUNT(*)                  AS total,\n       COUNT(email)              AS with_email,\n       ROUND(AVG(salary))        AS avg_salary,\n       MAX(salary) - MIN(salary) AS gap\nFROM employees;",
        steps: {
          zh: ["没有 GROUP BY 时，聚合函数把<b>整张表</b>当成一组，所以结果只有一行。", "<code>COUNT(*)</code> 数行数 = 10；<code>COUNT(email)</code> 跳过 NULL = 7。", "平均工资 167500 ÷ 10 = 16750；聚合结果还能互相计算：28000 − 6000 = 22000。"],
          en: ["Without GROUP BY, aggregates treat the <b>whole table</b> as one group, so there's exactly one row.", "<code>COUNT(*)</code> counts rows = 10; <code>COUNT(email)</code> skips NULLs = 7.", "Average salary 167500 ÷ 10 = 16750; aggregates can be combined in arithmetic: 28000 − 6000 = 22000."],
          vi: ["Không có GROUP BY thì hàm tổng hợp coi <b>cả bảng</b> là một nhóm, nên kết quả chỉ có một dòng.", "<code>COUNT(*)</code> đếm dòng = 10; <code>COUNT(email)</code> bỏ qua NULL = 7.", "Lương trung bình 167500 ÷ 10 = 16750; các kết quả tổng hợp còn tính toán với nhau được: 28000 − 6000 = 22000."],
        },
      },
      {
        title: { zh: "第 6 课 · 各状态的订单", en: "Lesson 6 · Orders by status", vi: "Bài 6 · Đơn hàng theo trạng thái" },
        prompt: {
          zh: "按订单状态 <code>status</code> 分组，显示 <code>status</code>、订单数 <code>orders</code> 和商品总件数 <code>items</code>（<code>quantity</code> 的和）。按订单数从多到少；订单数一样的，按 status 字母顺序。",
          en: "Group orders by <code>status</code> and show <code>status</code>, the number of orders <code>orders</code>, and the total number of items <code>items</code> (sum of <code>quantity</code>). Most orders first; for ties, status alphabetically.",
          vi: "Nhóm đơn hàng theo <code>status</code>, hiển thị <code>status</code>, số đơn <code>orders</code> và tổng số món <code>items</code> (tổng <code>quantity</code>). Nhiều đơn nhất trước; bằng nhau thì theo status theo chữ cái.",
        },
        hint: { zh: "<code>GROUP BY status</code>，<code>ORDER BY orders DESC, status</code>。", en: "<code>GROUP BY status</code>, <code>ORDER BY orders DESC, status</code>.", vi: "<code>GROUP BY status</code>, <code>ORDER BY orders DESC, status</code>." },
        solution: "SELECT status,\n       COUNT(*)      AS orders,\n       SUM(quantity) AS items\nFROM orders\nGROUP BY status\nORDER BY orders DESC, status;",
        ordered: true,
        steps: {
          zh: ["GROUP BY status 把 12 笔订单分成 4 组：completed、shipped、pending、cancelled。", "每组分别算 <code>COUNT(*)</code> 和 <code>SUM(quantity)</code>：completed 8 笔共 15 件。", "pending 和 cancelled 都是 1 笔，第二个排序条件 status 让 cancelled 排在 pending 前面。"],
          en: ["GROUP BY status splits the 12 orders into 4 groups: completed, shipped, pending, cancelled.", "Each group gets its own <code>COUNT(*)</code> and <code>SUM(quantity)</code>: completed has 8 orders and 15 items.", "pending and cancelled both have 1 order; the second sort key, status, puts cancelled before pending."],
          vi: ["GROUP BY status chia 12 đơn thành 4 nhóm: completed, shipped, pending, cancelled.", "Mỗi nhóm tính riêng <code>COUNT(*)</code> và <code>SUM(quantity)</code>: completed có 8 đơn, 15 món.", "pending và cancelled đều 1 đơn; khóa sắp xếp thứ hai là status đưa cancelled lên trước pending."],
        },
      },
      {
        title: { zh: "🐞 找错 1 · 人多的部门", en: "🐞 Find the bug 1 · Big departments", vi: "🐞 Tìm lỗi 1 · Phòng ban đông người" },
        prompt: {
          zh: "下面这段 SQL 想找出<b>至少有 2 名员工</b>的部门（显示 <code>dept_id</code> 和人数 <code>n</code>），但是运行会报错。先点「运行」看看报错，再改正它。",
          en: "The SQL below is meant to find departments with <b>at least 2 employees</b> (showing <code>dept_id</code> and the count <code>n</code>), but it fails. Press “Run” to see the error, then fix it.",
          vi: "Đoạn SQL dưới đây muốn tìm các phòng ban có <b>ít nhất 2 nhân viên</b> (hiển thị <code>dept_id</code> và số người <code>n</code>), nhưng bị lỗi. Bấm “Chạy” để xem lỗi rồi sửa lại.",
        },
        starter: "SELECT dept_id, COUNT(*) AS n\nFROM employees\nWHERE COUNT(*) >= 2\nGROUP BY dept_id;",
        hint: { zh: "条件里用到了 COUNT(*)，它是分组之后才有的结果……应该放在哪里？", en: "The condition uses COUNT(*), which only exists after grouping… so where should it go?", vi: "Điều kiện dùng COUNT(*), thứ chỉ có sau khi nhóm… vậy nên đặt ở đâu?" },
        solution: "SELECT dept_id, COUNT(*) AS n\nFROM employees\nGROUP BY dept_id\nHAVING COUNT(*) >= 2;",
        steps: {
          zh: ["报错 <code>misuse of aggregate: COUNT()</code>：WHERE 在分组<b>之前</b>执行，那时还没有“每个部门的人数”。", "对汇总结果的条件要写在 GROUP BY 后面的 <code>HAVING</code> 里。", "改好后：部门 1 有 3 人、部门 2 有 2 人、部门 3 有 3 人。部门 4 只有 1 人，Jack（没有部门）也只有 1 人，都被筛掉。"],
          en: ["The error <code>misuse of aggregate: COUNT()</code>: WHERE runs <b>before</b> grouping, when “people per department” doesn't exist yet.", "Conditions on totals go in <code>HAVING</code>, after GROUP BY.", "Fixed: department 1 has 3, department 2 has 2, department 3 has 3. Department 4 (1 person) and Jack's NULL group (1 person) are filtered out."],
          vi: ["Lỗi <code>misuse of aggregate: COUNT()</code>: WHERE chạy <b>trước</b> khi nhóm, lúc đó chưa có “số người mỗi phòng”.", "Điều kiện trên kết quả tổng hợp phải đặt trong <code>HAVING</code>, sau GROUP BY.", "Sau khi sửa: phòng 1 có 3 người, phòng 2 có 2, phòng 3 có 3. Phòng 4 (1 người) và nhóm NULL của Jack (1 người) bị loại."],
        },
      },
      {
        title: { zh: "🐞 找错 2 · 工资最高的 3 人", en: "🐞 Find the bug 2 · The 3 top earners", vi: "🐞 Tìm lỗi 2 · 3 người lương cao nhất" },
        prompt: {
          zh: "下面这段 SQL 想找出<b>有部门的</b>员工里<b>工资最高</b>的 3 人（<code>name</code>、<code>salary</code>，从高到低），但它一行都查不出来。这里藏着<b>两个</b>错误，都找出来改掉。",
          en: "The SQL below is meant to find the 3 <b>highest-paid</b> employees <b>who have a department</b> (<code>name</code>, <code>salary</code>, highest first), but it returns nothing. There are <b>two</b> bugs — find and fix both.",
          vi: "Đoạn SQL dưới đây muốn tìm 3 nhân viên <b>lương cao nhất</b> trong số những người <b>có phòng ban</b> (<code>name</code>, <code>salary</code>, cao nhất trước), nhưng không ra dòng nào. Có <b>hai</b> lỗi — hãy tìm và sửa cả hai.",
        },
        starter: "SELECT name, salary\nFROM employees\nWHERE dept_id != NULL\nORDER BY salary\nLIMIT 3;",
        hint: { zh: "一个错误在 WHERE（第 4 课），一个在 ORDER BY（第 3 课）。", en: "One bug is in WHERE (lesson 4), the other in ORDER BY (lesson 3).", vi: "Một lỗi ở WHERE (bài 4), lỗi còn lại ở ORDER BY (bài 3)." },
        solution: "SELECT name, salary\nFROM employees\nWHERE dept_id IS NOT NULL\nORDER BY salary DESC\nLIMIT 3;",
        ordered: true,
        steps: {
          zh: ["错误 1：<code>dept_id != NULL</code> 和 NULL 比较的结果永远是“未知”，所以一行都不满足。要写 <code>IS NOT NULL</code>。", "改完第一个错误，会查出 3 行，但却是工资<b>最低</b>的 3 人（Ivy、Frank、Grace），因为 ORDER BY 默认从小到大。", "错误 2：要加 <code>DESC</code>。最后结果：Alice 28000、Henry 23000、Carol 21000。"],
          en: ["Bug 1: comparing with NULL via <code>dept_id != NULL</code> is always “unknown”, so no row passes. Write <code>IS NOT NULL</code>.", "After fixing that you get 3 rows — but the 3 <b>lowest</b> earners (Ivy, Frank, Grace), because ORDER BY sorts smallest first.", "Bug 2: add <code>DESC</code>. Final result: Alice 28000, Henry 23000, Carol 21000."],
          vi: ["Lỗi 1: so sánh với NULL bằng <code>dept_id != NULL</code> luôn là “không xác định”, nên không dòng nào thỏa. Phải viết <code>IS NOT NULL</code>.", "Sửa xong lỗi này sẽ ra 3 dòng — nhưng là 3 người lương <b>thấp nhất</b> (Ivy, Frank, Grace), vì ORDER BY mặc định xếp nhỏ trước.", "Lỗi 2: thêm <code>DESC</code>. Kết quả cuối: Alice 28000, Henry 23000, Carol 21000."],
        },
      },
    ],
  };

  const at = LESSONS.findIndex((l) => l.id === "review-1-6");
  LESSONS.splice(at >= 0 ? at + 1 : LESSONS.length, 0, review);
})();

if (typeof module !== "undefined") module.exports = { LESSONS };
