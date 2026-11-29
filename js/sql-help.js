// =====================================================================
//  Friendly explanations for common SQLite errors · 常见报错说明 · Giải thích lỗi
//  `re` is matched against the original error; $1 is replaced by the first
//  captured group (e.g. the misspelled column name). First match wins.
// =====================================================================

const SQL_ERRORS = [
  {
    re: /no such column: (\S+)/i,
    zh: "找不到列 <code>$1</code>。检查一下有没有拼错；如果查了好几张表，这个列可能在另一张表里，要写成 <code>表名.列名</code>。点上面的「表结构」可以看到每张表有哪些列。",
    en: "There is no column called <code>$1</code>. Check the spelling. If you query several tables, the column may live in another table — write it as <code>table.column</code>. Open “Tables” above to see every table's columns.",
    vi: "Không có cột nào tên <code>$1</code>. Kiểm tra lại chính tả. Nếu truy vấn nhiều bảng, cột này có thể nằm ở bảng khác — hãy viết <code>bảng.cột</code>. Mở “Cấu trúc bảng” ở trên để xem các cột của từng bảng.",
  },
  {
    re: /no such table: (\S+)/i,
    zh: "找不到表 <code>$1</code>。检查表名拼写（比如单复数：<code>employee</code> 和 <code>employees</code>）。点上面的「表结构」看看有哪些表。",
    en: "There is no table called <code>$1</code>. Check the spelling (singular vs plural, e.g. <code>employee</code> vs <code>employees</code>). Open “Tables” above to see which tables exist.",
    vi: "Không có bảng nào tên <code>$1</code>. Kiểm tra chính tả (số ít hay số nhiều, ví dụ <code>employee</code> và <code>employees</code>). Mở “Cấu trúc bảng” ở trên để xem có những bảng nào.",
  },
  {
    re: /ambiguous column name: (\S+)/i,
    zh: "列名 <code>$1</code> 在好几张表里都有，SQL 不知道你要哪一个。在前面加上表名或别名，例如 <code>e.$1</code>。",
    en: "<code>$1</code> exists in more than one table, so SQL doesn't know which one you mean. Put the table name or alias in front, e.g. <code>e.$1</code>.",
    vi: "Cột <code>$1</code> có trong nhiều bảng nên SQL không biết bạn muốn cột nào. Thêm tên bảng hoặc bí danh phía trước, ví dụ <code>e.$1</code>.",
  },
  {
    re: /misuse of aggregate/i,
    zh: "聚合函数（COUNT、SUM、AVG…）不能直接写在 <code>WHERE</code> 里，因为 WHERE 是在分组之前筛选每一行的。要按汇总结果筛选，请用 <code>GROUP BY … HAVING COUNT(*) &gt; 1</code>。",
    en: "Aggregate functions (COUNT, SUM, AVG…) can't go in <code>WHERE</code>, because WHERE filters single rows before grouping. To filter on a total, use <code>GROUP BY … HAVING COUNT(*) &gt; 1</code>.",
    vi: "Không thể đặt hàm tổng hợp (COUNT, SUM, AVG…) trong <code>WHERE</code>, vì WHERE lọc từng dòng trước khi nhóm. Để lọc theo kết quả tổng hợp, hãy dùng <code>GROUP BY … HAVING COUNT(*) &gt; 1</code>.",
  },
  {
    re: /misuse of window function|window functions? (are|is) not allowed/i,
    zh: "窗口函数（ROW_NUMBER、RANK…）不能写在 <code>WHERE</code> 里。先把它放进子查询或 <code>WITH</code>（CTE），再在外面用 WHERE 筛选。",
    en: "Window functions (ROW_NUMBER, RANK…) can't go in <code>WHERE</code>. Compute them in a subquery or a <code>WITH</code> (CTE) first, then filter outside with WHERE.",
    vi: "Không thể đặt hàm cửa sổ (ROW_NUMBER, RANK…) trong <code>WHERE</code>. Hãy tính trong truy vấn con hoặc <code>WITH</code> (CTE) trước, rồi lọc bằng WHERE ở bên ngoài.",
  },
  {
    re: /HAVING clause on a non-aggregate query|GROUP BY clause is required before HAVING/i,
    zh: "<code>HAVING</code> 是用来筛选分组结果的，要和 <code>GROUP BY</code> 一起用。只是筛选普通的行，请用 <code>WHERE</code>。",
    en: "<code>HAVING</code> filters groups, so it needs a <code>GROUP BY</code>. To filter ordinary rows, use <code>WHERE</code>.",
    vi: "<code>HAVING</code> dùng để lọc các nhóm nên cần có <code>GROUP BY</code>. Để lọc các dòng bình thường, hãy dùng <code>WHERE</code>.",
  },
  {
    re: /no such function: (\S+)/i,
    zh: "SQLite 里没有 <code>$1</code> 这个函数。注意：取年份 / 月份要用 <code>strftime('%Y', 日期)</code>、<code>strftime('%m', 日期)</code>；拼接文字用 <code>||</code>。",
    en: "SQLite has no function called <code>$1</code>. Tip: for year / month use <code>strftime('%Y', date)</code>, <code>strftime('%m', date)</code>; to join text use <code>||</code>.",
    vi: "SQLite không có hàm <code>$1</code>. Mẹo: lấy năm / tháng dùng <code>strftime('%Y', ngày)</code>, <code>strftime('%m', ngày)</code>; nối chuỗi dùng <code>||</code>.",
  },
  {
    re: /no tables specified/i,
    zh: "用了 <code>*</code> 或列名，但没有写 <code>FROM 表名</code>，SQL 不知道从哪张表取数据。",
    en: "You used <code>*</code> or a column but no <code>FROM table</code>, so SQL doesn't know which table to read.",
    vi: "Bạn dùng <code>*</code> hoặc tên cột nhưng chưa viết <code>FROM bảng</code>, nên SQL không biết lấy dữ liệu từ bảng nào.",
  },
  {
    re: /incomplete input/i,
    zh: "语句好像没写完：可能少了右括号 <code>)</code>、引号没有配对，或者 <code>WHERE</code> / <code>ON</code> 后面还没写条件。",
    en: "The statement looks unfinished: maybe a missing <code>)</code>, an unclosed quote, or nothing after <code>WHERE</code> / <code>ON</code>.",
    vi: "Câu lệnh có vẻ chưa viết xong: có thể thiếu <code>)</code>, dấu nháy chưa đóng, hoặc chưa viết điều kiện sau <code>WHERE</code> / <code>ON</code>.",
  },
  {
    re: /unrecognized token: "?(.+?)"?$/i,
    zh: "SQL 看不懂 <code>$1</code>。通常是引号没有配对（文字要用英文单引号 <code>'…'</code> 包起来），或者用了中文标点。",
    en: "SQL can't read <code>$1</code>. Usually a quote isn't closed (text goes in straight single quotes <code>'…'</code>) or a non-English punctuation mark slipped in.",
    vi: "SQL không đọc được <code>$1</code>. Thường là do dấu nháy chưa đóng (chữ phải nằm trong dấu nháy đơn thẳng <code>'…'</code>) hoặc lẫn dấu câu không phải tiếng Anh.",
  },
  {
    re: /near "(.+?)": syntax error/i,
    zh: "在 <code>$1</code> 附近有语法错误。常见原因：<br>• 关键字拼错（<code>FORM</code> → <code>FROM</code>）<br>• 列之间少了逗号，或最后一列后面多了逗号<br>• 顺序不对，应该是 SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT<br>• 文字没有用单引号 <code>'…'</code> 包起来",
    en: "Syntax error near <code>$1</code>. Common causes:<br>• a misspelled keyword (<code>FORM</code> → <code>FROM</code>)<br>• a missing comma between columns, or an extra one after the last column<br>• clauses out of order — it must be SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT<br>• text not wrapped in single quotes <code>'…'</code>",
    vi: "Lỗi cú pháp gần <code>$1</code>. Nguyên nhân thường gặp:<br>• gõ sai từ khóa (<code>FORM</code> → <code>FROM</code>)<br>• thiếu dấu phẩy giữa các cột, hoặc thừa dấu phẩy sau cột cuối<br>• sai thứ tự — phải là SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT<br>• chữ chưa được đặt trong dấu nháy đơn <code>'…'</code>",
  },
  {
    re: /(\d+) values for (\d+) columns|has (\d+) columns but (\d+) values were supplied/i,
    zh: "值的个数和列的个数对不上。<code>INSERT INTO 表 (列1, 列2) VALUES (值1, 值2)</code> 里，括号里的个数要一一对应。",
    en: "The number of values doesn't match the number of columns. In <code>INSERT INTO t (col1, col2) VALUES (v1, v2)</code> both lists must have the same length.",
    vi: "Số giá trị không khớp với số cột. Trong <code>INSERT INTO bảng (cột1, cột2) VALUES (gt1, gt2)</code> hai danh sách phải dài bằng nhau.",
  },
  {
    re: /UNIQUE constraint failed: (\S+)|PRIMARY KEY must be unique/i,
    zh: "<code>$1</code> 必须是唯一的，表里已经有相同的值了。换一个值，或者不写这个列让数据库自动编号。",
    en: "<code>$1</code> must be unique and that value already exists. Use another value, or leave the column out so the database numbers it automatically.",
    vi: "<code>$1</code> phải là duy nhất và giá trị này đã tồn tại. Hãy dùng giá trị khác, hoặc bỏ cột này để cơ sở dữ liệu tự đánh số.",
  },
  {
    re: /NOT NULL constraint failed: (\S+)/i,
    zh: "<code>$1</code> 不能为空（NULL），插入或修改时一定要给它一个值。",
    en: "<code>$1</code> can't be NULL — give it a value when inserting or updating.",
    vi: "<code>$1</code> không được để NULL — hãy cho nó một giá trị khi thêm hoặc sửa dữ liệu.",
  },
  {
    re: /sub-select returns (\d+) columns - expected 1|row value misused/i,
    zh: "子查询返回了不止一列。用在 <code>IN (…)</code> 或 <code>= (…)</code> 里的子查询只能 SELECT 一列。",
    en: "The subquery returns more than one column. A subquery used with <code>IN (…)</code> or <code>= (…)</code> must SELECT exactly one column.",
    vi: "Truy vấn con trả về nhiều hơn một cột. Truy vấn con dùng với <code>IN (…)</code> hoặc <code>= (…)</code> chỉ được SELECT đúng một cột.",
  },
  {
    re: /do not have the same number of result columns/i,
    zh: "<code>UNION</code> 两边 SELECT 的列数必须一样。",
    en: "Both sides of <code>UNION</code> must SELECT the same number of columns.",
    vi: "Hai vế của <code>UNION</code> phải SELECT cùng số cột.",
  },
  {
    re: /term out of range/i,
    zh: "<code>ORDER BY</code> / <code>GROUP BY</code> 后面的数字表示「第几列」，这个数字超过了 SELECT 的列数。",
    en: "A number after <code>ORDER BY</code> / <code>GROUP BY</code> means “column number N”, and that number is larger than the number of selected columns.",
    vi: "Con số sau <code>ORDER BY</code> / <code>GROUP BY</code> nghĩa là “cột thứ N”, và số này lớn hơn số cột đã SELECT.",
  },
];

// Full-width / curly punctuation typed by Chinese or Vietnamese keyboards breaks SQL.
const SQL_PUNCT_RE = /[，；（）‘’“”：。！＝＜＞＊]/;
const SQL_PUNCT_HELP = {
  zh: "你的 SQL 里有<b>中文标点</b>（比如 ，；（）‘’）。SQL 只认英文标点：<code>, ; ( ) '</code>。请切换到英文输入法再输入这些符号。",
  en: "Your SQL contains <b>full-width or curly punctuation</b> (like ，；（）‘’). SQL only understands plain ASCII: <code>, ; ( ) '</code>. Switch to an English keyboard for these symbols.",
  vi: "SQL của bạn có <b>dấu câu toàn chiều rộng hoặc dấu nháy cong</b> (như ，；（）‘’). SQL chỉ hiểu dấu ASCII thường: <code>, ; ( ) '</code>. Hãy chuyển sang bàn phím tiếng Anh khi gõ các ký hiệu này.",
};
