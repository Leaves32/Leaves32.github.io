// Sample database used by every lesson, example and exercise.
// 所有课程、示例和练习共用的示例数据库。
const SEED_SQL = `
CREATE TABLE departments (
  id       INTEGER PRIMARY KEY,
  name     TEXT NOT NULL,
  location TEXT
);

CREATE TABLE employees (
  id         INTEGER PRIMARY KEY,
  name       TEXT NOT NULL,
  dept_id    INTEGER REFERENCES departments(id),
  title      TEXT,
  salary     INTEGER,
  hire_date  TEXT,
  manager_id INTEGER REFERENCES employees(id),
  email      TEXT
);

CREATE TABLE customers (
  id          INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  city        TEXT,
  signup_date TEXT
);

CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(id),
  product     TEXT,
  category    TEXT,
  quantity    INTEGER,
  price       INTEGER,
  order_date  TEXT,
  status      TEXT
);

INSERT INTO departments VALUES
 (1, 'Engineering', 'Shanghai'),
 (2, 'Marketing',   'Beijing'),
 (3, 'Sales',       'Shenzhen'),
 (4, 'HR',          'Shanghai'),
 (5, 'Legal',       'Beijing');

INSERT INTO employees VALUES
 (1,  'Alice', 1,    'Engineering Manager', 28000, '2018-03-15', NULL, 'alice@corp.com'),
 (2,  'Bob',   1,    'Engineer',            18000, '2019-07-01', 1,    'bob@corp.com'),
 (3,  'Carol', 1,    'Engineer',            21000, '2020-01-20', 1,    NULL),
 (4,  'David', 2,    'Marketing Lead',      20000, '2017-11-05', NULL, 'david@corp.com'),
 (5,  'Emma',  2,    'Designer',            15000, '2021-04-12', 4,    'emma@corp.com'),
 (6,  'Frank', 3,    'Sales Rep',           12000, '2022-02-28', 8,    NULL),
 (7,  'Grace', 3,    'Sales Rep',           13500, '2021-09-09', 8,    'grace@corp.com'),
 (8,  'Henry', 3,    'Sales Manager',       23000, '2016-05-30', NULL, 'henry@corp.com'),
 (9,  'Ivy',   4,    'HR Specialist',       11000, '2023-03-01', NULL, 'ivy@corp.com'),
 (10, 'Jack',  NULL, 'Intern',               6000, '2024-06-15', 1,    NULL);

INSERT INTO customers VALUES
 (1, 'Li Wei',    'Shanghai', '2022-01-10'),
 (2, 'Wang Fang', 'Beijing',  '2022-03-22'),
 (3, 'Zhang Min', 'Shenzhen', '2022-07-05'),
 (4, 'Chen Jie',  'Shanghai', '2023-02-14'),
 (5, 'Liu Yang',  'Hangzhou', '2023-08-30'),
 (6, 'Zhao Lei',  'Beijing',  '2024-01-02');

INSERT INTO orders VALUES
 (1,  1, 'Laptop',       'Electronics', 1, 6999, '2024-01-05', 'completed'),
 (2,  1, 'Mouse',        'Electronics', 2,   99, '2024-01-05', 'completed'),
 (3,  2, 'Coffee Beans', 'Food',        3,   88, '2024-02-11', 'completed'),
 (4,  3, 'Desk Chair',   'Furniture',   1, 1299, '2024-02-20', 'shipped'),
 (5,  2, 'Headphones',   'Electronics', 1,  899, '2024-03-02', 'completed'),
 (6,  4, 'Bookshelf',    'Furniture',   1,  799, '2024-03-15', 'cancelled'),
 (7,  3, 'Green Tea',    'Food',        5,   45, '2024-03-28', 'completed'),
 (8,  5, 'Monitor',      'Electronics', 2, 1599, '2024-04-08', 'shipped'),
 (9,  1, 'Desk Lamp',    'Furniture',   1,  259, '2024-04-19', 'completed'),
 (10, 4, 'Keyboard',     'Electronics', 1,  499, '2024-05-03', 'completed'),
 (11, 5, 'Coffee Beans', 'Food',        2,   88, '2024-05-21', 'pending'),
 (12, 2, 'Desk Chair',   'Furniture',   1, 1299, '2024-06-01', 'completed');
`;

if (typeof module !== "undefined") module.exports = { SEED_SQL };
