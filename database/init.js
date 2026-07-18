const db = require("./config");

db.pragma("foreign_keys = ON");

// =========================
// TABEL USERS
// =========================
db.exec(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,

    reset_token TEXT,
    reset_token_expired DATETIME,

    dibuat_pada DATETIME DEFAULT CURRENT_TIMESTAMP,
    diperbarui_pada DATETIME DEFAULT CURRENT_TIMESTAMP
);
`);

// =========================
// TABEL CATEGORIES
// =========================
db.exec(`
CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_name TEXT NOT NULL,
    description TEXT,
    user_id INTEGER NOT NULL,

    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);
`);

// =========================
// TABEL ITEMS
// =========================
db.exec(`
CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item_code TEXT UNIQUE NOT NULL,
    item_name TEXT NOT NULL,
    stock INTEGER NOT NULL,
    item_condition TEXT NOT NULL,
    location TEXT NOT NULL,
    entry_date DATE NOT NULL,
    category_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,

    FOREIGN KEY (category_id)
    REFERENCES categories(id)
    ON DELETE CASCADE,

    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);
`);

// =========================
// TABEL TRANSACTIONS
// =========================
db.exec(`
CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    transaction_type TEXT NOT NULL
        CHECK(transaction_type IN ('masuk','keluar')),
    quantity INTEGER NOT NULL,
    transaction_date DATE NOT NULL,
    description TEXT,

    FOREIGN KEY (item_id)
    REFERENCES items(id)
    ON DELETE CASCADE,

    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);
`);

// =========================
// INDEX
// =========================
db.exec(`
CREATE INDEX IF NOT EXISTS idx_categories_user
ON categories(user_id);

CREATE INDEX IF NOT EXISTS idx_items_category
ON items(category_id);

CREATE INDEX IF NOT EXISTS idx_items_user
ON items(user_id);

CREATE INDEX IF NOT EXISTS idx_transactions_item
ON transactions(item_id);

CREATE INDEX IF NOT EXISTS idx_transactions_user
ON transactions(user_id);
`);

console.log("Database berhasil dibuat!");