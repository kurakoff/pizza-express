import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const db = new Database('/app/data/app.db');
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS pizzas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image TEXT NOT NULL,
    ingredients TEXT NOT NULL
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    items TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL UNIQUE,
    role TEXT DEFAULT 'user'
  )
`);

const seedPizzas = () => {
  const count = db.prepare('SELECT COUNT(*) as count FROM pizzas').get();
  if (count.count === 0) {
    const insert = db.prepare('INSERT INTO pizzas (name, description, price, image, ingredients) VALUES (?, ?, ?, ?, ?)');
    const pizzas = [
      ['Маргарита', 'Классическая пицца с томатным соусом, моцареллой и базиликом', 450, '/pizzas/margherita.svg', 'Томатный соус, моцарелла, базилик, оливковое масло'],
      ['Пепперони', 'Пицца с пикантной пепперони и сыром моцарелла', 520, '/pizzas/pepperoni.svg', 'Томатный соус, моцарелла, пепперони, орегано'],
      ['Гавайская', 'Пицца с курицей, ананасами и сыром', 550, '/pizzas/hawaiian.svg', 'Томатный соус, моцарелла, курица, ананас'],
      ['Четыре сыра', 'Пицца с четырьмя видами сыра', 580, '/pizzas/four-cheese.svg', 'Сливочный соус, моцарелла, пармезан, горгонзола, фета'],
      ['Мясная', 'Пицца с ассорти из мяса', 620, '/pizzas/meat.svg', 'Томатный соус, моцарелла, бекон, ветчина, пепперони, говядина'],
      ['Грибная', 'Пицца с шампиньонами и трюфельным маслом', 490, '/pizzas/mushroom.svg', 'Сливочный соус, моцарелла, шампиньоны, трюфельное масло, тимьян'],
      ['Дьябло', 'Острая пицца с салями и халапеньо', 560, '/pizzas/diablo.svg', 'Томатный соус, моцарелла, салями, халапеньо, перец чили'],
      ['Овощная', 'Лёгкая пицца с сезонными овощами', 430, '/pizzas/veggie.svg', 'Томатный соус, моцарелла, перец, помидоры, лук, оливки, шпинат'],
    ];
    for (const p of pizzas) {
      insert.run(...p);
    }
  }
};

seedPizzas();

app.get('/api/pizzas', (req, res) => {
  const pizzas = db.prepare('SELECT * FROM pizzas').all();
  res.json(pizzas);
});

app.post('/api/orders', (req, res) => {
  const { customer_name, phone, address, items, total } = req.body;
  const result = db.prepare(
    'INSERT INTO orders (customer_name, phone, address, items, total) VALUES (?, ?, ?, ?, ?)'
  ).run(customer_name, phone, address, JSON.stringify(items), total);
  res.json({ id: result.lastInsertRowid });
});

app.get('/api/orders', (req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
  res.json(orders);
});

app.post('/api/register', (req, res) => {
  const { name, phone } = req.body;
  try {
    const existing = db.prepare('SELECT * FROM users WHERE phone = ?').get(phone);
    if (existing) {
      return res.status(400).json({ error: 'Этот номер уже зарегистрирован' });
    }
    db.prepare('INSERT INTO users (name, phone, role) VALUES (?, ?, ?)').run(name, phone, 'user');
    res.json({ name, phone, role: 'user' });
  } catch (e) {
    res.status(500).json({ error: 'Ошибка регистрации' });
  }
});

app.post('/api/login', (req, res) => {
  const { name, phone } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE name = ? AND phone = ?').get(name, phone);
  if (!user) {
    return res.status(401).json({ error: 'Неверное имя или телефон' });
  }
  res.json({ name: user.name, phone: user.phone, role: user.role });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
