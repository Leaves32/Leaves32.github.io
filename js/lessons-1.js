// SQL course · lessons 1–5 · 中文 / English / Tiếng Việt
var LESSONS = (typeof LESSONS !== "undefined" && LESSONS) || [];

LESSONS.push(
  // ------------------------------------------------------------------ 1
  {
    id: "select",
    title: { zh: "SELECT：从表中取数据", en: "SELECT: reading data", vi: "SELECT: lấy dữ liệu" },
    summary: {
      zh: "SQL 的第一句话：从哪张表（FROM）取哪些列（SELECT）。",
      en: "Your first SQL sentence: which columns (SELECT) from which table (FROM).",
      vi: "Câu SQL đầu tiên: lấy những cột nào (SELECT) từ bảng nào (FROM).",
    },
    sections: [
      {
        h: { zh: "表、行和列", en: "Tables, rows and columns", vi: "Bảng, dòng và cột" },
        html: {
          zh: "<p>数据库里的数据存放在<b>表</b>中，就像一张 Excel 表格：每一<b>行</b>是一条记录（一个员工），每一<b>列</b>是一个属性（姓名、工资）。<code>SELECT</code> 语句告诉数据库：<em>“我要看哪些列”</em>。</p>",
          en: "<p>Data in a database lives in <b>tables</b>, much like a spreadsheet: each <b>row</b> is one record (an employee), each <b>column</b> is one attribute (name, salary). A <code>SELECT</code> statement tells the database <em>“which columns I want to see”</em>.</p>",
          vi: "<p>Dữ liệu trong cơ sở dữ liệu được lưu trong các <b>bảng</b>, giống như bảng tính Excel: mỗi <b>dòng</b> là một bản ghi (một nhân viên), mỗi <b>cột</b> là một thuộc tính (tên, lương). Câu lệnh <code>SELECT</code> cho cơ sở dữ liệu biết <em>“tôi muốn xem những cột nào”</em>.</p>",
        },
        figure: "images/select.svg",
        caption: {
          zh: "<b>图解：</b>SELECT 就像“竖着切”表格——只留下你点名的列，行数不变。",
          en: "<b>Diagram:</b> SELECT slices the table vertically — only the columns you name are kept; the number of rows stays the same.",
          vi: "<b>Minh họa:</b> SELECT “cắt dọc” bảng — chỉ giữ lại các cột bạn chọn; số dòng không đổi.",
        },
      },
      {
        h: { zh: "基本语法", en: "Basic syntax", vi: "Cú pháp cơ bản" },
        code: "SELECT column1, column2   -- 要哪些列 / which columns / cột nào\nFROM table_name;          -- 从哪张表 / which table / bảng nào",
        html: {
          zh: "<ul><li><code>SELECT *</code> 表示所有列。</li><li>列之间用逗号分隔，语句以分号结尾。</li><li>SQL 关键字不区分大小写，但习惯上写成大写。</li><li>可以用 <code>AS</code> 给列起<b>别名</b>，也可以直接做计算，例如 <code>salary * 12 AS yearly</code>。</li></ul>",
          en: "<ul><li><code>SELECT *</code> means all columns.</li><li>Separate columns with commas; end the statement with a semicolon.</li><li>Keywords are case-insensitive, but are usually written in UPPERCASE.</li><li>Use <code>AS</code> to give a column an <b>alias</b>; you can also compute values, e.g. <code>salary * 12 AS yearly</code>.</li></ul>",
          vi: "<ul><li><code>SELECT *</code> nghĩa là lấy tất cả các cột.</li><li>Các cột cách nhau bằng dấu phẩy; kết thúc câu lệnh bằng dấu chấm phẩy.</li><li>Từ khóa SQL không phân biệt hoa thường, nhưng thường được viết HOA.</li><li>Dùng <code>AS</code> để đặt <b>bí danh</b> cho cột; bạn cũng có thể tính toán, ví dụ <code>salary * 12 AS yearly</code>.</li></ul>",
        },
      },
      {
        example: {
          note: { zh: "取出所有员工的姓名和月薪，并计算年薪：", en: "Get every employee's name and monthly salary, and compute the yearly salary:", vi: "Lấy tên và lương tháng của mọi nhân viên, đồng thời tính lương năm:" },
          sql: "SELECT name, salary, salary * 12 AS yearly_salary\nFROM employees;",
        },
      },
      {
        callout: {
          zh: "<b>小贴士</b>在真实项目里尽量少用 <code>SELECT *</code>：只取需要的列，查询更快，也不容易因为表结构变化而出错。",
          en: "<b>Tip</b>In real projects avoid <code>SELECT *</code>: selecting only the columns you need is faster and won't break when the table changes.",
          vi: "<b>Mẹo</b>Trong dự án thật, hạn chế dùng <code>SELECT *</code>: chỉ lấy cột cần thiết sẽ nhanh hơn và không bị lỗi khi cấu trúc bảng thay đổi.",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "查看整张部门表", en: "View the whole departments table", vi: "Xem toàn bộ bảng phòng ban" },
        prompt: { zh: "查询 <code>departments</code> 表的<b>所有列</b>和所有行。", en: "Return <b>all columns</b> and all rows of the <code>departments</code> table.", vi: "Lấy <b>tất cả các cột</b> và tất cả các dòng của bảng <code>departments</code>." },
        hint: { zh: "用 <code>*</code> 代表所有列。", en: "Use <code>*</code> for all columns.", vi: "Dùng <code>*</code> để chỉ tất cả các cột." },
        solution: "SELECT *\nFROM departments;",
        steps: {
          zh: ["<code>FROM departments</code>：先确定数据来源是部门表。", "<code>SELECT *</code>：星号表示把每一列都取出来。", "没有任何筛选，所以 5 个部门全部返回。"],
          en: ["<code>FROM departments</code>: first pick the source table.", "<code>SELECT *</code>: the star means every column.", "There is no filter, so all 5 departments come back."],
          vi: ["<code>FROM departments</code>: trước tiên chọn bảng nguồn.", "<code>SELECT *</code>: dấu sao nghĩa là mọi cột.", "Không có điều kiện lọc nên cả 5 phòng ban đều được trả về."],
        },
      },
      {
        title: { zh: "客户名单", en: "Customer list", vi: "Danh sách khách hàng" },
        prompt: { zh: "列出每位客户的 <code>name</code> 和 <code>city</code>（只要这两列）。", en: "List each customer's <code>name</code> and <code>city</code> (only these two columns).", vi: "Liệt kê <code>name</code> và <code>city</code> của mỗi khách hàng (chỉ hai cột này)." },
        hint: { zh: "在 SELECT 后面写列名，用逗号分隔。", en: "Write the column names after SELECT, separated by a comma.", vi: "Viết tên cột sau SELECT, cách nhau bằng dấu phẩy." },
        solution: "SELECT name, city\nFROM customers;",
        steps: {
          zh: ["数据来自 <code>customers</code> 表。", "只点名 <code>name</code> 和 <code>city</code> 两列，其他列（id、signup_date）被“竖着切掉”。", "行数不变：6 位客户都在。"],
          en: ["The data comes from <code>customers</code>.", "Only <code>name</code> and <code>city</code> are named, so the other columns (id, signup_date) are sliced away.", "Row count is unchanged: all 6 customers appear."],
          vi: ["Dữ liệu lấy từ bảng <code>customers</code>.", "Chỉ chọn <code>name</code> và <code>city</code>, các cột khác (id, signup_date) bị “cắt bỏ”.", "Số dòng không đổi: đủ 6 khách hàng."],
        },
      },
      {
        title: { zh: "计算订单金额", en: "Compute order totals", vi: "Tính tổng tiền đơn hàng" },
        prompt: {
          zh: "对每个订单，显示 <code>product</code> 和总金额（<code>quantity * price</code>），总金额列命名为 <code>total</code>。",
          en: "For each order show <code>product</code> and the total amount (<code>quantity * price</code>) named <code>total</code>.",
          vi: "Với mỗi đơn hàng, hiển thị <code>product</code> và tổng tiền (<code>quantity * price</code>) đặt tên là <code>total</code>.",
        },
        hint: { zh: "SELECT 里可以写表达式，再用 <code>AS total</code> 起别名。", en: "You can write an expression in SELECT and alias it with <code>AS total</code>.", vi: "Có thể viết biểu thức trong SELECT rồi đặt bí danh bằng <code>AS total</code>." },
        solution: "SELECT product, quantity * price AS total\nFROM orders;",
        steps: {
          zh: ["逐行读取 <code>orders</code>。", "每一行都计算 <code>quantity * price</code>，例如 Mouse：2 × 99 = 198。", "<code>AS total</code> 让结果列有一个好读的名字。"],
          en: ["Read <code>orders</code> row by row.", "For each row compute <code>quantity * price</code>, e.g. Mouse: 2 × 99 = 198.", "<code>AS total</code> gives the computed column a readable name."],
          vi: ["Đọc bảng <code>orders</code> từng dòng.", "Mỗi dòng tính <code>quantity * price</code>, ví dụ Mouse: 2 × 99 = 198.", "<code>AS total</code> đặt cho cột tính toán một cái tên dễ đọc."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 2
  {
    id: "where",
    title: { zh: "WHERE：筛选行", en: "WHERE: filtering rows", vi: "WHERE: lọc dòng" },
    summary: {
      zh: "用条件只保留需要的行：比较、AND/OR、IN、BETWEEN、LIKE。",
      en: "Keep only the rows you need: comparisons, AND/OR, IN, BETWEEN, LIKE.",
      vi: "Chỉ giữ những dòng cần thiết: so sánh, AND/OR, IN, BETWEEN, LIKE.",
    },
    sections: [
      {
        html: {
          zh: "<p>如果说 SELECT 是“竖着切”，那么 <code>WHERE</code> 就是“横着筛”：数据库会对<b>每一行</b>检查条件，结果为真的行才会留下。</p>",
          en: "<p>If SELECT slices vertically, <code>WHERE</code> filters horizontally: the database tests the condition on <b>every row</b> and keeps only the rows where it is true.</p>",
          vi: "<p>Nếu SELECT là “cắt dọc” thì <code>WHERE</code> là “lọc ngang”: cơ sở dữ liệu kiểm tra điều kiện trên <b>từng dòng</b> và chỉ giữ lại những dòng thỏa mãn.</p>",
        },
        figure: "images/where.svg",
        caption: {
          zh: "<b>图解：</b>每一行都经过条件检查，绿色（真）留下，红色（假）被丢弃。",
          en: "<b>Diagram:</b> every row is tested; green rows (true) pass, red rows (false) are dropped.",
          vi: "<b>Minh họa:</b> mỗi dòng đều được kiểm tra; dòng xanh (đúng) được giữ, dòng đỏ (sai) bị loại.",
        },
      },
      {
        h: { zh: "常用条件", en: "Common conditions", vi: "Các điều kiện thường dùng" },
        html: {
          zh: "<ul><li>比较：<code>=</code> <code>&lt;&gt;</code>（不等于） <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code></li><li>组合：<code>AND</code>（都要满足）、<code>OR</code>（满足其一）、<code>NOT</code></li><li>列表：<code>status IN ('shipped', 'pending')</code></li><li>范围：<code>salary BETWEEN 10000 AND 20000</code>（包含两端）</li><li>模糊匹配：<code>name LIKE 'D%'</code>（<code>%</code> 任意多个字符，<code>_</code> 一个字符）</li></ul>",
          en: "<ul><li>Compare: <code>=</code> <code>&lt;&gt;</code> (not equal) <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code></li><li>Combine: <code>AND</code> (both), <code>OR</code> (either), <code>NOT</code></li><li>Lists: <code>status IN ('shipped', 'pending')</code></li><li>Ranges: <code>salary BETWEEN 10000 AND 20000</code> (inclusive)</li><li>Patterns: <code>name LIKE 'D%'</code> (<code>%</code> any characters, <code>_</code> exactly one)</li></ul>",
          vi: "<ul><li>So sánh: <code>=</code> <code>&lt;&gt;</code> (khác) <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code></li><li>Kết hợp: <code>AND</code> (cả hai), <code>OR</code> (một trong hai), <code>NOT</code></li><li>Danh sách: <code>status IN ('shipped', 'pending')</code></li><li>Khoảng: <code>salary BETWEEN 10000 AND 20000</code> (bao gồm hai đầu)</li><li>Mẫu: <code>name LIKE 'D%'</code> (<code>%</code> nhiều ký tự bất kỳ, <code>_</code> đúng một ký tự)</li></ul>",
        },
      },
      {
        example: {
          note: { zh: "工程部（dept_id = 1）里月薪不低于 20000 的人：", en: "People in Engineering (dept_id = 1) earning at least 20000:", vi: "Những người ở phòng Kỹ thuật (dept_id = 1) có lương từ 20000 trở lên:" },
          sql: "SELECT name, salary\nFROM employees\nWHERE dept_id = 1 AND salary >= 20000;",
        },
      },
      {
        example: {
          note: { zh: "产品名里包含 “Desk” 的订单：", en: "Orders whose product name contains “Desk”:", vi: "Các đơn hàng có tên sản phẩm chứa “Desk”:" },
          sql: "SELECT id, product, price\nFROM orders\nWHERE product LIKE '%Desk%';",
        },
      },
      {
        warn: true,
        callout: {
          zh: "<b>注意优先级</b><code>AND</code> 比 <code>OR</code> 先计算。混用时请加括号：<code>WHERE (a OR b) AND c</code>。文本要用单引号 <code>'...'</code>。",
          en: "<b>Watch precedence</b><code>AND</code> is evaluated before <code>OR</code>. Use parentheses when mixing them: <code>WHERE (a OR b) AND c</code>. Text values use single quotes <code>'...'</code>.",
          vi: "<b>Chú ý thứ tự ưu tiên</b><code>AND</code> được tính trước <code>OR</code>. Khi dùng chung hãy thêm ngoặc: <code>WHERE (a OR b) AND c</code>. Giá trị chuỗi dùng dấu nháy đơn <code>'...'</code>.",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "高薪员工", en: "High earners", vi: "Nhân viên lương cao" },
        prompt: { zh: "找出月薪 <b>高于 20000</b> 的员工，显示 <code>name</code> 和 <code>salary</code>。", en: "Find employees whose salary is <b>greater than 20000</b>; show <code>name</code> and <code>salary</code>.", vi: "Tìm nhân viên có lương <b>lớn hơn 20000</b>; hiển thị <code>name</code> và <code>salary</code>." },
        hint: { zh: "<code>WHERE salary &gt; 20000</code>（注意不包含 20000 本身）。", en: "<code>WHERE salary &gt; 20000</code> (20000 itself is not included).", vi: "<code>WHERE salary &gt; 20000</code> (không bao gồm 20000)." },
        solution: "SELECT name, salary\nFROM employees\nWHERE salary > 20000;",
        steps: {
          zh: ["对 10 名员工逐行判断 <code>salary &gt; 20000</code>。", "David 正好 20000，不满足“大于”，被排除。", "留下 Alice (28000)、Carol (21000)、Henry (23000)。"],
          en: ["Test <code>salary &gt; 20000</code> on each of the 10 employees.", "David has exactly 20000, which is not “greater than”, so he's excluded.", "Alice (28000), Carol (21000) and Henry (23000) remain."],
          vi: ["Kiểm tra <code>salary &gt; 20000</code> trên từng nhân viên trong 10 người.", "David có đúng 20000, không “lớn hơn”, nên bị loại.", "Còn lại Alice (28000), Carol (21000) và Henry (23000)."],
        },
      },
      {
        title: { zh: "未完成的订单", en: "Orders still in progress", vi: "Đơn hàng đang xử lý" },
        prompt: {
          zh: "找出状态为 <code>'shipped'</code> 或 <code>'pending'</code> 的订单，显示 <code>id</code>、<code>product</code>、<code>status</code>。",
          en: "Find orders whose status is <code>'shipped'</code> or <code>'pending'</code>; show <code>id</code>, <code>product</code>, <code>status</code>.",
          vi: "Tìm đơn hàng có trạng thái <code>'shipped'</code> hoặc <code>'pending'</code>; hiển thị <code>id</code>, <code>product</code>, <code>status</code>.",
        },
        hint: { zh: "试试 <code>IN (...)</code>，比写两个 OR 更简洁。", en: "Try <code>IN (...)</code> — shorter than two ORs.", vi: "Thử <code>IN (...)</code> — gọn hơn hai lần OR." },
        solution: "SELECT id, product, status\nFROM orders\nWHERE status IN ('shipped', 'pending');",
        steps: {
          zh: ["<code>IN ('shipped','pending')</code> 等价于 <code>status = 'shipped' OR status = 'pending'</code>。", "订单 4、8 是 shipped，订单 11 是 pending。", "共 3 行。"],
          en: ["<code>IN ('shipped','pending')</code> equals <code>status = 'shipped' OR status = 'pending'</code>.", "Orders 4 and 8 are shipped; order 11 is pending.", "3 rows in total."],
          vi: ["<code>IN ('shipped','pending')</code> tương đương <code>status = 'shipped' OR status = 'pending'</code>.", "Đơn 4 và 8 đang shipped; đơn 11 đang pending.", "Tổng cộng 3 dòng."],
        },
      },
      {
        title: { zh: "按入职时间筛选", en: "Filter by hire date", vi: "Lọc theo ngày vào làm" },
        prompt: {
          zh: "找出在 <b>2020 年到 2022 年</b>（含）入职的员工，显示 <code>name</code> 和 <code>hire_date</code>。",
          en: "Find employees hired <b>from 2020 through 2022</b> (inclusive); show <code>name</code> and <code>hire_date</code>.",
          vi: "Tìm nhân viên vào làm <b>từ năm 2020 đến hết 2022</b>; hiển thị <code>name</code> và <code>hire_date</code>.",
        },
        hint: {
          zh: "日期以文本 <code>'YYYY-MM-DD'</code> 存储，可以直接比较：<code>BETWEEN '2020-01-01' AND '2022-12-31'</code>。",
          en: "Dates are stored as <code>'YYYY-MM-DD'</code> text and compare correctly: <code>BETWEEN '2020-01-01' AND '2022-12-31'</code>.",
          vi: "Ngày được lưu dạng chuỗi <code>'YYYY-MM-DD'</code> nên so sánh được: <code>BETWEEN '2020-01-01' AND '2022-12-31'</code>.",
        },
        solution: "SELECT name, hire_date\nFROM employees\nWHERE hire_date BETWEEN '2020-01-01' AND '2022-12-31';",
        steps: {
          zh: ["<code>BETWEEN a AND b</code> 包含两端，相当于 <code>&gt;= a AND &lt;= b</code>。", "ISO 格式的日期字符串按字典序比较，恰好等于时间先后。", "结果：Carol、Emma、Frank、Grace。"],
          en: ["<code>BETWEEN a AND b</code> includes both ends: <code>&gt;= a AND &lt;= b</code>.", "ISO date strings sort alphabetically in time order, so text comparison works.", "Result: Carol, Emma, Frank, Grace."],
          vi: ["<code>BETWEEN a AND b</code> bao gồm cả hai đầu: <code>&gt;= a AND &lt;= b</code>.", "Chuỗi ngày dạng ISO sắp xếp theo chữ cái cũng đúng theo thời gian.", "Kết quả: Carol, Emma, Frank, Grace."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 3
  {
    id: "order-by",
    title: { zh: "ORDER BY、LIMIT 与 DISTINCT", en: "ORDER BY, LIMIT & DISTINCT", vi: "ORDER BY, LIMIT & DISTINCT" },
    summary: {
      zh: "排序、只取前 N 行、去掉重复值。",
      en: "Sort results, keep only the top N rows, and remove duplicates.",
      vi: "Sắp xếp kết quả, chỉ lấy N dòng đầu và loại bỏ giá trị trùng.",
    },
    sections: [
      {
        html: {
          zh: "<p>数据库默认<b>不保证</b>返回顺序。想要有序，就必须写 <code>ORDER BY</code>：<code>ASC</code> 升序（默认），<code>DESC</code> 降序。可以按多列排序：先按第一列，相同时再按第二列。</p><p><code>LIMIT n</code> 在排序<b>之后</b>只保留前 n 行，常用于“前 3 名”。<code>DISTINCT</code> 去掉完全重复的行。</p>",
          en: "<p>A database does <b>not</b> guarantee row order unless you ask. Use <code>ORDER BY</code>: <code>ASC</code> ascending (default) or <code>DESC</code> descending. You can sort by several columns: first by the first, ties broken by the second.</p><p><code>LIMIT n</code> keeps the first n rows <b>after</b> sorting — perfect for “top 3”. <code>DISTINCT</code> removes duplicate rows.</p>",
          vi: "<p>Cơ sở dữ liệu <b>không</b> đảm bảo thứ tự dòng nếu bạn không yêu cầu. Dùng <code>ORDER BY</code>: <code>ASC</code> tăng dần (mặc định) hoặc <code>DESC</code> giảm dần. Có thể sắp xếp theo nhiều cột: trước theo cột đầu, nếu bằng nhau thì theo cột thứ hai.</p><p><code>LIMIT n</code> giữ n dòng đầu <b>sau khi</b> sắp xếp — rất hợp cho “top 3”. <code>DISTINCT</code> loại bỏ các dòng trùng lặp.</p>",
        },
        figure: "images/order_by.svg",
        caption: {
          zh: "<b>图解：</b>先 ORDER BY 排好顺序，再由 LIMIT 在第 3 行下面“剪一刀”。",
          en: "<b>Diagram:</b> ORDER BY sorts first, then LIMIT “cuts” below row 3.",
          vi: "<b>Minh họa:</b> ORDER BY sắp xếp trước, sau đó LIMIT “cắt” ngay dưới dòng 3.",
        },
      },
      {
        example: {
          note: { zh: "工资最高的 3 个人：", en: "The 3 highest-paid people:", vi: "3 người có lương cao nhất:" },
          sql: "SELECT name, salary\nFROM employees\nORDER BY salary DESC\nLIMIT 3;",
        },
      },
      {
        example: {
          note: { zh: "订单里出现过哪些类别？", en: "Which categories appear in orders?", vi: "Những danh mục nào xuất hiện trong đơn hàng?" },
          sql: "SELECT DISTINCT category\nFROM orders;",
        },
      },
      {
        callout: {
          zh: "<b>执行顺序</b>SQL 的书写顺序是 SELECT → FROM → WHERE → ORDER BY → LIMIT，但实际执行顺序是 FROM → WHERE → SELECT → ORDER BY → LIMIT。所以 ORDER BY 里可以使用 SELECT 中定义的别名。",
          en: "<b>Execution order</b>You write SELECT → FROM → WHERE → ORDER BY → LIMIT, but the database runs FROM → WHERE → SELECT → ORDER BY → LIMIT. That's why ORDER BY can use aliases defined in SELECT.",
          vi: "<b>Thứ tự thực thi</b>Bạn viết SELECT → FROM → WHERE → ORDER BY → LIMIT, nhưng cơ sở dữ liệu chạy FROM → WHERE → SELECT → ORDER BY → LIMIT. Vì vậy ORDER BY có thể dùng bí danh định nghĩa trong SELECT.",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "工资从高到低", en: "Salaries high to low", vi: "Lương từ cao xuống thấp" },
        prompt: { zh: "列出所有员工的 <code>name</code> 和 <code>salary</code>，按工资<b>从高到低</b>排序。", en: "List every employee's <code>name</code> and <code>salary</code>, sorted <b>highest first</b>.", vi: "Liệt kê <code>name</code> và <code>salary</code> của mọi nhân viên, sắp xếp <b>cao nhất trước</b>." },
        hint: { zh: "<code>ORDER BY salary DESC</code>", en: "<code>ORDER BY salary DESC</code>", vi: "<code>ORDER BY salary DESC</code>" },
        solution: "SELECT name, salary\nFROM employees\nORDER BY salary DESC;",
        ordered: true,
        steps: {
          zh: ["先取出 10 行的姓名和工资。", "<code>DESC</code> 让最大值排第一：Alice 28000 在最上面。", "实习生 Jack (6000) 排最后。"],
          en: ["Take name and salary for all 10 rows.", "<code>DESC</code> puts the largest first: Alice with 28000 is on top.", "Intern Jack (6000) ends up last."],
          vi: ["Lấy tên và lương của cả 10 dòng.", "<code>DESC</code> đưa giá trị lớn nhất lên đầu: Alice với 28000 đứng đầu.", "Thực tập sinh Jack (6000) ở cuối cùng."],
        },
      },
      {
        title: { zh: "金额前三的订单", en: "Top 3 orders by amount", vi: "3 đơn hàng giá trị cao nhất" },
        prompt: {
          zh: "找出总金额（<code>quantity * price</code>）最高的 <b>3</b> 个订单，显示 <code>product</code> 和 <code>total</code>，按金额从高到低。",
          en: "Find the <b>3</b> orders with the highest total (<code>quantity * price</code>); show <code>product</code> and <code>total</code>, highest first.",
          vi: "Tìm <b>3</b> đơn hàng có tổng tiền (<code>quantity * price</code>) cao nhất; hiển thị <code>product</code> và <code>total</code>, cao nhất trước.",
        },
        hint: { zh: "先算出别名 <code>total</code>，再 <code>ORDER BY total DESC LIMIT 3</code>。", en: "Compute the alias <code>total</code>, then <code>ORDER BY total DESC LIMIT 3</code>.", vi: "Tính bí danh <code>total</code>, rồi <code>ORDER BY total DESC LIMIT 3</code>." },
        solution: "SELECT product, quantity * price AS total\nFROM orders\nORDER BY total DESC\nLIMIT 3;",
        ordered: true,
        steps: {
          zh: ["每个订单算出 total：Laptop 6999，Monitor 2 × 1599 = 3198……", "按 total 降序排列。", "LIMIT 3 只留前三：Laptop、Monitor、Desk Chair (1299)。"],
          en: ["Compute total for each order: Laptop 6999, Monitor 2 × 1599 = 3198, …", "Sort by total descending.", "LIMIT 3 keeps the top three: Laptop, Monitor, Desk Chair (1299)."],
          vi: ["Tính total cho mỗi đơn: Laptop 6999, Monitor 2 × 1599 = 3198, …", "Sắp xếp total giảm dần.", "LIMIT 3 giữ ba dòng đầu: Laptop, Monitor, Desk Chair (1299)."],
        },
      },
      {
        title: { zh: "客户来自哪些城市", en: "Which cities customers live in", vi: "Khách hàng ở những thành phố nào" },
        prompt: {
          zh: "列出客户所在的<b>不重复</b>城市（只有 <code>city</code> 一列），按字母顺序排列。",
          en: "List the <b>distinct</b> customer cities (one column, <code>city</code>), in alphabetical order.",
          vi: "Liệt kê các thành phố <b>không trùng lặp</b> của khách hàng (một cột <code>city</code>), theo thứ tự bảng chữ cái.",
        },
        hint: { zh: "<code>SELECT DISTINCT city ... ORDER BY city</code>", en: "<code>SELECT DISTINCT city ... ORDER BY city</code>", vi: "<code>SELECT DISTINCT city ... ORDER BY city</code>" },
        solution: "SELECT DISTINCT city\nFROM customers\nORDER BY city;",
        ordered: true,
        steps: {
          zh: ["6 位客户的城市里，Shanghai 和 Beijing 各出现两次。", "<code>DISTINCT</code> 把重复的合并成一行，剩下 4 个城市。", "<code>ORDER BY city</code> 按字母升序：Beijing、Hangzhou、Shanghai、Shenzhen。"],
          en: ["Among 6 customers, Shanghai and Beijing each appear twice.", "<code>DISTINCT</code> merges duplicates, leaving 4 cities.", "<code>ORDER BY city</code> sorts A→Z: Beijing, Hangzhou, Shanghai, Shenzhen."],
          vi: ["Trong 6 khách hàng, Shanghai và Beijing mỗi nơi xuất hiện hai lần.", "<code>DISTINCT</code> gộp các giá trị trùng, còn lại 4 thành phố.", "<code>ORDER BY city</code> sắp xếp A→Z: Beijing, Hangzhou, Shanghai, Shenzhen."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 4
  {
    id: "null",
    title: { zh: "NULL：处理缺失值", en: "NULL: missing values", vi: "NULL: giá trị bị thiếu" },
    summary: {
      zh: "NULL 表示“未知”。学会 IS NULL 和 COALESCE，避开最常见的坑。",
      en: "NULL means “unknown”. Learn IS NULL and COALESCE and avoid the most common trap.",
      vi: "NULL nghĩa là “không biết”. Học IS NULL và COALESCE để tránh cái bẫy phổ biến nhất.",
    },
    sections: [
      {
        html: {
          zh: "<p><code>NULL</code> 不是 0，也不是空字符串，而是<b>“没有值 / 未知”</b>。任何值和 NULL 比较（包括 <code>NULL = NULL</code>）结果都是<b>未知</b>，WHERE 会把它当作“不满足”。所以：</p><ul><li>判断是否为空要用 <code>IS NULL</code> / <code>IS NOT NULL</code>，<b>不能</b>用 <code>= NULL</code>。</li><li><code>COALESCE(a, b, ...)</code> 返回第一个非 NULL 的值，常用来设置默认值。</li><li>NULL 参与计算，结果也是 NULL：<code>NULL + 1 = NULL</code>。</li></ul>",
          en: "<p><code>NULL</code> is not 0 and not an empty string — it means <b>“no value / unknown”</b>. Comparing anything with NULL (even <code>NULL = NULL</code>) gives <b>unknown</b>, which WHERE treats as “not true”. Therefore:</p><ul><li>Test for missing values with <code>IS NULL</code> / <code>IS NOT NULL</code>, <b>never</b> <code>= NULL</code>.</li><li><code>COALESCE(a, b, ...)</code> returns the first non-NULL value — great for defaults.</li><li>Arithmetic with NULL gives NULL: <code>NULL + 1 = NULL</code>.</li></ul>",
          vi: "<p><code>NULL</code> không phải 0, cũng không phải chuỗi rỗng — nó nghĩa là <b>“không có giá trị / không biết”</b>. So sánh bất kỳ thứ gì với NULL (kể cả <code>NULL = NULL</code>) đều cho kết quả <b>không xác định</b>, và WHERE coi đó là “không đúng”. Vì vậy:</p><ul><li>Kiểm tra giá trị thiếu bằng <code>IS NULL</code> / <code>IS NOT NULL</code>, <b>không bao giờ</b> dùng <code>= NULL</code>.</li><li><code>COALESCE(a, b, ...)</code> trả về giá trị khác NULL đầu tiên — rất tiện để đặt giá trị mặc định.</li><li>Tính toán với NULL cho ra NULL: <code>NULL + 1 = NULL</code>.</li></ul>",
        },
        figure: "images/null.svg",
        caption: {
          zh: "<b>图解：</b><code>= NULL</code> 一行都匹配不到；<code>IS NULL</code> 才能找出空值；<code>COALESCE</code> 把空值替换为默认值。",
          en: "<b>Diagram:</b> <code>= NULL</code> matches nothing; <code>IS NULL</code> finds the gaps; <code>COALESCE</code> fills them with a default.",
          vi: "<b>Minh họa:</b> <code>= NULL</code> không khớp dòng nào; <code>IS NULL</code> mới tìm được chỗ trống; <code>COALESCE</code> điền giá trị mặc định vào.",
        },
      },
      {
        example: {
          note: { zh: "看看 <code>= NULL</code> 有多“坑”——这条查询返回 0 行：", en: "See the trap — this query returns 0 rows:", vi: "Xem cái bẫy — câu này trả về 0 dòng:" },
          sql: "SELECT name, email\nFROM employees\nWHERE email = NULL;",
        },
      },
      {
        example: {
          note: { zh: "正确写法：", en: "The correct way:", vi: "Cách viết đúng:" },
          sql: "SELECT name, email\nFROM employees\nWHERE email IS NULL;",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "没有邮箱的员工", en: "Employees without email", vi: "Nhân viên không có email" },
        prompt: { zh: "找出 <code>email</code> 为空的员工，只显示 <code>name</code>。", en: "Find employees whose <code>email</code> is missing; show only <code>name</code>.", vi: "Tìm nhân viên không có <code>email</code>; chỉ hiển thị <code>name</code>." },
        hint: { zh: "<code>WHERE email IS NULL</code>", en: "<code>WHERE email IS NULL</code>", vi: "<code>WHERE email IS NULL</code>" },
        solution: "SELECT name\nFROM employees\nWHERE email IS NULL;",
        steps: {
          zh: ["逐行检查 email 是否为 NULL。", "<code>IS NULL</code> 对空值返回真（而 <code>= NULL</code> 永远是未知）。", "结果：Carol、Frank、Jack。"],
          en: ["Check each row's email for NULL.", "<code>IS NULL</code> is true for missing values (whereas <code>= NULL</code> is always unknown).", "Result: Carol, Frank, Jack."],
          vi: ["Kiểm tra email của từng dòng có phải NULL không.", "<code>IS NULL</code> trả về đúng với giá trị thiếu (còn <code>= NULL</code> luôn không xác định).", "Kết quả: Carol, Frank, Jack."],
        },
      },
      {
        title: { zh: "没有上级的人", en: "People with no manager", vi: "Người không có quản lý" },
        prompt: {
          zh: "找出 <code>manager_id</code> 为空的员工（通常是各部门负责人），显示 <code>name</code> 和 <code>title</code>。",
          en: "Find employees with no <code>manager_id</code> (usually department heads); show <code>name</code> and <code>title</code>.",
          vi: "Tìm nhân viên không có <code>manager_id</code> (thường là trưởng phòng); hiển thị <code>name</code> và <code>title</code>.",
        },
        hint: { zh: "和上一题一样，换成 <code>manager_id</code>。", en: "Same as before, but on <code>manager_id</code>.", vi: "Giống bài trước nhưng với <code>manager_id</code>." },
        solution: "SELECT name, title\nFROM employees\nWHERE manager_id IS NULL;",
        steps: {
          zh: ["manager_id 为空表示这个人没有上级。", "用 <code>IS NULL</code> 筛选。", "结果：Alice、David、Henry、Ivy。"],
          en: ["A NULL manager_id means the person reports to no one.", "Filter with <code>IS NULL</code>.", "Result: Alice, David, Henry, Ivy."],
          vi: ["manager_id là NULL nghĩa là người đó không báo cáo cho ai.", "Lọc bằng <code>IS NULL</code>.", "Kết quả: Alice, David, Henry, Ivy."],
        },
      },
      {
        title: { zh: "用默认值填空", en: "Fill blanks with a default", vi: "Điền giá trị mặc định" },
        prompt: {
          zh: "显示所有员工的 <code>name</code> 和邮箱；没有邮箱的显示为 <code>'no-email'</code>，该列命名为 <code>email</code>。",
          en: "Show every employee's <code>name</code> and email; when there is no email show <code>'no-email'</code>. Name the column <code>email</code>.",
          vi: "Hiển thị <code>name</code> và email của mọi nhân viên; nếu không có email thì hiện <code>'no-email'</code>. Đặt tên cột là <code>email</code>.",
        },
        hint: { zh: "<code>COALESCE(email, 'no-email') AS email</code>", en: "<code>COALESCE(email, 'no-email') AS email</code>", vi: "<code>COALESCE(email, 'no-email') AS email</code>" },
        solution: "SELECT name, COALESCE(email, 'no-email') AS email\nFROM employees;",
        steps: {
          zh: ["<code>COALESCE</code> 从左到右找第一个非 NULL 的值。", "有邮箱的人：返回原邮箱；没有的：返回 'no-email'。", "共 10 行，不会丢掉任何人。"],
          en: ["<code>COALESCE</code> returns the first non-NULL argument, left to right.", "If email exists it's returned; otherwise 'no-email'.", "All 10 rows are kept."],
          vi: ["<code>COALESCE</code> trả về đối số khác NULL đầu tiên, từ trái sang phải.", "Nếu có email thì trả về email; nếu không thì 'no-email'.", "Giữ đủ 10 dòng."],
        },
      },
    ],
  },

  // ------------------------------------------------------------------ 5
  {
    id: "aggregate",
    title: { zh: "聚合函数：COUNT / SUM / AVG", en: "Aggregate functions", vi: "Hàm tổng hợp" },
    summary: {
      zh: "把很多行“压缩”成一个数字：计数、求和、平均、最大、最小。",
      en: "Collapse many rows into one number: count, sum, average, max, min.",
      vi: "Gộp nhiều dòng thành một con số: đếm, tổng, trung bình, lớn nhất, nhỏ nhất.",
    },
    sections: [
      {
        html: {
          zh: "<p>聚合函数对一整列做计算，把多行变成一行：</p><ul><li><code>COUNT(*)</code> 行数；<code>COUNT(col)</code> 只数非 NULL 的值</li><li><code>SUM(col)</code> 求和、<code>AVG(col)</code> 平均值</li><li><code>MIN(col)</code> / <code>MAX(col)</code> 最小 / 最大值</li></ul><p>除 <code>COUNT(*)</code> 外，聚合函数都会<b>忽略 NULL</b>。</p>",
          en: "<p>Aggregate functions compute over a whole column and turn many rows into one:</p><ul><li><code>COUNT(*)</code> counts rows; <code>COUNT(col)</code> counts non-NULL values only</li><li><code>SUM(col)</code> total, <code>AVG(col)</code> average</li><li><code>MIN(col)</code> / <code>MAX(col)</code> smallest / largest</li></ul><p>Apart from <code>COUNT(*)</code>, aggregates <b>ignore NULLs</b>.</p>",
          vi: "<p>Hàm tổng hợp tính trên cả một cột và biến nhiều dòng thành một:</p><ul><li><code>COUNT(*)</code> đếm số dòng; <code>COUNT(col)</code> chỉ đếm giá trị khác NULL</li><li><code>SUM(col)</code> tổng, <code>AVG(col)</code> trung bình</li><li><code>MIN(col)</code> / <code>MAX(col)</code> nhỏ nhất / lớn nhất</li></ul><p>Ngoài <code>COUNT(*)</code>, các hàm tổng hợp đều <b>bỏ qua NULL</b>.</p>",
        },
        figure: "images/aggregate.svg",
        caption: {
          zh: "<b>图解：</b>一列 5 个工资值，经过不同聚合函数，各自“压缩”成一个数字。",
          en: "<b>Diagram:</b> five salary values, each aggregate collapses them into a single number.",
          vi: "<b>Minh họa:</b> năm giá trị lương, mỗi hàm tổng hợp gộp chúng thành một con số.",
        },
      },
      {
        example: {
          note: { zh: "<code>COUNT(*)</code> 和 <code>COUNT(email)</code> 的区别：", en: "The difference between <code>COUNT(*)</code> and <code>COUNT(email)</code>:", vi: "Sự khác nhau giữa <code>COUNT(*)</code> và <code>COUNT(email)</code>:" },
          sql: "SELECT COUNT(*) AS all_rows,\n       COUNT(email) AS with_email\nFROM employees;",
        },
      },
      {
        example: {
          note: { zh: "工程部的工资总额和平均工资（保留两位小数）：", en: "Engineering's total and average salary (rounded to 2 decimals):", vi: "Tổng lương và lương trung bình của phòng Kỹ thuật (làm tròn 2 chữ số):" },
          sql: "SELECT SUM(salary) AS total, ROUND(AVG(salary), 2) AS average\nFROM employees\nWHERE dept_id = 1;",
        },
      },
      {
        warn: true,
        callout: {
          zh: "<b>常见错误</b>聚合函数不能直接写在 WHERE 里（WHERE 在聚合之前执行）。想按聚合结果筛选，请看下一课的 <code>HAVING</code>。",
          en: "<b>Common mistake</b>You can't use aggregates inside WHERE (WHERE runs before aggregation). To filter on an aggregate, use <code>HAVING</code> — next lesson.",
          vi: "<b>Lỗi thường gặp</b>Không thể dùng hàm tổng hợp trong WHERE (WHERE chạy trước khi tổng hợp). Muốn lọc theo kết quả tổng hợp, hãy dùng <code>HAVING</code> — ở bài tiếp theo.",
        },
      },
    ],
    exercises: [
      {
        title: { zh: "公司有多少人", en: "How many employees", vi: "Công ty có bao nhiêu người" },
        prompt: { zh: "统计员工总数，结果一行一列。", en: "Count the total number of employees (one row, one column).", vi: "Đếm tổng số nhân viên (một dòng, một cột)." },
        hint: { zh: "<code>SELECT COUNT(*) FROM employees;</code>", en: "<code>SELECT COUNT(*) FROM employees;</code>", vi: "<code>SELECT COUNT(*) FROM employees;</code>" },
        solution: "SELECT COUNT(*) AS employee_count\nFROM employees;",
        steps: {
          zh: ["<code>COUNT(*)</code> 数的是行，不管某列是否为 NULL。", "employees 有 10 行。", "结果：10。"],
          en: ["<code>COUNT(*)</code> counts rows regardless of NULLs.", "employees has 10 rows.", "Result: 10."],
          vi: ["<code>COUNT(*)</code> đếm số dòng bất kể có NULL hay không.", "Bảng employees có 10 dòng.", "Kết quả: 10."],
        },
      },
      {
        title: { zh: "工资概况", en: "Salary overview", vi: "Tổng quan lương" },
        prompt: {
          zh: "在一行里返回三列：最高工资、最低工资、平均工资（顺序：max、min、avg）。",
          en: "Return one row with three columns: highest, lowest and average salary (in that order: max, min, avg).",
          vi: "Trả về một dòng với ba cột: lương cao nhất, thấp nhất và trung bình (theo thứ tự max, min, avg).",
        },
        hint: { zh: "<code>SELECT MAX(salary), MIN(salary), AVG(salary) ...</code>", en: "<code>SELECT MAX(salary), MIN(salary), AVG(salary) ...</code>", vi: "<code>SELECT MAX(salary), MIN(salary), AVG(salary) ...</code>" },
        solution: "SELECT MAX(salary) AS max_salary,\n       MIN(salary) AS min_salary,\n       AVG(salary) AS avg_salary\nFROM employees;",
        ordered: true,
        steps: {
          zh: ["同一个 SELECT 里可以放多个聚合函数。", "MAX = 28000 (Alice)，MIN = 6000 (Jack)。", "AVG = 167500 ÷ 10 = 16750。"],
          en: ["One SELECT can hold several aggregates.", "MAX = 28000 (Alice), MIN = 6000 (Jack).", "AVG = 167500 ÷ 10 = 16750."],
          vi: ["Một SELECT có thể chứa nhiều hàm tổng hợp.", "MAX = 28000 (Alice), MIN = 6000 (Jack).", "AVG = 167500 ÷ 10 = 16750."],
        },
      },
      {
        title: { zh: "已完成订单的收入", en: "Revenue from completed orders", vi: "Doanh thu từ đơn đã hoàn thành" },
        prompt: {
          zh: "计算所有状态为 <code>'completed'</code> 的订单的总收入（<code>quantity * price</code> 之和）。",
          en: "Compute total revenue (sum of <code>quantity * price</code>) for orders with status <code>'completed'</code>.",
          vi: "Tính tổng doanh thu (tổng <code>quantity * price</code>) của các đơn có trạng thái <code>'completed'</code>.",
        },
        hint: { zh: "先 WHERE 筛选，再 <code>SUM(quantity * price)</code>。", en: "Filter with WHERE, then <code>SUM(quantity * price)</code>.", vi: "Lọc bằng WHERE, rồi <code>SUM(quantity * price)</code>." },
        solution: "SELECT SUM(quantity * price) AS revenue\nFROM orders\nWHERE status = 'completed';",
        steps: {
          zh: ["WHERE 先留下 8 个 completed 订单。", "对每一行算 quantity × price。", "SUM 把它们加起来：6999 + 198 + 264 + 899 + 225 + 259 + 499 + 1299 = 10642。"],
          en: ["WHERE keeps the 8 completed orders first.", "Each row computes quantity × price.", "SUM adds them: 6999 + 198 + 264 + 899 + 225 + 259 + 499 + 1299 = 10642."],
          vi: ["WHERE giữ lại 8 đơn completed trước.", "Mỗi dòng tính quantity × price.", "SUM cộng lại: 6999 + 198 + 264 + 899 + 225 + 259 + 499 + 1299 = 10642."],
        },
      },
    ],
  }
);

if (typeof module !== "undefined") module.exports = { LESSONS };
