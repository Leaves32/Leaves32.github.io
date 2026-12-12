#!/usr/bin/env python3
"""Generates the SVG diagrams in images/ for the SQL course.

Run:  python3 tools/make_diagrams.py
Each SVG carries its own light/dark colours via prefers-color-scheme.
"""
from pathlib import Path
from html import escape

OUT = Path(__file__).resolve().parent.parent / "images"

STYLE = """<style>
.bg{fill:#f8fafc}.card{fill:#fff;stroke:#cbd5e1;stroke-width:1}
.hdr{fill:#e0e7ff}.t{font:13px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:#1e293b}
.th{font:600 12.5px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:#3730a3}
.h{font:700 15px system-ui,-apple-system,'Segoe UI',sans-serif;fill:#0f172a}
.s{font:600 13px system-ui,-apple-system,'Segoe UI',sans-serif;fill:#334155}
.m{font:12px system-ui,-apple-system,'Segoe UI',sans-serif;fill:#64748b}
.code{font:600 13px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:#4338ca}
.ok{fill:#dcfce7}.bad{fill:#fee2e2}.warn{fill:#fef3c7}.colhl{fill:#c7d2fe;opacity:.45}
.okt{fill:#15803d}.badt{fill:#b91c1c}.null{fill:#94a3b8;font-style:italic}
.acc{fill:#4f46e5}.accs{stroke:#4f46e5;fill:none;stroke-width:2}.ln{stroke:#94a3b8;stroke-width:1.5;fill:none}
.g1{fill:#dbeafe}.g2{fill:#fef3c7}.g3{fill:#dcfce7}.g4{fill:#fce7f3}
.pill{fill:#eef2ff;stroke:#a5b4fc}.dim{opacity:.35}.cut{stroke:#dc2626;stroke-width:2;stroke-dasharray:6 4}
.vfill{fill:#a5b4fc}.vline{fill:none;stroke:#4338ca;stroke-width:2}.wt{fill:#fff}
@media (prefers-color-scheme:dark){
.bg{fill:#0f172a}.card{fill:#1e293b;stroke:#334155}.hdr{fill:#312e81}
.t{fill:#e2e8f0}.th{fill:#c7d2fe}.h{fill:#f1f5f9}.s{fill:#cbd5e1}.m{fill:#94a3b8}.code{fill:#a5b4fc}
.ok{fill:#14532d}.bad{fill:#7f1d1d}.warn{fill:#713f12}.colhl{fill:#4338ca;opacity:.35}
.okt{fill:#4ade80}.badt{fill:#f87171}.null{fill:#64748b}
.acc{fill:#a5b4fc}.accs{stroke:#a5b4fc}.ln{stroke:#64748b}
.g1{fill:#1e3a8a}.g2{fill:#713f12}.g3{fill:#14532d}.g4{fill:#831843}
.pill{fill:#1e1b4b;stroke:#4338ca}.cut{stroke:#f87171}.vfill{fill:#4338ca}.vline{stroke:#a5b4fc}.wt{fill:#0f172a}}
</style>"""

DEFS = """<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
<path d="M0,0 L10,5 L0,10 z" class="acc"/></marker></defs>"""

RH, HH = 26, 28  # row height, header height


def svg(w, h, body):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'font-family="system-ui,sans-serif">{STYLE}{DEFS}<rect class="bg" width="{w}" height="{h}" rx="0"/>{body}</svg>')


def text(x, y, s, cls="t", anchor="start", extra=""):
    return f'<text x="{x}" y="{y}" class="{cls}" text-anchor="{anchor}" {extra}>{escape(str(s))}</text>'


def table(x, y, cols, rows, widths, title=None, row_cls=None, col_hl=(), marks=None, strike=()):
    """Draw a small table. Returns svg string. rows: list of lists; None -> NULL."""
    row_cls = row_cls or {}
    out = []
    w = sum(widths)
    h = HH + RH * len(rows)
    if title:
        out.append(text(x, y - 8, title, "s"))
    out.append(f'<rect class="card" x="{x}" y="{y}" width="{w}" height="{h}" rx="8"/>')
    out.append(f'<path class="hdr" d="M{x+8},{y} h{w-16} a8,8 0 0 1 8,8 v{HH-8} h-{w} v-{HH-8} a8,8 0 0 1 8,-8z"/>')
    for i, cls in row_cls.items():
        out.append(f'<rect class="{cls}" x="{x+1}" y="{y+HH+i*RH}" width="{w-2}" height="{RH}"/>')
    cx = x
    for ci, (c, cw) in enumerate(zip(cols, widths)):
        if ci in col_hl:
            out.append(f'<rect class="colhl" x="{cx}" y="{y}" width="{cw}" height="{h}"/>')
        out.append(text(cx + 10, y + 19, c, "th"))
        for ri, r in enumerate(rows):
            v = r[ci]
            ty = y + HH + ri * RH + 18
            if v is None:
                out.append(text(cx + 10, ty, "NULL", "t null"))
            else:
                out.append(text(cx + 10, ty, v, "t"))
        cx += cw
    for ri in range(1, len(rows)):
        out.append(f'<line x1="{x}" x2="{x+w}" y1="{y+HH+ri*RH}" y2="{y+HH+ri*RH}" class="ln" stroke-opacity=".35"/>')
    for ri in strike:
        yy = y + HH + ri * RH + RH / 2
        out.append(f'<line x1="{x+6}" x2="{x+w-6}" y1="{yy}" y2="{yy}" class="cut" stroke-dasharray="0"/>')
    if marks:
        for ri, m in marks.items():
            ok = m == "✓"
            out.append(text(x + w + 12, y + HH + ri * RH + 18, m, "h okt" if ok else "h badt"))
    return "".join(out)


def arrow(x1, y1, x2, y2, label=None, lx=None, ly=None, cls="code"):
    s = f'<path d="M{x1},{y1} L{x2},{y2}" class="accs" marker-end="url(#arr)"/>'
    if label:
        lx = (x1 + x2) / 2 if lx is None else lx
        ly = (y1 + y2) / 2 - 10 if ly is None else ly
        for i, line in enumerate(label.split("\n")):
            s += text(lx, ly + i * 17, line, cls, "middle")
    return s


def pill(x, y, w, h, label, cls="code"):
    return (f'<rect class="pill" x="{x}" y="{y}" width="{w}" height="{h}" rx="{h/2}"/>'
            + text(x + w / 2, y + h / 2 + 5, label, cls, "middle"))


def write(name, w, h, body):
    (OUT / name).write_text(svg(w, h, body), encoding="utf-8")
    print("wrote", name)


# ------------------------------------------------------------------ diagrams
def schema():
    b = text(30, 34, "Sample database · 示例数据库 · Cơ sở dữ liệu mẫu", "h")

    def box(x, y, name, cols):
        w = 250
        h = 34 + 24 * len(cols)
        s = f'<rect class="card" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>'
        s += f'<path class="hdr" d="M{x+10},{y} h{w-20} a10,10 0 0 1 10,10 v24 h-{w} v-24 a10,10 0 0 1 10,-10z"/>'
        s += text(x + 14, y + 23, name, "h")
        for i, (c, k) in enumerate(cols):
            yy = y + 34 + i * 24 + 17
            s += text(x + 14, yy, c, "t")
            if k:
                s += text(x + w - 14, yy, k, "th", "end")
        return s

    b += box(30, 60, "departments", [("id", "PK"), ("name", ""), ("location", "")])
    b += box(330, 60, "employees", [("id", "PK"), ("name", ""), ("dept_id", "FK"), ("title", ""), ("salary", ""),
                                    ("hire_date", ""), ("manager_id", "FK"), ("email", "")])
    b += box(630, 60, "customers", [("id", "PK"), ("name", ""), ("city", ""), ("signup_date", "")])
    b += box(630, 230, "orders", [("id", "PK"), ("customer_id", "FK"), ("product", ""), ("category", ""), ("quantity", ""),
                                  ("price", ""), ("order_date", ""), ("status", "")])
    # employees.dept_id (row 2) -> departments.id (row 0)
    b += '<path d="M330,154 C300,154 300,106 282,106" class="accs" marker-end="url(#arr)"/>'
    # employees.manager_id (row 6) -> employees.id (row 0) self loop on the right
    b += '<path d="M580,250 C615,250 615,106 582,106" class="accs" marker-end="url(#arr)"/>'
    b += text(616, 186, "self", "m")
    # orders.customer_id (row 1) -> customers.id (row 0)
    b += '<path d="M630,300 C600,300 600,106 628,106" class="accs" marker-end="url(#arr)" stroke-dasharray="5 4"/>'
    b += text(30, 230, "1 department → many employees", "m")
    b += text(30, 250, "1 customer → many orders", "m")
    b += text(30, 270, "employee.manager_id → another employee", "m")
    b += text(30, 300, "PK = primary key · 主键 · khóa chính", "m")
    b += text(30, 320, "FK = foreign key · 外键 · khóa ngoại", "m")
    write("schema.svg", 910, 470, b)


EMP = [("1", "Alice", "1", "28000"), ("2", "Bob", "1", "18000"), ("3", "Carol", "1", "21000"),
       ("4", "David", "2", "20000"), ("5", "Emma", "2", "15000")]


def select():
    b = text(30, 34, "SELECT name, salary FROM employees;", "code")
    b += table(30, 70, ["id", "name", "dept_id", "salary"], EMP, [50, 90, 90, 90], "employees", col_hl=(1, 3))
    b += arrow(370, 150, 520, 150, "SELECT\nname, salary", ly=125)
    b += table(540, 70, ["name", "salary"], [(r[1], r[3]) for r in EMP], [100, 100], "result")
    b += text(30, 270, "columns: 4 → 2 · rows: 5 → 5", "m")
    write("select.svg", 800, 290, b)


def where():
    rows = [("Alice", "28000"), ("Bob", "18000"), ("Carol", "21000"), ("David", "20000"), ("Emma", "15000"), ("Frank", "12000")]
    keep = {0, 2, 3}
    b = text(30, 34, "SELECT name, salary FROM employees WHERE salary > 18000;", "code")
    b += table(30, 70, ["name", "salary"], rows, [100, 100], "employees",
               row_cls={i: ("ok" if i in keep else "bad") for i in range(len(rows))},
               marks={i: ("✓" if i in keep else "✗") for i in range(len(rows))})
    b += arrow(270, 160, 430, 160, "WHERE\nsalary > 18000", ly=135)
    b += table(450, 70, ["name", "salary"], [rows[i] for i in sorted(keep)], [100, 100], "result")
    b += text(450, 210, "Bob = 18000 → not > 18000 ✗", "m")
    write("where.svg", 720, 260, b)


def order_by():
    rows = [("Bob", "18000"), ("Alice", "28000"), ("Emma", "15000"), ("Henry", "23000"), ("Carol", "21000"), ("Frank", "12000")]
    srt = sorted(rows, key=lambda r: -int(r[1]))
    b = text(30, 34, "SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 3;", "code")
    b += table(30, 70, ["name", "salary"], rows, [100, 100], "unsorted")
    b += arrow(250, 160, 400, 160, "ORDER BY\nsalary DESC", ly=135)
    b += table(420, 70, ["#", "name", "salary"], [(str(i + 1),) + r for i, r in enumerate(srt)], [40, 100, 100], "sorted",
               row_cls={0: "ok", 1: "ok", 2: "ok"})
    cy = 70 + HH + 3 * RH
    b += f'<rect class="bg" x="421" y="{cy+1}" width="238" height="{3*RH-2}" opacity=".6"/>'
    b += f'<line x1="400" x2="680" y1="{cy}" y2="{cy}" class="cut"/>'
    b += text(690, cy + 5, "✂ LIMIT 3", "code")
    write("order_by.svg", 800, 260, b)


def null():
    rows = [("Bob", "bob@corp.com"), ("Carol", None), ("Frank", None), ("Grace", "grace@corp.com")]
    b = text(30, 34, "NULL = unknown · 未知 · không xác định", "h")
    b += table(30, 70, ["name", "email"], rows, [90, 160], "employees", row_cls={1: "warn", 2: "warn"})
    b += arrow(300, 110, 380, 85)
    b += text(390, 74, "WHERE email = NULL", "code")
    b += text(390, 94, "✗ 0 rows — NULL = NULL is unknown", "s badt")
    b += arrow(300, 150, 380, 150)
    b += text(390, 140, "WHERE email IS NULL", "code")
    b += text(390, 160, "✓ Carol, Frank", "s okt")
    b += arrow(300, 190, 380, 220)
    b += text(390, 212, "COALESCE(email, 'no-email')", "code")
    b += table(390, 225, ["name", "email"], [("Bob", "bob@corp.com"), ("Carol", "no-email"), ("Frank", "no-email"), ("Grace", "grace@corp.com")],
               [90, 160], row_cls={1: "ok", 2: "ok"})
    write("null.svg", 720, 370, b)


def aggregate():
    rows = [(r[1], r[3]) for r in EMP]
    b = text(30, 34, "Aggregates: many rows → one value", "h")
    b += table(30, 60, ["name", "salary"], rows, [90, 100], "employees", col_hl=(1,))
    res = [("COUNT(*)", "5"), ("SUM(salary)", "102000"), ("AVG(salary)", "20400"), ("MIN(salary)", "15000"), ("MAX(salary)", "28000")]
    for i, (f, v) in enumerate(res):
        y = 52 + i * 44
        b += arrow(225, 135, 330, y + 17)
        b += pill(340, y, 170, 34, f)
        b += text(525, y + 23, "=", "h")
        b += pill(548, y, 110, 34, v, "h")
    write("aggregate.svg", 700, 280, b)


def group_by():
    rows = [("Alice", "Eng", "28000"), ("Bob", "Eng", "18000"), ("Carol", "Eng", "21000"), ("David", "Mkt", "20000"),
            ("Emma", "Mkt", "15000"), ("Frank", "Sales", "12000"), ("Grace", "Sales", "13500"), ("Henry", "Sales", "23000")]
    gcls = {"Eng": "g1", "Mkt": "g2", "Sales": "g3"}
    b = text(30, 34, "GROUP BY dept  →  COUNT(*), AVG(salary)  →  HAVING COUNT(*) >= 3", "code")
    b += table(30, 70, ["name", "dept", "salary"], rows, [80, 70, 80], "employees", row_cls={i: gcls[r[1]] for i, r in enumerate(rows)})
    # buckets
    groups = [("Eng", ["Alice", "Bob", "Carol"]), ("Mkt", ["David", "Emma"]), ("Sales", ["Frank", "Grace", "Henry"])]
    for i, (g, names) in enumerate(groups):
        y = 70 + i * 82
        b += f'<rect class="{gcls[g]}" x="330" y="{y}" width="170" height="70" rx="12"/>'
        b += text(345, y + 22, g, "s")
        b += text(345, y + 48, ", ".join(names), "t")
        b += arrow(268, 70 + HH + 4 * RH, 325, y + 35)
    b += text(330, 62, "buckets", "s")
    b += arrow(510, 190, 570, 190)
    b += table(580, 70, ["dept", "COUNT", "AVG"], [("Eng", "3", "22333.33"), ("Mkt", "2", "17500"), ("Sales", "3", "16166.67")],
               [70, 70, 100], "result", row_cls={0: "g1", 1: "g2", 2: "g3"}, strike=(1,))
    b += text(580, 200, "HAVING COUNT(*) >= 3", "code")
    b += text(580, 220, "✗ Mkt removed (only 2)", "s badt")
    write("group_by.svg", 850, 320, b)


def venn(cx, cy, mode, label):
    r = 38
    a, bb = cx - 24, cx + 24
    s = ""
    if mode == "inner":
        hh = (r * r - 24 * 24) ** 0.5  # half-height of the overlap lens
        s += (f'<path class="vfill" d="M{cx},{cy-hh:.2f} A{r},{r} 0 0 1 {cx},{cy+hh:.2f} '
              f'A{r},{r} 0 0 1 {cx},{cy-hh:.2f} Z"/>')
    if mode in ("left", "full"):
        s += f'<circle cx="{a}" cy="{cy}" r="{r}" class="vfill"/>'
    if mode in ("right", "full"):
        s += f'<circle cx="{bb}" cy="{cy}" r="{r}" class="vfill"/>'
    s += f'<circle cx="{a}" cy="{cy}" r="{r}" class="vline"/><circle cx="{bb}" cy="{cy}" r="{r}" class="vline"/>'
    s += text(a - 18, cy + 5, "A", "s", "middle") + text(bb + 18, cy + 5, "B", "s", "middle")
    s += text(cx, cy + r + 24, label, "code", "middle")
    return s


def inner_join():
    emp = [("Alice", "1"), ("Bob", "1"), ("David", "2"), ("Henry", "3"), ("Jack", None)]
    dep = [("1", "Engineering"), ("2", "Marketing"), ("3", "Sales"), ("5", "Legal")]
    b = text(30, 34, "employees e JOIN departments d ON e.dept_id = d.id", "code")
    b += table(30, 70, ["name", "dept_id"], emp, [80, 80], "employees e", row_cls={4: "bad"})
    b += table(300, 70, ["id", "name"], dep, [50, 120], "departments d", row_cls={3: "bad"})
    ey = lambda i: 70 + HH + i * RH + RH / 2
    for ei, di in [(0, 0), (1, 0), (2, 1), (3, 2)]:
        b += f'<path d="M190,{ey(ei)} C245,{ey(ei)} 245,{ey(di)} 300,{ey(di)}" class="accs"/>'
    b += text(30, 250, "Jack (NULL) and Legal have no match → dropped", "m")
    b += arrow(480, 140, 540, 140)
    b += table(550, 70, ["name", "dept"], [("Alice", "Engineering"), ("Bob", "Engineering"), ("David", "Marketing"), ("Henry", "Sales")],
               [80, 120], "result")
    b += venn(650, 270, "inner", "INNER JOIN")
    write("inner_join.svg", 800, 350, b)


def left_join():
    b = text(30, 34, "Which rows survive? · 哪些行会保留 · Dòng nào được giữ lại", "h")
    for i, (m, lab) in enumerate([("inner", "INNER"), ("left", "LEFT"), ("right", "RIGHT"), ("full", "FULL OUTER")]):
        b += venn(110 + i * 190, 110, m, lab)
    b += text(30, 220, "departments d LEFT JOIN employees e ON e.dept_id = d.id", "code")
    rows = [("…", "…"), ("Sales", "Henry"), ("HR", "Ivy"), ("Legal", None)]
    b += table(30, 240, ["d.name", "e.name"], rows, [110, 110], row_cls={3: "warn"})
    b += arrow(290, 240 + HH + 3 * RH + 13, 350, 240 + HH + 3 * RH + 13)
    b += text(360, 240 + HH + 3 * RH + 10, "Legal has no employees →", "s")
    b += text(360, 240 + HH + 3 * RH + 28, "kept, right side filled with NULL", "s")
    write("left_join.svg", 800, 380, b)


def join_choose():
    cust = [("1", "Li Wei"), ("2", "Wang Fang"), ("6", "Zhao Lei")]
    orders = [("1", "1", "Laptop"), ("2", "1", "Mouse"), ("3", "2", "Coffee")]
    b = table(30, 50, ["id", "name"], cust, [50, 110], "customers c", row_cls={2: "warn"})
    b += table(290, 50, ["id", "customer_id", "product"], orders, [50, 120, 90], "orders o")
    y = lambda i: 50 + HH + i * RH + RH / 2
    for ci, oi in [(0, 0), (0, 1), (1, 2)]:
        b += f'<path d="M190,{y(ci)} C240,{y(ci)} 240,{y(oi)} 290,{y(oi)}" class="accs"/>'
    b += text(30, 180, "Zhao Lei: no orders · 没有订单 · không có đơn", "m")
    matched = [("Li Wei", "Laptop"), ("Li Wei", "Mouse"), ("Wang Fang", "Coffee")]
    top = 270
    for x, n, l1, rows, cls in [(30, "① JOIN", "", matched, {}),
                                (245, "② LEFT JOIN", "", matched + [("Zhao Lei", None)], {3: "warn"}),
                                (460, "③ LEFT JOIN", "WHERE o.id IS NULL", [("Zhao Lei", None)], {0: "warn"})]:
        b += text(x, 222, n, "code") + (text(x, 242, l1, "code") if l1 else "")
        b += table(x, top - 14, ["name", "product"], rows, [95, 90], row_cls=cls)
    write("join_choose.svg", 675, 410, b)


def join_distinct():
    b = text(30, 34, "customers c JOIN orders o ON o.customer_id = c.id", "code")
    rows = [("1", "Li Wei", "Laptop"), ("1", "Li Wei", "Mouse"), ("1", "Li Wei", "Desk Lamp"),
            ("2", "Wang Fang", "Coffee Beans"), ("2", "Wang Fang", "Headphones"), ("…", "…", "…")]
    b += table(30, 56, ["c.id", "c.name", "o.product"], rows, [60, 110, 130], row_cls={0: "g1", 1: "g1", 2: "g1", 3: "g2", 4: "g2"})
    b += text(30, 262, "12 rows · 12 行 · 12 dòng", "m")
    b += arrow(340, 105, 395, 105) + arrow(340, 185, 395, 185)
    b += text(405, 92, "COUNT(*)", "code") + text(405, 116, "= 12  orders · 订单 · đơn hàng", "s")
    b += text(405, 172, "COUNT(DISTINCT c.id)", "code") + text(405, 196, "= 5  customers · 客户 · khách hàng", "s")
    write("join_distinct.svg", 675, 285, b)


def subquery():
    b = text(30, 34, "Scalar subquery · 标量子查询 · Truy vấn con vô hướng", "h")
    b += '<rect class="card" x="30" y="60" width="460" height="150" rx="12"/>'
    b += text(50, 90, "SELECT name, salary", "code")
    b += text(50, 112, "FROM employees", "code")
    b += text(50, 134, "WHERE salary >", "code")
    b += '<rect class="warn" x="60" y="146" width="410" height="48" rx="10"/>'
    b += text(76, 175, "( SELECT AVG(salary) FROM employees )", "code")
    b += text(40, 236, "① inner query runs first", "s")
    b += pill(40, 248, 150, 34, "AVG = 16750", "h")
    b += arrow(200, 265, 260, 265)
    b += text(270, 260, "② plugged in:", "s")
    b += text(270, 280, "WHERE salary > 16750", "code")
    b += arrow(500, 150, 560, 150, None)
    b += text(560, 52, "③ outer query filters", "s")
    b += table(560, 64, ["name", "salary"], [("Alice", "28000"), ("Bob", "18000"), ("Carol", "21000"), ("David", "20000"), ("Henry", "23000")],
               [90, 90], row_cls={i: "ok" for i in range(5)})
    write("subquery.svg", 780, 310, b)


def case():
    b = text(30, 34, "CASE WHEN … THEN … ELSE … END", "code")

    def diamond(cx, cy, label):
        return (f'<path d="M{cx},{cy-30} L{cx+90},{cy} L{cx},{cy+30} L{cx-90},{cy} Z" class="card"/>'
                + text(cx, cy + 5, label, "code", "middle"))

    b += pill(60, 56, 120, 32, "salary")
    b += arrow(120, 88, 120, 110)
    b += diamond(120, 142, ">= 20000 ?")
    b += arrow(210, 142, 270, 142, "yes", ly=134, cls="s okt")
    b += f'<rect class="ok" x="275" y="124" width="90" height="36" rx="8"/>' + text(320, 147, "'High'", "code", "middle")
    b += arrow(120, 172, 120, 200, "no", lx=135, ly=190, cls="s badt")
    b += diamond(120, 232, ">= 13000 ?")
    b += arrow(210, 232, 270, 232, "yes", ly=224, cls="s okt")
    b += f'<rect class="warn" x="275" y="214" width="90" height="36" rx="8"/>' + text(320, 237, "'Medium'", "code", "middle")
    b += arrow(120, 262, 120, 290, "no", lx=135, ly=280, cls="s badt")
    b += f'<rect class="bad" x="60" y="294" width="120" height="36" rx="8"/>' + text(120, 317, "ELSE 'Low'", "code", "middle")
    rows = [("Alice", "28000", "High"), ("Bob", "18000", "Medium"), ("Grace", "13500", "Medium"), ("Frank", "12000", "Low"), ("Henry", "23000", "High")]
    cls = {"High": "ok", "Medium": "warn", "Low": "bad"}
    b += table(440, 70, ["name", "salary", "level"], rows, [80, 80, 90], "result", row_cls={i: cls[r[2]] for i, r in enumerate(rows)})
    b += text(440, 260, "first true WHEN wins ·", "m")
    b += text(440, 278, "第一个为真的 WHEN 生效 ·", "m")
    b += text(440, 296, "WHEN đúng đầu tiên được chọn", "m")
    write("case.svg", 720, 350, b)


def cte():
    b = text(30, 34, "WITH dept_avg AS ( … )  SELECT … FROM employees JOIN dept_avg …", "code")
    b += table(30, 80, ["name", "dept", "salary"], [("Alice", "1", "28000"), ("Bob", "1", "18000"), ("Carol", "1", "21000"), ("David", "2", "20000"), ("…", "…", "…")],
               [70, 50, 70], "① employees")
    b += arrow(225, 160, 275, 160)
    b += '<rect class="warn" x="280" y="56" width="210" height="232" rx="12" opacity=".6"/>'
    b += text(295, 78, "② WITH dept_avg AS", "s")
    b += table(295, 92, ["dept_id", "avg_salary"], [("1", "22333"), ("2", "17500"), ("3", "16167"), ("4", "11000")], [70, 110])
    b += text(295, 270, "a named, temporary result", "m")
    b += arrow(495, 160, 545, 160)
    b += text(550, 64, "③ main query", "s")
    b += text(550, 84, "salary > avg_salary", "code")
    b += table(550, 98, ["name", "salary"], [("Alice", "28000"), ("David", "20000"), ("Henry", "23000")], [80, 80], row_cls={0: "ok", 1: "ok", 2: "ok"})
    write("cte.svg", 760, 310, b)


def window():
    b = text(30, 34, "GROUP BY collapses rows  vs  window functions keep rows", "h")
    b += table(30, 80, ["dept", "AVG(salary)"], [("Eng", "22333"), ("Mkt", "17500"), ("Sales", "16167")], [70, 110], "GROUP BY dept",
               row_cls={0: "g1", 1: "g2", 2: "g3"})
    b += text(30, 220, "8 rows → 3 rows", "s badt")
    rows = [("Alice", "Eng", "28000", "1"), ("Carol", "Eng", "21000", "2"), ("Bob", "Eng", "18000", "3"),
            ("David", "Mkt", "20000", "1"), ("Emma", "Mkt", "15000", "2"),
            ("Henry", "Sales", "23000", "1"), ("Grace", "Sales", "13500", "2"), ("Frank", "Sales", "12000", "3")]
    g = {"Eng": "g1", "Mkt": "g2", "Sales": "g3"}
    b += text(300, 62, "RANK() OVER (PARTITION BY dept ORDER BY salary DESC)", "code")
    b += table(300, 80, ["name", "dept", "salary", "rank"], rows, [80, 70, 80, 60], None,
               row_cls={i: g[r[1]] for i, r in enumerate(rows)}, col_hl=(3,))
    b += text(300, 80 + HH + 8 * RH + 24, "8 rows → 8 rows (+ new column)", "s okt")
    for y0, n, lab in [(0, 3, "partition"), (3, 2, "partition"), (5, 3, "partition")]:
        ya = 80 + HH + y0 * RH + 3
        yb = 80 + HH + (y0 + n) * RH - 3
        b += f'<path d="M600,{ya} h8 v{yb-ya} h-8" class="ln"/>'
        b += text(616, (ya + yb) / 2 + 4, lab, "m")
    write("window.svg", 720, 380, b)


def dml():
    b = text(30, 34, "INSERT · UPDATE · DELETE", "h")
    b += text(30, 64, "INSERT INTO departments …", "code")
    b += table(30, 76, ["id", "name"], [("4", "HR"), ("5", "Legal"), ("6", "Finance")], [40, 100], row_cls={2: "ok"}, marks={2: "✓"})
    b += text(300, 64, "UPDATE … SET salary = salary*1.1", "code")
    b += table(300, 76, ["name", "salary"], [("Frank", "12000 → 13200"), ("Grace", "13500 → 14850"), ("Ivy", "11000")], [70, 140],
               row_cls={0: "warn", 1: "warn"})
    b += text(560, 64, "DELETE FROM orders WHERE …", "code")
    b += table(560, 76, ["id", "status"], [("5", "completed"), ("6", "cancelled"), ("7", "completed")], [40, 110],
               row_cls={1: "bad"}, strike=(1,))
    b += text(30, 220, "⚠ No WHERE = every row changes · 不写 WHERE 会影响整张表 · Thiếu WHERE = mọi dòng đều bị ảnh hưởng", "s badt")
    write("dml.svg", 800, 240, b)


def er_box(x, y, name, count, cols, w=200):
    """Entity box for ER diagrams: cols = [(name, 'PK'|'FK'|'')]."""
    h = 34 + 22 * len(cols)
    s = f'<rect class="card" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>'
    s += f'<path class="hdr" d="M{x+10},{y} h{w-20} a10,10 0 0 1 10,10 v24 h-{w} v-24 a10,10 0 0 1 10,-10z"/>'
    s += text(x + 12, y + 23, name, "h") + text(x + w - 12, y + 23, count, "m", "end")
    for i, (c, k) in enumerate(cols):
        yy = y + 34 + i * 22 + 16
        s += text(x + 12, yy, c, "t")
        if k:
            s += text(x + w - 12, yy, k, "th", "end")
    return s


def chinook():
    b = text(30, 34, "Chinook music store · 11 tables · ~15,000 rows   (MIT license)", "h")
    b += er_box(30, 60, "Artist", "275", [("ArtistId", "PK"), ("Name", "")])
    b += er_box(250, 60, "Album", "347", [("AlbumId", "PK"), ("Title", ""), ("ArtistId", "FK")])
    b += er_box(470, 60, "Track", "3,503", [("TrackId", "PK"), ("Name", ""), ("AlbumId", "FK"), ("GenreId", "FK"), ("MediaTypeId", "FK"),
                                             ("Composer", ""), ("Milliseconds", ""), ("UnitPrice", "")])
    b += er_box(720, 60, "Genre", "25", [("GenreId", "PK"), ("Name", "")])
    b += er_box(720, 170, "MediaType", "5", [("MediaTypeId", "PK"), ("Name", "")])
    b += er_box(30, 290, "Employee", "8", [("EmployeeId", "PK"), ("FirstName", ""), ("LastName", ""), ("Title", ""), ("ReportsTo", "FK")])
    b += er_box(250, 290, "Customer", "59", [("CustomerId", "PK"), ("FirstName", ""), ("LastName", ""), ("Country", ""), ("SupportRepId", "FK")])
    b += er_box(470, 300, "Invoice", "412", [("InvoiceId", "PK"), ("CustomerId", "FK"), ("InvoiceDate", ""), ("BillingCountry", ""), ("Total", "")])
    b += er_box(720, 300, "InvoiceLine", "2,240", [("InvoiceLineId", "PK"), ("InvoiceId", "FK"), ("TrackId", "FK"), ("UnitPrice", ""), ("Quantity", "")])
    links = [
        "M250,149 C240,149 240,105 232,105",       # Album.ArtistId -> Artist
        "M470,149 C460,149 460,105 452,105",       # Track.AlbumId -> Album
        "M670,171 C695,171 695,105 718,105",       # Track.GenreId -> Genre
        "M670,193 C695,193 695,215 718,215",       # Track.MediaTypeId -> MediaType
        "M250,423 C240,423 240,335 232,335",       # Customer.SupportRepId -> Employee
        "M30,423 C8,423 8,335 28,335",             # Employee.ReportsTo -> Employee (self)
        "M470,367 C460,367 460,335 452,335",       # Invoice.CustomerId -> Customer
        "M720,367 C700,367 700,345 672,345",       # InvoiceLine.InvoiceId -> Invoice
        "M800,300 C800,282 570,292 570,272",       # InvoiceLine.TrackId -> Track
    ]
    for d in links:
        b += f'<path d="{d}" class="accs" marker-end="url(#arr)"/>'
    b += text(30, 468, "+ Playlist (18) · PlaylistTrack (8,715)", "m")
    write("chinook.svg", 950, 480, b)


def chinook_sales():
    b = text(30, 34, "Sales analysis · 销售分析 · Phân tích doanh số", "h")
    # join path
    for i, (name, sub) in enumerate([("Employee", "EmployeeId"), ("Customer", "SupportRepId → Employee"), ("Invoice", "CustomerId → Customer")]):
        y = 64 + i * 78
        b += f'<rect class="card" x="30" y="{y}" width="240" height="54" rx="10"/>'
        b += text(46, y + 23, name, "h") + text(46, y + 43, sub, "m")
        if i:
            b += arrow(150, y - 2, 150, y - 22)
    b += text(30, 312, "JOIN ×2 → GROUP BY agent", "code")
    b += table(30, 322, ["agent", "cust.", "sales"], [("Jane P.", "21", "833.04"), ("Margaret P.", "20", "775.40"), ("Steve J.", "18", "720.16")],
               [110, 60, 80])
    # chart
    years = [("2021", 449.46, 449.46), ("2022", 481.45, 930.91), ("2023", 469.58, 1400.49), ("2024", 477.53, 1878.02), ("2025", 450.58, 2328.60)]
    x0, base, top = 400, 400, 80
    b += text(x0, 62, "revenue per year (bars) · running total (line)", "s")
    b += f'<line x1="{x0}" x2="{x0+480}" y1="{base}" y2="{base}" class="ln"/>'
    pts = []
    for i, (y, rev, run) in enumerate(years):
        cx = x0 + 50 + i * 95
        bh = rev / 2400 * (base - top)
        b += f'<rect class="vfill" x="{cx-24}" y="{base-bh:.1f}" width="48" height="{bh:.1f}" rx="4"/>'
        b += text(cx, base - 12, f"{rev:.0f}", "t", "middle")
        b += text(cx, base + 18, y, "t", "middle")
        py = base - run / 2400 * (base - top)
        pts.append((cx, py))
        b += text(cx, py - 10, f"{run:.0f}", "code", "middle")
    b += '<polyline class="accs" points="' + " ".join(f"{x},{y:.1f}" for x, y in pts) + '"/>'
    for x, y in pts:
        b += f'<circle cx="{x}" cy="{y:.1f}" r="4.5" class="acc"/>'
    b += text(x0, base + 42, "SUM(revenue) OVER (ORDER BY year)", "code")
    write("chinook_sales.svg", 900, 460, b)


def favicon():
    s = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
         '<rect width="64" height="64" rx="16" fill="#4f46e5"/>'
         '<path d="M18 46 C18 26 30 16 48 16 C48 34 38 46 18 46 Z" fill="#a7f3d0"/>'
         '<path d="M18 46 L40 24" stroke="#065f46" stroke-width="3" stroke-linecap="round"/>'
         '</svg>')
    (OUT / "favicon.svg").write_text(s, encoding="utf-8")
    print("wrote favicon.svg")


def functions():
    b = text(30, 34, "INSTR · SUBSTR — cutting text apart", "h")
    email = "alice@corp.com"
    x0, y0, cw = 30, 78, 36
    for i, ch in enumerate(email):
        cls = "g1" if i < 5 else ("warn" if ch == "@" else "g3")
        x = x0 + i * cw
        b += f'<rect class="{cls}" x="{x}" y="{y0}" width="{cw-4}" height="36" rx="6"/>'
        b += text(x + (cw - 4) / 2, y0 + 23, ch, "t", "middle")
        b += text(x + (cw - 4) / 2, y0 - 8, i + 1, "m", "middle")
    b += text(x0 + 14 * cw + 10, y0 + 23, "← email", "m")
    b += f'<path d="M{x0},{y0+46} v8 h{5*cw-4} v-8" class="ln"/>' + text(x0 + 5 * cw / 2, y0 + 72, "'alice'", "code", "middle")
    b += f'<path d="M{x0+6*cw},{y0+46} v8 h{8*cw-4} v-8" class="ln"/>' + text(x0 + 6 * cw + 4 * cw, y0 + 72, "'corp.com'", "code", "middle")
    b += text(x0 + 5 * cw + 16, y0 + 72, "6", "h", "middle")
    b += text(30, 196, "INSTR(email, '@')               → 6", "code")
    b += text(30, 220, "SUBSTR(email, 1, 6 - 1)         → 'alice'", "code")
    b += text(30, 244, "SUBSTR(email, 6 + 1)            → 'corp.com'", "code")
    b += text(30, 268, "UPPER('alice') || '!'           → 'ALICE!'", "code")
    b += f'<line x1="560" x2="560" y1="180" y2="290" class="ln"/>'
    b += text(580, 196, "dates are text 'YYYY-MM-DD'", "s")
    b += text(580, 220, "strftime('%Y-%m', '2024-03-15')", "code") + text(580, 238, "→ '2024-03'", "m")
    b += text(580, 260, "date('2024-03-15', '+7 days')", "code") + text(580, 278, "→ '2024-03-22'", "m")
    write("functions.svg", 860, 300, b)


def venn_except(cx, cy, label):
    r = 38
    a, bb = cx - 24, cx + 24
    hh = (r * r - 24 * 24) ** 0.5
    s = f'<circle cx="{a}" cy="{cy}" r="{r}" class="vfill"/>'
    s += (f'<path class="bg" d="M{cx},{cy-hh:.2f} A{r},{r} 0 0 1 {cx},{cy+hh:.2f} A{r},{r} 0 0 1 {cx},{cy-hh:.2f} Z"/>')
    s += f'<circle cx="{a}" cy="{cy}" r="{r}" class="vline"/><circle cx="{bb}" cy="{cy}" r="{r}" class="vline"/>'
    s += text(a - 18, cy + 5, "A", "s", "middle") + text(bb + 18, cy + 5, "B", "s", "middle")
    s += text(cx, cy + r + 24, label, "code", "middle")
    return s


def set_ops():
    b = text(30, 34, "A = SELECT city FROM customers     B = SELECT location FROM departments", "code")
    panels = [
        (130, venn(130, 110, "full", "A UNION B"), ["Beijing", "Hangzhou", "Shanghai", "Shenzhen"], "4 rows, no duplicates"),
        (350, venn(350, 110, "inner", "A INTERSECT B"), ["Beijing", "Shanghai", "Shenzhen"], "in both"),
        (570, venn_except(570, 110, "A EXCEPT B"), ["Hangzhou"], "in A, not in B"),
    ]
    for cx, v, rows, note in panels:
        b += v
        for i, r in enumerate(rows):
            b += text(cx, 196 + i * 20, r, "t", "middle")
        b += text(cx, 196 + 4 * 20 + 6, note, "m", "middle")
    b += f'<rect class="warn" x="680" y="64" width="200" height="200" rx="12" opacity=".6"/>'
    b += text(780, 92, "A UNION ALL B", "code", "middle")
    b += text(780, 120, "keeps duplicates:", "m", "middle")
    b += text(780, 142, "6 + 5 = 11 rows", "h", "middle")
    b += text(780, 176, "faster — no", "m", "middle")
    b += text(780, 194, "duplicate check", "m", "middle")
    b += text(780, 236, "same column count", "s", "middle") + text(780, 254, "on both sides!", "s", "middle")
    write("set_ops.svg", 900, 300, b)


def create_table():
    b = text(30, 34, "Constraints guard the door · 约束就是门卫 · Ràng buộc là người gác cổng", "h")
    b += '<rect class="card" x="30" y="56" width="340" height="176" rx="10"/>'
    lines = [(0, "CREATE TABLE accounts ("), (1, "id      INTEGER PRIMARY KEY,"), (1, "email   TEXT NOT NULL UNIQUE,"),
             (1, "balance REAL NOT NULL DEFAULT 0"), (1, "        CHECK (balance >= 0)"), (0, ");")]
    for i, (ind, ln) in enumerate(lines):
        b += text(46 + ind * 20, 86 + i * 26, ln, "code" if ind == 0 else "t", extra='xml:space="preserve"')
    b += arrow(380, 144, 440, 144)
    rows = [("'a@x.com'", "10"), ("'a@x.com'", "5"), (None, "1"), ("'b@x.com'", "-3"), ("'c@x.com'", "(none)")]
    b += table(452, 64, ["email", "balance"], rows, [120, 80], "INSERT attempts",
               row_cls={0: "ok", 1: "bad", 2: "bad", 3: "bad", 4: "ok"}, marks={0: "✓", 1: "✗", 2: "✗", 3: "✗", 4: "✓"})
    why = ["", "UNIQUE", "NOT NULL", "CHECK", "DEFAULT 0"]
    for i, w in enumerate(why):
        if w:
            b += text(690, 64 + HH + i * RH + 18, w, "s okt" if i == 4 else "s badt")
    b += text(452, 64 + HH + 5 * RH + 26, "only valid rows get in → 2 rows", "m")
    write("create_table.svg", 820, 260, b)


def view_index_tx():
    b = ""
    # VIEW
    b += text(30, 34, "VIEW", "h") + text(30, 54, "a saved SELECT", "m")
    b += '<rect class="pill" x="30" y="66" width="250" height="40" rx="10"/>'
    b += text(42, 84, "CREATE VIEW big_orders AS", "code") + text(42, 100, "SELECT … WHERE amount >= 1000", "t")
    b += arrow(155, 110, 155, 136)
    b += '<rect x="30" y="142" width="250" height="132" rx="10" class="card" stroke-dasharray="6 4"/>'
    b += text(42, 164, "big_orders  (virtual table)", "s")
    for i, (p_, a_) in enumerate([("Laptop", "6999"), ("Monitor", "3198"), ("Desk Chair", "1299"), ("Desk Chair", "1299")]):
        b += text(42, 190 + i * 20, p_, "t") + text(268, 190 + i * 20, a_, "t", "end")
    b += text(30, 296, "no data copied — re-runs every time", "m")
    # INDEX
    b += text(320, 34, "INDEX", "h") + text(320, 54, "WHERE customer_id = 2", "code")
    b += text(320, 80, "without: SCAN", "s badt")
    for i in range(12):
        b += f'<rect x="{320 + i*20}" y="90" width="16" height="16" rx="3" class="{"g1" if i in (2, 4, 11) else "bad"}" opacity=".8"/>'
    b += text(320, 124, "reads all 12 rows", "m")
    b += text(320, 156, "with index: SEARCH", "s okt")
    idx = [("1", "#1 #2 #9"), ("2", "#3 #5 #12"), ("3", "#4 #7"), ("4", "#6 #10"), ("5", "#8 #11")]
    b += table(320, 166, ["customer_id", "rows"], idx, [100, 120], row_cls={1: "g1"})
    b += text(320, 166 + HH + 5 * RH + 20, "sorted → jumps straight to 2", "m")
    # TRANSACTION
    b += text(600, 34, "TRANSACTION", "h") + text(600, 54, "all or nothing", "m")
    b += pill(600, 66, 120, 28, "BEGIN")
    b += arrow(660, 96, 660, 112)
    b += '<rect class="warn" x="600" y="116" width="280" height="30" rx="8"/>' + text(612, 136, "UPDATE order 12 → cancelled", "t")
    b += '<rect class="warn" x="600" y="152" width="280" height="30" rx="8"/>' + text(612, 172, "INSERT order 13 (pending)", "t")
    b += arrow(680, 186, 640, 222) + arrow(800, 186, 840, 222)
    b += '<rect class="ok" x="580" y="226" width="130" height="50" rx="10"/>' + text(645, 248, "COMMIT ✓", "code", "middle") + text(645, 266, "both saved", "m", "middle")
    b += '<rect class="bad" x="770" y="226" width="130" height="50" rx="10"/>' + text(835, 248, "ROLLBACK ↺", "code", "middle") + text(835, 266, "neither happens", "m", "middle")
    write("view_index_tx.svg", 920, 360, b)


def project_budget():
    b = text(30, 34, "Project 1 · Family expense book · 家庭记账本 · Sổ chi tiêu gia đình", "h")
    b += er_box(30, 60, "members", "2 rows", [("id", "PK"), ("name", "UNIQUE")])
    b += er_box(30, 190, "categories", "4 rows", [("id", "PK"), ("name", "UNIQUE"), ("budget", "step 4")])
    b += er_box(400, 80, "expenses", "10 rows", [("id", "PK"), ("member_id", "FK"), ("category_id", "FK"), ("amount", "> 0"),
                                                ("spent_on", "date"), ("note", "")], w=230)
    b += '<path d="M400,141 C320,141 320,105 232,105" class="accs" marker-end="url(#arr)"/>'
    b += '<path d="M400,163 C320,163 320,235 232,235" class="accs" marker-end="url(#arr)"/>'
    b += text(680, 110, "who · what · how much · when", "s")
    b += text(680, 140, "① CREATE TABLE ×3", "m") + text(680, 160, "② INSERT data", "m") + text(680, 180, "③ GROUP BY month", "m")
    b += text(680, 200, "④ ALTER TABLE + budget", "m") + text(680, 220, "⑤ CREATE VIEW alerts", "m") + text(680, 240, "⑥ window: share %", "m")
    write("project_budget.svg", 900, 300, b)


def project_library():
    b = text(30, 34, "Project 2 · Community library · 社区图书馆 · Thư viện cộng đồng", "h")
    b += er_box(30, 70, "books", "5 rows", [("id", "PK"), ("title", ""), ("author", ""), ("year", "")])
    b += er_box(340, 70, "loans", "7 rows", [("id", "PK"), ("book_id", "FK"), ("reader_id", "FK"), ("borrowed_on", ""), ("returned_on", "NULL = out")], w=240)
    b += er_box(660, 70, "readers", "4 rows", [("id", "PK"), ("name", ""), ("joined_on", "")])
    b += '<path d="M340,147 C290,147 290,115 232,115" class="accs" marker-end="url(#arr)"/>'
    b += '<path d="M580,169 C620,169 620,115 658,115" class="accs" marker-end="url(#arr)"/>'
    b += text(30, 250, "many-to-many: one book → many loans ← one reader", "s")
    b += text(30, 274, "loans is the link table in the middle · loans 是中间表 · loans là bảng trung gian", "m")
    write("project_library.svg", 900, 300, b)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    for f in (schema, select, where, order_by, null, aggregate, group_by, inner_join, left_join, join_choose, join_distinct, subquery, case, cte, window, dml, functions, set_ops, create_table, view_index_tx,
              chinook, chinook_sales, project_budget, project_library, favicon):
        f()
