// SQL course · lessons 10–13 · 中文 / English / Tiếng Việt
var LESSONS = (typeof LESSONS !== "undefined" && LESSONS) || [];

LESSONS.push(
  // ------------------------------------------------------------------ 10
  {
    id: "case",
    title: { zh: "CASE WHEN：条件表达式", en: "CASE WHEN: conditional logic", vi: "CASE WHEN: biểu thức điều kiện" },
    summary: {
      zh: "SQL 里的 if / else：给数据分档、按条件计数、自定义排序。",
      en: "SQL's if / else: bucket values, count conditionally and define custom sort orders.",
      vi: "if / else trong SQL: phân loại giá trị, đếm có điều kiện và tự định nghĩa thứ tự sắp xếp.",
    },
    sections: [
      {
        html: {
          zh: "<p><code>CASE</code> 从上到下依次检查每个 <code>WHEN</code> 条件，返回<b>第一个</b>为真的 <code>THEN</code> 值；都不满足时返回 <code>ELSE</code>（没有 ELSE 则为 NULL）。它是一个<b>表达式</b>，可以出现在 SELECT、WHERE、ORDER BY，甚至聚合函数里面。</p>",
          en: "<p><code>CASE</code> checks each <code>WHEN</code> from top to bottom and returns the <code>THEN</code> value of the <b>first</b> true condition; if none match it returns <code>ELSE</code> (or NULL without ELSE). It's an <b>expression</b>, so it can appear in SELECT, WHERE, ORDER BY — even inside aggregates.</p>",
          vi: "<p><code>CASE</code> kiểm tra từng <code>WHEN</code> từ trên xuống và trả về giá trị <code>THEN</code> của điều kiện đúng <b>đầu tiên</b>; nếu không có điều kiện nào đúng thì trả về <code>ELSE</code> (hoặc NULL nếu không có ELSE). Nó là một <b>biểu thức</b>, nên có thể dùng trong SELECT, WHERE, ORDER BY — thậm chí bên trong hàm tổng hợp.</p>",
        },
        figure: "images/case.svg",
        caption: {
          zh: "<b>图解：</b>每个工资值像走流程图一样，从上往下遇到第一个“是”就停下，得到 High / Medium / Low。",
          en: "<b>Diagram:</b> each salary walks down the flowchart and stops at the first “yes”, producing High / Medium / Low.",
          vi: "<b>Minh họa:</b> mỗi mức lương đi xuống sơ đồ và dừng ở chữ “có” đầu tiên, cho ra High / Medium / Low.",
        },
      },
      {
        code: "CASE\n  WHEN condition1 THEN result1\n  WHEN condition2 THEN result2\n  ELSE default_result\nEND",
      },
      {
        example: {
          note: {
            zh: "<b>条件聚合</b>：在一行里同时统计多个类别的订单数——把 CASE 放进 SUM：",
            en: "<b>Conditional aggregation</b>: count several categories in one row by putting CASE inside SUM:",
            vi: "<b>Tổng hợp có điều kiện</b>: đếm nhiều danh mục trong một dòng bằng cách đặt CASE trong SUM:",
          },
          sql: "SELECT\n  SUM(CASE WHEN category = 'Electronics' THEN 1 ELSE 0 END) AS electronics,\n  SUM(CASE WHEN category = 'Food' THEN 1 ELSE 0 END) AS food,\n  SUM(CASE WHEN category = 'Furniture' THEN 1 ELSE 0 END) AS furniture\nFROM orders;",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "工资分档", en: "Salary bands", vi: "Phân hạng lương" },
        prompt: {
          zh: "显示每位员工的 <code>name</code> 和 <code>level</code>：工资 ≥ 20000 为 <code>'High'</code>，≥ 13000 为 <code>'Medium'</code>，其余为 <code>'Low'</code>。",
          en: "Show each employee's <code>name</code> and <code>level</code>: salary ≥ 20000 is <code>'High'</code>, ≥ 13000 is <code>'Medium'</code>, otherwise <code>'Low'</code>.",
          vi: "Hiển thị <code>name</code> và <code>level</code> của mỗi nhân viên: lương ≥ 20000 là <code>'High'</code>, ≥ 13000 là <code>'Medium'</code>, còn lại là <code>'Low'</code>.",
        },
        hint: { zh: "先写最严格的条件（≥ 20000），因为 CASE 遇到第一个真就停。", en: "Put the strictest condition (≥ 20000) first, since CASE stops at the first true one.", vi: "Viết điều kiện chặt nhất (≥ 20000) trước, vì CASE dừng ở điều kiện đúng đầu tiên." },
        solution: "SELECT name,\n       CASE\n         WHEN salary >= 20000 THEN 'High'\n         WHEN salary >= 13000 THEN 'Medium'\n         ELSE 'Low'\n       END AS level\nFROM employees;",
        steps: {
          zh: ["Alice 28000：第一个条件就满足 → High。", "Bob 18000：第一个不满足，第二个满足 → Medium。", "Ivy 11000：都不满足 → ELSE 'Low'。如果把 ≥ 13000 写在前面，28000 也会被判成 Medium！"],
          en: ["Alice 28000: first condition true → High.", "Bob 18000: first false, second true → Medium.", "Ivy 11000: none true → ELSE 'Low'. If ≥ 13000 came first, 28000 would wrongly become Medium!"],
          vi: ["Alice 28000: điều kiện đầu đúng → High.", "Bob 18000: điều kiện đầu sai, thứ hai đúng → Medium.", "Ivy 11000: không điều kiện nào đúng → ELSE 'Low'. Nếu đặt ≥ 13000 lên trước, 28000 sẽ bị xếp nhầm thành Medium!"],
        },
      },
      {
        title: { zh: "完成 vs 未完成", en: "Completed vs not completed", vi: "Hoàn thành và chưa hoàn thành" },
        prompt: {
          zh: "在<b>一行</b>里返回两列：<code>completed</code>（状态为 completed 的订单数）和 <code>not_completed</code>（其他状态的订单数）。",
          en: "Return <b>one row</b> with two columns: <code>completed</code> (orders with status completed) and <code>not_completed</code> (all other orders).",
          vi: "Trả về <b>một dòng</b> với hai cột: <code>completed</code> (số đơn có trạng thái completed) và <code>not_completed</code> (các đơn còn lại).",
        },
        hint: { zh: "<code>SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END)</code>", en: "<code>SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END)</code>", vi: "<code>SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END)</code>" },
        solution: "SELECT\n  SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed,\n  SUM(CASE WHEN status <> 'completed' THEN 1 ELSE 0 END) AS not_completed\nFROM orders;",
        ordered: true,
        steps: {
          zh: ["CASE 把每一行变成 1 或 0。", "SUM 把这些 1 加起来，就等于满足条件的行数。", "结果：completed = 8，not_completed = 4。"],
          en: ["CASE turns each row into a 1 or a 0.", "SUM adds up the 1s, giving the count of matching rows.", "Result: completed = 8, not_completed = 4."],
          vi: ["CASE biến mỗi dòng thành 1 hoặc 0.", "SUM cộng các số 1 lại, chính là số dòng thỏa điều kiện.", "Kết quả: completed = 8, not_completed = 4."],
        },
      },
      {
        title: { zh: "自定义排序", en: "Custom sort order", vi: "Thứ tự sắp xếp tùy chỉnh" },
        prompt: {
          zh: "显示所有订单的 <code>id</code> 和 <code>status</code>，按状态优先级排序：pending → shipped → completed → cancelled；同一状态内按 <code>id</code> 升序。",
          en: "Show every order's <code>id</code> and <code>status</code>, sorted by status priority: pending → shipped → completed → cancelled; within a status, by <code>id</code> ascending.",
          vi: "Hiển thị <code>id</code> và <code>status</code> của mọi đơn, sắp xếp theo ưu tiên trạng thái: pending → shipped → completed → cancelled; cùng trạng thái thì theo <code>id</code> tăng dần.",
        },
        hint: { zh: "在 ORDER BY 里写 CASE，把状态映射成 1、2、3、4。", en: "Put a CASE in ORDER BY that maps each status to 1, 2, 3, 4.", vi: "Đặt CASE trong ORDER BY để ánh xạ mỗi trạng thái thành 1, 2, 3, 4." },
        solution: "SELECT id, status\nFROM orders\nORDER BY CASE status\n           WHEN 'pending'   THEN 1\n           WHEN 'shipped'   THEN 2\n           WHEN 'completed' THEN 3\n           ELSE 4\n         END,\n         id;",
        ordered: true,
        steps: {
          zh: ["字母顺序（cancelled、completed……）不是我们想要的业务顺序。", "CASE 把状态变成数字优先级，ORDER BY 按数字排序。", "第二排序键 <code>id</code> 让同状态内也有确定顺序：11 → 4, 8 → 1, 2, 3 … → 6。"],
          en: ["Alphabetical order (cancelled, completed, …) isn't the business order we want.", "CASE maps each status to a numeric priority, and ORDER BY sorts on that.", "The second key <code>id</code> fixes order within a status: 11 → 4, 8 → 1, 2, 3 … → 6."],
          vi: ["Thứ tự chữ cái (cancelled, completed, …) không phải thứ tự nghiệp vụ ta muốn.", "CASE ánh xạ mỗi trạng thái thành số ưu tiên, ORDER BY sắp xếp theo số đó.", "Khóa thứ hai <code>id</code> cố định thứ tự trong cùng trạng thái: 11 → 4, 8 → 1, 2, 3 … → 6."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 11
  {
    id: "cte",
    title: { zh: "CTE：用 WITH 拆解复杂查询", en: "CTEs: WITH clauses", vi: "CTE: mệnh đề WITH" },
    summary: {
      zh: "给中间结果起个名字，把复杂查询拆成一步一步、像搭积木一样可读。",
      en: "Name intermediate results and build complex queries step by step, like building blocks.",
      vi: "Đặt tên cho kết quả trung gian và xây truy vấn phức tạp từng bước, như xếp khối.",
    },
    sections: [
      {
        html: {
          zh: "<p>CTE（Common Table Expression，公用表表达式）用 <code>WITH 名字 AS (查询)</code> 定义一个<b>临时命名结果</b>，后面的主查询可以像普通表一样使用它。和子查询相比，CTE 的好处是：</p><ul><li><b>可读</b>：自上而下阅读，每一步都有名字。</li><li><b>可复用</b>：同一个 CTE 可以在主查询中引用多次。</li><li>可以定义多个，用逗号分隔：<code>WITH a AS (...), b AS (...)</code>，后面的 CTE 还能引用前面的。</li></ul>",
          en: "<p>A CTE (Common Table Expression) uses <code>WITH name AS (query)</code> to define a <b>temporary named result</b> the main query can use like a normal table. Compared to subqueries, CTEs are:</p><ul><li><b>Readable</b>: read top to bottom; every step has a name.</li><li><b>Reusable</b>: reference the same CTE several times.</li><li>You can define several, separated by commas: <code>WITH a AS (...), b AS (...)</code> — later CTEs can use earlier ones.</li></ul>",
          vi: "<p>CTE (Common Table Expression — biểu thức bảng chung) dùng <code>WITH tên AS (truy vấn)</code> để định nghĩa một <b>kết quả tạm thời có tên</b>, truy vấn chính có thể dùng nó như một bảng bình thường. So với truy vấn con, CTE:</p><ul><li><b>Dễ đọc</b>: đọc từ trên xuống, mỗi bước đều có tên.</li><li><b>Tái sử dụng được</b>: có thể tham chiếu cùng một CTE nhiều lần.</li><li>Có thể định nghĩa nhiều CTE, cách nhau bằng dấu phẩy: <code>WITH a AS (...), b AS (...)</code> — CTE sau có thể dùng CTE trước.</li></ul>",
        },
        figure: "images/cte.svg",
        caption: {
          zh: "<b>图解：</b>原始表 → CTE（有名字的中间结果）→ 主查询。每一步只做一件事。",
          en: "<b>Diagram:</b> base tables → CTE (a named intermediate result) → main query. Each step does one thing.",
          vi: "<b>Minh họa:</b> bảng gốc → CTE (kết quả trung gian có tên) → truy vấn chính. Mỗi bước làm một việc.",
        },
      },
      {
        example: {
          note: { zh: "先算出每个部门的平均工资，再和部门表连接：", en: "Compute each department's average salary, then join to departments:", vi: "Tính lương trung bình mỗi phòng, rồi nối với bảng departments:" },
          sql: "WITH dept_avg AS (\n  SELECT dept_id, AVG(salary) AS avg_salary\n  FROM employees\n  GROUP BY dept_id\n)\nSELECT d.name, ROUND(a.avg_salary, 0) AS avg_salary\nFROM dept_avg a\nJOIN departments d ON d.id = a.dept_id\nORDER BY avg_salary DESC;",
        },
      },
      {
        callout: {
          zh: "<b>进阶：递归 CTE</b><code>WITH RECURSIVE</code> 可以让 CTE 引用自己，用来遍历层级（如组织架构树）或生成序列。试试：<code>WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x &lt; 5) SELECT x FROM n;</code>",
          en: "<b>Advanced: recursive CTEs</b><code>WITH RECURSIVE</code> lets a CTE reference itself — handy for hierarchies (org charts) or generating sequences. Try: <code>WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x &lt; 5) SELECT x FROM n;</code>",
          vi: "<b>Nâng cao: CTE đệ quy</b><code>WITH RECURSIVE</code> cho phép CTE tham chiếu chính nó — hữu ích cho dữ liệu phân cấp (sơ đồ tổ chức) hoặc sinh dãy số. Thử: <code>WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x &lt; 5) SELECT x FROM n;</code>",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "大额订单", en: "Big orders", vi: "Đơn hàng lớn" },
        prompt: {
          zh: "先用 CTE <code>order_totals</code> 算出每个订单的 <code>id</code> 和 <code>total</code>（quantity × price），再从中选出 total &gt; 1000 的订单，返回 <code>id</code> 和 <code>total</code>。",
          en: "First define a CTE <code>order_totals</code> with each order's <code>id</code> and <code>total</code> (quantity × price), then select orders with total &gt; 1000, returning <code>id</code> and <code>total</code>.",
          vi: "Trước tiên định nghĩa CTE <code>order_totals</code> gồm <code>id</code> và <code>total</code> (quantity × price) của mỗi đơn, rồi chọn các đơn có total &gt; 1000, trả về <code>id</code> và <code>total</code>.",
        },
        hint: { zh: "<code>WITH order_totals AS (SELECT id, quantity * price AS total FROM orders) SELECT ...</code>", en: "<code>WITH order_totals AS (SELECT id, quantity * price AS total FROM orders) SELECT ...</code>", vi: "<code>WITH order_totals AS (SELECT id, quantity * price AS total FROM orders) SELECT ...</code>" },
        solution: "WITH order_totals AS (\n  SELECT id, quantity * price AS total\n  FROM orders\n)\nSELECT id, total\nFROM order_totals\nWHERE total > 1000;",
        steps: {
          zh: ["CTE 里先把每个订单的 total 算好，起名为 order_totals。", "主查询把 order_totals 当表用，直接写 <code>WHERE total &gt; 1000</code>（不用重复写乘法）。", "结果：订单 1 (6999)、4 (1299)、8 (3198)、12 (1299)。"],
          en: ["The CTE computes each order's total and names the result order_totals.", "The main query uses it like a table: <code>WHERE total &gt; 1000</code> (no repeated multiplication).", "Result: orders 1 (6999), 4 (1299), 8 (3198), 12 (1299)."],
          vi: ["CTE tính total của mỗi đơn và đặt tên kết quả là order_totals.", "Truy vấn chính dùng nó như một bảng: <code>WHERE total &gt; 1000</code> (không phải viết lại phép nhân).", "Kết quả: đơn 1 (6999), 4 (1299), 8 (3198), 12 (1299)."],
        },
      },
      {
        title: { zh: "高于本部门平均", en: "Above their department's average", vi: "Cao hơn trung bình phòng mình" },
        prompt: {
          zh: "用 CTE 算出每个部门的平均工资，再找出工资<b>高于本部门平均</b>的员工，返回 <code>name</code> 和 <code>salary</code>。",
          en: "Use a CTE to compute each department's average salary, then find employees earning <b>more than their own department's average</b>; return <code>name</code> and <code>salary</code>.",
          vi: "Dùng CTE tính lương trung bình mỗi phòng, rồi tìm nhân viên có lương <b>cao hơn trung bình phòng của mình</b>; trả về <code>name</code> và <code>salary</code>.",
        },
        hint: { zh: "CTE <code>dept_avg(dept_id, avg_salary)</code>，再 <code>JOIN employees e ON e.dept_id = a.dept_id WHERE e.salary &gt; a.avg_salary</code>。", en: "CTE <code>dept_avg(dept_id, avg_salary)</code>, then <code>JOIN employees e ON e.dept_id = a.dept_id WHERE e.salary &gt; a.avg_salary</code>.", vi: "CTE <code>dept_avg(dept_id, avg_salary)</code>, rồi <code>JOIN employees e ON e.dept_id = a.dept_id WHERE e.salary &gt; a.avg_salary</code>." },
        solution: "WITH dept_avg AS (\n  SELECT dept_id, AVG(salary) AS avg_salary\n  FROM employees\n  GROUP BY dept_id\n)\nSELECT e.name, e.salary\nFROM employees e\nJOIN dept_avg a ON e.dept_id = a.dept_id\nWHERE e.salary > a.avg_salary;",
        steps: {
          zh: ["CTE 得到：Engineering 22333、Marketing 17500、Sales 16167、HR 11000。", "每个员工通过 dept_id 连上自己部门的平均值。", "比较后留下：Alice (28000)、David (20000)、Henry (23000)。Ivy 正好等于平均值，不算“高于”。"],
          en: ["The CTE yields: Engineering 22333, Marketing 17500, Sales 16167, HR 11000.", "Each employee is joined to their own department's average via dept_id.", "Kept: Alice (28000), David (20000), Henry (23000). Ivy equals her average, which isn't “more than”."],
          vi: ["CTE cho ra: Engineering 22333, Marketing 17500, Sales 16167, HR 11000.", "Mỗi nhân viên được nối với mức trung bình của phòng mình qua dept_id.", "Giữ lại: Alice (28000), David (20000), Henry (23000). Ivy bằng đúng trung bình nên không “cao hơn”."],
        },
      },
      {
        title: { zh: "消费前三的客户", en: "Top 3 spending customers", vi: "3 khách hàng chi tiêu nhiều nhất" },
        prompt: {
          zh: "用 CTE 计算每位客户<b>未取消</b>订单的消费总额，然后返回消费最高的 3 位客户的 <code>name</code> 和 <code>spend</code>，从高到低排列。",
          en: "Use a CTE to compute each customer's total spend on <b>non-cancelled</b> orders, then return the top 3 customers' <code>name</code> and <code>spend</code>, highest first.",
          vi: "Dùng CTE tính tổng chi tiêu của mỗi khách hàng trên các đơn <b>không bị hủy</b>, rồi trả về <code>name</code> và <code>spend</code> của 3 khách hàng chi nhiều nhất, cao nhất trước.",
        },
        hint: { zh: "CTE 里：<code>WHERE status &lt;&gt; 'cancelled' GROUP BY customer_id</code>；主查询 JOIN customers，再 ORDER BY + LIMIT 3。", en: "In the CTE: <code>WHERE status &lt;&gt; 'cancelled' GROUP BY customer_id</code>; main query joins customers, then ORDER BY + LIMIT 3.", vi: "Trong CTE: <code>WHERE status &lt;&gt; 'cancelled' GROUP BY customer_id</code>; truy vấn chính JOIN customers, rồi ORDER BY + LIMIT 3." },
        solution: "WITH spend AS (\n  SELECT customer_id, SUM(quantity * price) AS spend\n  FROM orders\n  WHERE status <> 'cancelled'\n  GROUP BY customer_id\n)\nSELECT c.name, s.spend\nFROM spend s\nJOIN customers c ON c.id = s.customer_id\nORDER BY s.spend DESC\nLIMIT 3;",
        ordered: true,
        steps: {
          zh: ["CTE 排除已取消的订单（Chen Jie 的 Bookshelf），再按客户汇总。", "得到：Li Wei 7456、Liu Yang 3374、Wang Fang 2462、Zhang Min 1524、Chen Jie 499。", "主查询连接客户名，降序排序并取前 3。"],
          en: ["The CTE drops the cancelled order (Chen Jie's bookshelf) and sums per customer.", "Totals: Li Wei 7456, Liu Yang 3374, Wang Fang 2462, Zhang Min 1524, Chen Jie 499.", "The main query joins names, sorts descending and keeps the top 3."],
          vi: ["CTE loại bỏ đơn bị hủy (kệ sách của Chen Jie) và cộng tổng theo khách hàng.", "Tổng: Li Wei 7456, Liu Yang 3374, Wang Fang 2462, Zhang Min 1524, Chen Jie 499.", "Truy vấn chính nối lấy tên, sắp xếp giảm dần và giữ 3 dòng đầu."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 12
  {
    id: "window",
    title: { zh: "窗口函数：排名与累计", en: "Window functions", vi: "Hàm cửa sổ" },
    summary: {
      zh: "在不合并行的前提下做计算：排名、分组排名、累计求和。",
      en: "Compute across rows without collapsing them: rankings, per-group rankings, running totals.",
      vi: "Tính toán trên nhiều dòng mà không gộp chúng lại: xếp hạng, xếp hạng theo nhóm, tổng lũy kế.",
    },
    sections: [
      {
        html: {
          zh: "<p>GROUP BY 会把一组行<b>合并</b>成一行；窗口函数则<b>保留每一行</b>，只是为每行额外算出一个值。语法核心是 <code>OVER (...)</code>：</p><ul><li><code>PARTITION BY</code>：把行分成若干“窗口”（类似分组，但不合并）。</li><li><code>ORDER BY</code>：窗口内的顺序。</li></ul><p>常用函数：<code>ROW_NUMBER()</code>（1,2,3,4）、<code>RANK()</code>（并列跳号 1,1,3）、<code>DENSE_RANK()</code>（并列不跳号 1,1,2）、<code>SUM() OVER</code>（累计）、<code>LAG()</code> / <code>LEAD()</code>（上一行 / 下一行）。</p>",
          en: "<p>GROUP BY <b>collapses</b> a group into one row; a window function <b>keeps every row</b> and just adds a computed value to each. The key is <code>OVER (...)</code>:</p><ul><li><code>PARTITION BY</code>: split rows into “windows” (like groups, but not collapsed).</li><li><code>ORDER BY</code>: the order inside each window.</li></ul><p>Common functions: <code>ROW_NUMBER()</code> (1,2,3,4), <code>RANK()</code> (ties skip: 1,1,3), <code>DENSE_RANK()</code> (no gaps: 1,1,2), <code>SUM() OVER</code> (running totals), <code>LAG()</code> / <code>LEAD()</code> (previous / next row).</p>",
          vi: "<p>GROUP BY <b>gộp</b> một nhóm thành một dòng; hàm cửa sổ <b>giữ nguyên mọi dòng</b> và chỉ thêm một giá trị tính toán cho mỗi dòng. Cốt lõi là <code>OVER (...)</code>:</p><ul><li><code>PARTITION BY</code>: chia các dòng thành các “cửa sổ” (như nhóm nhưng không gộp).</li><li><code>ORDER BY</code>: thứ tự bên trong mỗi cửa sổ.</li></ul><p>Hàm thường dùng: <code>ROW_NUMBER()</code> (1,2,3,4), <code>RANK()</code> (đồng hạng nhảy số: 1,1,3), <code>DENSE_RANK()</code> (không nhảy: 1,1,2), <code>SUM() OVER</code> (tổng lũy kế), <code>LAG()</code> / <code>LEAD()</code> (dòng trước / sau).</p>",
        },
        figure: "images/window.svg",
        caption: {
          zh: "<b>图解：</b>左边 GROUP BY 把每个部门压成一行；右边窗口函数保留所有行，并在每个部门（分区）内部排名。",
          en: "<b>Diagram:</b> on the left GROUP BY squeezes each department into one row; on the right the window function keeps all rows and ranks within each department (partition).",
          vi: "<b>Minh họa:</b> bên trái GROUP BY ép mỗi phòng ban thành một dòng; bên phải hàm cửa sổ giữ mọi dòng và xếp hạng bên trong từng phòng (phân vùng).",
        },
      },
      {
        example: {
          note: { zh: "每个人的工资和本部门平均工资并排显示：", en: "Each person's salary next to their department average:", vi: "Lương của mỗi người cạnh lương trung bình phòng mình:" },
          sql: "SELECT name, dept_id, salary,\n       ROUND(AVG(salary) OVER (PARTITION BY dept_id), 0) AS dept_avg\nFROM employees\nWHERE dept_id IS NOT NULL;",
        },
      },
      {
        example: {
          note: { zh: "用 <code>LAG</code> 看每个订单和上一单相比的金额变化：", en: "Use <code>LAG</code> to compare each order with the previous one:", vi: "Dùng <code>LAG</code> để so sánh mỗi đơn với đơn trước:" },
          sql: "SELECT id, quantity * price AS total,\n       LAG(quantity * price) OVER (ORDER BY id) AS prev_total\nFROM orders;",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "工资排行榜", en: "Salary leaderboard", vi: "Bảng xếp hạng lương" },
        prompt: {
          zh: "给所有员工按工资从高到低编号：返回 <code>name</code>、<code>salary</code> 和 <code>rn</code>（用 <code>ROW_NUMBER()</code>），结果按 rn 排序。",
          en: "Number all employees by salary, highest first: return <code>name</code>, <code>salary</code> and <code>rn</code> (using <code>ROW_NUMBER()</code>), ordered by rn.",
          vi: "Đánh số mọi nhân viên theo lương, cao nhất trước: trả về <code>name</code>, <code>salary</code> và <code>rn</code> (dùng <code>ROW_NUMBER()</code>), sắp xếp theo rn.",
        },
        hint: { zh: "<code>ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn</code>", en: "<code>ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn</code>", vi: "<code>ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn</code>" },
        solution: "SELECT name, salary,\n       ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn\nFROM employees\nORDER BY rn;",
        ordered: true,
        steps: {
          zh: ["没有 PARTITION BY，所以整张表是一个窗口。", "窗口内按工资降序，ROW_NUMBER 依次给 1、2、3……", "10 行都保留：Alice 1，Henry 2，Carol 3 … Jack 10。"],
          en: ["No PARTITION BY, so the whole table is one window.", "Inside it, rows are ordered by salary desc and ROW_NUMBER assigns 1, 2, 3, …", "All 10 rows remain: Alice 1, Henry 2, Carol 3 … Jack 10."],
          vi: ["Không có PARTITION BY nên cả bảng là một cửa sổ.", "Trong đó các dòng sắp theo lương giảm dần và ROW_NUMBER gán 1, 2, 3, …", "Giữ đủ 10 dòng: Alice 1, Henry 2, Carol 3 … Jack 10."],
        },
      },
      {
        title: { zh: "部门内排名", en: "Rank within department", vi: "Xếp hạng trong phòng ban" },
        prompt: {
          zh: "返回每位员工的 <code>name</code>、<code>dept_id</code>、<code>salary</code> 和 <code>dept_rank</code>：在<b>本部门内</b>按工资从高到低的 <code>RANK()</code>。",
          en: "Return each employee's <code>name</code>, <code>dept_id</code>, <code>salary</code> and <code>dept_rank</code>: their <code>RANK()</code> by salary (highest first) <b>within their department</b>.",
          vi: "Trả về <code>name</code>, <code>dept_id</code>, <code>salary</code> và <code>dept_rank</code> của mỗi nhân viên: <code>RANK()</code> theo lương (cao nhất trước) <b>trong phòng ban của họ</b>.",
        },
        hint: { zh: "<code>RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC)</code>", en: "<code>RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC)</code>", vi: "<code>RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC)</code>" },
        solution: "SELECT name, dept_id, salary,\n       RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dept_rank\nFROM employees;",
        steps: {
          zh: ["PARTITION BY dept_id 把员工分成多个窗口，每个窗口的排名从 1 重新开始。", "工程部：Alice 1、Carol 2、Bob 3；销售部：Henry 1、Grace 2、Frank 3。", "和 GROUP BY 不同，10 行全部保留。"],
          en: ["PARTITION BY dept_id splits employees into windows; ranking restarts at 1 in each.", "Engineering: Alice 1, Carol 2, Bob 3; Sales: Henry 1, Grace 2, Frank 3.", "Unlike GROUP BY, all 10 rows are kept."],
          vi: ["PARTITION BY dept_id chia nhân viên thành các cửa sổ; thứ hạng bắt đầu lại từ 1 trong mỗi cửa sổ.", "Engineering: Alice 1, Carol 2, Bob 3; Sales: Henry 1, Grace 2, Frank 3.", "Khác với GROUP BY, giữ đủ cả 10 dòng."],
        },
      },
      {
        title: { zh: "累计销售额", en: "Running total of sales", vi: "Doanh số lũy kế" },
        prompt: {
          zh: "按 <code>order_date</code>（日期相同再按 <code>id</code>）排序，返回 <code>id</code>、<code>order_date</code>、<code>total</code>（quantity × price）和截至当前订单的累计金额 <code>running_total</code>。",
          en: "Ordered by <code>order_date</code> (then <code>id</code> for ties), return <code>id</code>, <code>order_date</code>, <code>total</code> (quantity × price) and the cumulative <code>running_total</code> up to that order.",
          vi: "Sắp xếp theo <code>order_date</code> (trùng ngày thì theo <code>id</code>), trả về <code>id</code>, <code>order_date</code>, <code>total</code> (quantity × price) và tổng lũy kế <code>running_total</code> tính đến đơn đó.",
        },
        hint: { zh: "<code>SUM(quantity * price) OVER (ORDER BY order_date, id)</code>", en: "<code>SUM(quantity * price) OVER (ORDER BY order_date, id)</code>", vi: "<code>SUM(quantity * price) OVER (ORDER BY order_date, id)</code>" },
        solution: "SELECT id, order_date,\n       quantity * price AS total,\n       SUM(quantity * price) OVER (ORDER BY order_date, id) AS running_total\nFROM orders\nORDER BY order_date, id;",
        ordered: true,
        steps: {
          zh: ["带 ORDER BY 的 <code>SUM() OVER</code> 默认计算“从第一行到当前行”的和。", "订单 1、2 同一天，所以加上 id 作为第二排序键，保证顺序确定。", "累计：6999 → 7197 → 7461 → 8760 … 最后一行 16114 等于全部订单总额。"],
          en: ["<code>SUM() OVER</code> with ORDER BY sums “from the first row up to the current row” by default.", "Orders 1 and 2 share a date, so id is the tie-breaker for a stable order.", "Running: 6999 → 7197 → 7461 → 8760 … the last row, 16114, is the grand total."],
          vi: ["<code>SUM() OVER</code> có ORDER BY mặc định cộng “từ dòng đầu đến dòng hiện tại”.", "Đơn 1 và 2 cùng ngày, nên dùng id làm khóa phụ để thứ tự ổn định.", "Lũy kế: 6999 → 7197 → 7461 → 8760 … dòng cuối 16114 là tổng toàn bộ."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 13
  {
    id: "dml",
    title: { zh: "INSERT / UPDATE / DELETE：修改数据", en: "INSERT / UPDATE / DELETE", vi: "INSERT / UPDATE / DELETE: sửa dữ liệu" },
    summary: {
      zh: "新增、修改、删除数据。别忘了 WHERE！",
      en: "Add, change and remove data. Don't forget the WHERE!",
      vi: "Thêm, sửa và xóa dữ liệu. Đừng quên WHERE!",
    },
    sections: [
      {
        html: {
          zh: "<p>前面学的都是“读”。下面三条语句用来“写”：</p><ul><li><code>INSERT INTO 表 (列...) VALUES (值...)</code>：新增行。</li><li><code>UPDATE 表 SET 列 = 新值 WHERE 条件</code>：修改满足条件的行。</li><li><code>DELETE FROM 表 WHERE 条件</code>：删除满足条件的行。</li></ul><p>本站每次运行都会使用一份全新的数据库副本，所以你可以放心练习——练习题会在你的语句之后运行一条“判题查询”来检查数据是否被正确修改。</p>",
          en: "<p>So far we've only read data. These three statements write it:</p><ul><li><code>INSERT INTO table (cols...) VALUES (vals...)</code>: add rows.</li><li><code>UPDATE table SET col = value WHERE condition</code>: change matching rows.</li><li><code>DELETE FROM table WHERE condition</code>: remove matching rows.</li></ul><p>Every run on this site uses a fresh copy of the database, so practise freely — exercises run a “grading query” after your statements to check the data changed correctly.</p>",
          vi: "<p>Đến giờ ta chỉ đọc dữ liệu. Ba câu lệnh sau dùng để ghi:</p><ul><li><code>INSERT INTO bảng (cột...) VALUES (giá trị...)</code>: thêm dòng.</li><li><code>UPDATE bảng SET cột = giá trị WHERE điều kiện</code>: sửa các dòng thỏa điều kiện.</li><li><code>DELETE FROM bảng WHERE điều kiện</code>: xóa các dòng thỏa điều kiện.</li></ul><p>Mỗi lần chạy trên trang này đều dùng một bản sao mới của cơ sở dữ liệu, nên cứ thoải mái luyện tập — bài tập sẽ chạy một “truy vấn chấm điểm” sau câu lệnh của bạn để kiểm tra dữ liệu đã được sửa đúng chưa.</p>",
        },
        figure: "images/dml.svg",
        caption: {
          zh: "<b>图解：</b>INSERT 增加一行（绿色），UPDATE 修改单元格（黄色），DELETE 删除行（红色）。",
          en: "<b>Diagram:</b> INSERT adds a row (green), UPDATE changes cells (yellow), DELETE removes rows (red).",
          vi: "<b>Minh họa:</b> INSERT thêm một dòng (xanh lá), UPDATE sửa ô (vàng), DELETE xóa dòng (đỏ).",
        },
      },
      {
        warn: true,
        callout: {
          zh: "<b>⚠️ 最危险的一行 SQL</b><code>UPDATE employees SET salary = 0;</code> 或 <code>DELETE FROM orders;</code>——忘了写 WHERE，就会修改/删除<b>整张表</b>。好习惯：先用同样的 WHERE 写一条 SELECT 确认会影响哪些行，再改成 UPDATE / DELETE。",
          en: "<b>⚠️ The most dangerous line of SQL</b><code>UPDATE employees SET salary = 0;</code> or <code>DELETE FROM orders;</code> — forget the WHERE and you change/delete the <b>whole table</b>. Good habit: run a SELECT with the same WHERE first to see which rows are affected, then turn it into UPDATE / DELETE.",
          vi: "<b>⚠️ Dòng SQL nguy hiểm nhất</b><code>UPDATE employees SET salary = 0;</code> hoặc <code>DELETE FROM orders;</code> — quên WHERE là bạn sửa/xóa <b>toàn bộ bảng</b>. Thói quen tốt: chạy SELECT với cùng WHERE trước để xem dòng nào bị ảnh hưởng, rồi mới đổi thành UPDATE / DELETE.",
        },
      },
      {
        example: {
          note: { zh: "新增一位客户，然后查看结果（两条语句一起运行）：", en: "Add a customer, then look at the table (two statements run together):", vi: "Thêm một khách hàng rồi xem bảng (chạy hai câu lệnh cùng lúc):" },
          sql: "INSERT INTO customers (id, name, city, signup_date)\nVALUES (7, 'Nguyen An', 'Hanoi', '2024-07-01');\n\nSELECT * FROM customers;",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "新增部门", en: "Add a department", vi: "Thêm phòng ban" },
        prompt: {
          zh: "新增一个部门：<code>id = 6</code>，名称 <code>'Finance'</code>，位置 <code>'Hangzhou'</code>。",
          en: "Insert a new department: <code>id = 6</code>, name <code>'Finance'</code>, location <code>'Hangzhou'</code>.",
          vi: "Thêm một phòng ban mới: <code>id = 6</code>, tên <code>'Finance'</code>, địa điểm <code>'Hangzhou'</code>.",
        },
        hint: { zh: "<code>INSERT INTO departments (id, name, location) VALUES (...);</code>", en: "<code>INSERT INTO departments (id, name, location) VALUES (...);</code>", vi: "<code>INSERT INTO departments (id, name, location) VALUES (...);</code>" },
        solution: "INSERT INTO departments (id, name, location)\nVALUES (6, 'Finance', 'Hangzhou');",
        check: "SELECT * FROM departments ORDER BY id",
        ordered: true,
        steps: {
          zh: ["列出要写入的列 <code>(id, name, location)</code>，这样即使表结构以后加了列也不会出错。", "VALUES 里的值与列一一对应，文本用单引号。", "判题查询显示部门表现在有 6 行，最后一行是 Finance。"],
          en: ["List the target columns <code>(id, name, location)</code> so the statement survives future schema changes.", "VALUES must match the columns one-to-one; text uses single quotes.", "The grading query shows 6 departments now, with Finance last."],
          vi: ["Liệt kê các cột đích <code>(id, name, location)</code> để câu lệnh vẫn đúng khi cấu trúc bảng thay đổi sau này.", "VALUES phải khớp từng cột; chuỗi dùng nháy đơn.", "Truy vấn chấm điểm cho thấy giờ có 6 phòng ban, Finance ở cuối."],
        },
      },
      {
        title: { zh: "销售部加薪 10%", en: "10% raise for Sales", vi: "Tăng lương 10% cho phòng Sales" },
        prompt: {
          zh: "给销售部（<code>dept_id = 3</code>）的所有员工加薪 10%。",
          en: "Give everyone in Sales (<code>dept_id = 3</code>) a 10% raise.",
          vi: "Tăng lương 10% cho mọi người trong phòng Sales (<code>dept_id = 3</code>).",
        },
        hint: { zh: "<code>UPDATE employees SET salary = salary * 1.1 WHERE dept_id = 3;</code>", en: "<code>UPDATE employees SET salary = salary * 1.1 WHERE dept_id = 3;</code>", vi: "<code>UPDATE employees SET salary = salary * 1.1 WHERE dept_id = 3;</code>" },
        solution: "UPDATE employees\nSET salary = salary * 1.1\nWHERE dept_id = 3;",
        check: "SELECT name, salary FROM employees ORDER BY id",
        ordered: true,
        steps: {
          zh: ["<code>SET salary = salary * 1.1</code>：右边的 salary 是旧值，算出新值后写回。", "WHERE 只选中销售部的 Frank、Grace、Henry。", "结果：12000 → 13200，13500 → 14850，23000 → 25300；其他人不变。"],
          en: ["<code>SET salary = salary * 1.1</code>: the right-hand salary is the old value; the new value is written back.", "WHERE selects only Sales: Frank, Grace, Henry.", "Result: 12000 → 13200, 13500 → 14850, 23000 → 25300; everyone else unchanged."],
          vi: ["<code>SET salary = salary * 1.1</code>: salary bên phải là giá trị cũ; giá trị mới được ghi lại.", "WHERE chỉ chọn phòng Sales: Frank, Grace, Henry.", "Kết quả: 12000 → 13200, 13500 → 14850, 23000 → 25300; những người khác không đổi."],
        },
      },
      {
        title: { zh: "删除已取消订单", en: "Delete cancelled orders", vi: "Xóa đơn đã hủy" },
        prompt: { zh: "删除所有状态为 <code>'cancelled'</code> 的订单。", en: "Delete every order with status <code>'cancelled'</code>.", vi: "Xóa mọi đơn hàng có trạng thái <code>'cancelled'</code>." },
        hint: { zh: "先用 <code>SELECT * FROM orders WHERE status = 'cancelled'</code> 确认，再改成 DELETE。", en: "Check with <code>SELECT * FROM orders WHERE status = 'cancelled'</code> first, then change it to DELETE.", vi: "Kiểm tra bằng <code>SELECT * FROM orders WHERE status = 'cancelled'</code> trước, rồi đổi thành DELETE." },
        solution: "DELETE FROM orders\nWHERE status = 'cancelled';",
        check: "SELECT status, COUNT(*) AS n FROM orders GROUP BY status ORDER BY status",
        ordered: true,
        steps: {
          zh: ["先 SELECT 确认：只有订单 6（Bookshelf）是 cancelled。", "DELETE 带上同样的 WHERE，只删这一行。", "判题查询按状态计数：completed 8、pending 1、shipped 2，cancelled 已不存在。"],
          en: ["SELECT first: only order 6 (Bookshelf) is cancelled.", "DELETE with the same WHERE removes just that row.", "The grading query counts by status: completed 8, pending 1, shipped 2 — no cancelled left."],
          vi: ["SELECT trước: chỉ đơn 6 (Bookshelf) bị hủy.", "DELETE với cùng WHERE chỉ xóa dòng đó.", "Truy vấn chấm điểm đếm theo trạng thái: completed 8, pending 1, shipped 2 — không còn cancelled."],
        },
      },
    ],
  }
);

if (typeof module !== "undefined") module.exports = { LESSONS };
