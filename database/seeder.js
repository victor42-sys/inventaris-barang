const db = require("./config");
const bcrypt = require("bcrypt");

db.pragma("foreign_keys = ON");

async function hashPassword(password) {
    return await bcrypt.hash(password, 10);
}

async function seedDatabase() {
    try {
        console.log("Memulai seeding database...");

        // ===============================
        // HAPUS DATA LAMA
        // ===============================
        console.log("Menghapus data lama...");

        db.prepare("DELETE FROM transactions").run();
        db.prepare("DELETE FROM items").run();
        db.prepare("DELETE FROM categories").run();
        db.prepare("DELETE FROM users").run();

        // ===============================
        // USERS
        // ===============================
        console.log("Seeding users...");

        const password = await hashPassword("123456");

        const users = [
            {
                nama: "Admin",
                email: "admin@gmail.com"
            },
            {
                nama: "mahen",
                email: "mahen@gmail.com"
            },
            {
                nama: "jisung",
                email: "jisung@gmail.com"
            }
        ];

        const userIds = [];

        for (const user of users) {
            const result = db.prepare(`
                INSERT INTO users (nama,email,password)
                VALUES (?,?,?)
            `).run(
                user.nama,
                user.email,
                password
            );

            userIds.push(result.lastInsertRowid);
        }

        // ===============================
        // CATEGORIES
        // ===============================
        console.log("Seeding categories...");

        const categories = [
            {
                category_name: "Laptop",
                description: "Semua jenis laptop"
            },
            {
                category_name: "Printer",
                description: "Perangkat printer"
            },
            {
                category_name: "Meja",
                description: "Meja kantor"
            },
            {
                category_name: "Kursi",
                description: "Kursi kantor"
            },
            {
                category_name: "Proyektor",
                description: "Perangkat proyektor"
            }
        ];

        const categoryIds = [];

        for (let i = 0; i < categories.length; i++) {

            const result = db.prepare(`
                INSERT INTO categories
                (category_name,description,user_id)
                VALUES (?,?,?)
            `).run(
                categories[i].category_name,
                categories[i].description,
                userIds[i % userIds.length]
            );

            categoryIds.push(result.lastInsertRowid);
        }

        // ===============================
        // ITEMS
        // ===============================
        console.log("Seeding items...");

        const items = [
            {
                item_code: "BRG001",
                item_name: "Laptop Asus",
                stock: 10,
                item_condition: "Baik",
                location: "Gudang A",
                entry_date: "2025-01-10"
            },
            {
                item_code: "BRG002",
                item_name: "Laptop Lenovo",
                stock: 7,
                item_condition: "Baik",
                location: "Gudang A",
                entry_date: "2025-01-12"
            },
            {
                item_code: "BRG003",
                item_name: "Printer Epson L3210",
                stock: 5,
                item_condition: "Baik",
                location: "Gudang B",
                entry_date: "2025-01-15"
            },
            {
                item_code: "BRG004",
                item_name: "Printer Canon",
                stock: 4,
                item_condition: "Rusak Ringan",
                location: "Gudang B",
                entry_date: "2025-01-20"
            },
            {
                item_code: "BRG005",
                item_name: "Meja Kantor",
                stock: 20,
                item_condition: "Baik",
                location: "Ruang Inventaris",
                entry_date: "2025-02-01"
            },
            {
                item_code: "BRG006",
                item_name: "Kursi Kantor",
                stock: 30,
                item_condition: "Baik",
                location: "Ruang Inventaris",
                entry_date: "2025-02-02"
            },
            {
                item_code: "BRG007",
                item_name: "Proyektor Epson",
                stock: 3,
                item_condition: "Baik",
                location: "Lab Multimedia",
                entry_date: "2025-02-05"
            },
            {
                item_code: "BRG008",
                item_name: "Monitor LG",
                stock: 8,
                item_condition: "Baik",
                location: "Lab Komputer",
                entry_date: "2025-02-10"
            }
        ];

        const itemIds = [];

        for (let i = 0; i < items.length; i++) {

            const item = items[i];

            const result = db.prepare(`
                INSERT INTO items
                (
                    item_code,
                    item_name,
                    stock,
                    item_condition,
                    location,
                    entry_date,
                    category_id,
                    user_id
                )
                VALUES (?,?,?,?,?,?,?,?)
            `).run(
                item.item_code,
                item.item_name,
                item.stock,
                item.item_condition,
                item.location,
                item.entry_date,
                categoryIds[i % categoryIds.length],
                userIds[i % userIds.length]
            );

            itemIds.push(result.lastInsertRowid);
        }

        // ===============================
        // TRANSACTIONS
        // ===============================
        console.log("Seeding transactions...");

        const transactions = [
            {
                transaction_type: "Masuk",
                quantity: 10,
                transaction_date: "2025-01-10",
                description: "Pembelian laptop"
            },
            {
                transaction_type: "Keluar",
                quantity: 2,
                transaction_date: "2025-01-18",
                description: "Digunakan ruang dosen"
            },
            {
                transaction_type: "Masuk",
                quantity: 5,
                transaction_date: "2025-01-20",
                description: "Pengadaan printer"
            },
            {
                transaction_type: "Keluar",
                quantity: 1,
                transaction_date: "2025-02-02",
                description: "Dipinjam laboratorium"
            },
            {
                transaction_type: "Masuk",
                quantity: 20,
                transaction_date: "2025-02-05",
                description: "Pengadaan meja"
            },
            {
                transaction_type: "Keluar",
                quantity: 5,
                transaction_date: "2025-02-12",
                description: "Penempatan ruang kelas"
            }
        ];

        for (let i = 0; i < transactions.length; i++) {

            const trx = transactions[i];

            db.prepare(`
                INSERT INTO transactions
                (
                    item_id,
                    user_id,
                    transaction_type,
                    quantity,
                    transaction_date,
                    description
                )
                VALUES (?,?,?,?,?,?)
            `).run(
                itemIds[i % itemIds.length],
                userIds[i % userIds.length],
                trx.transaction_type,
                trx.quantity,
                trx.transaction_date,
                trx.description
            );
        }

        console.log("\n Seeding berhasil!");
        console.log(`Users        : ${userIds.length}`);
        console.log(`Categories   : ${categoryIds.length}`);
        console.log(`Items        : ${itemIds.length}`);
        console.log(`Transactions : ${transactions.length}`);
        console.log("\n Database siap digunakan!");

    } catch (error) {
        console.error(" Error:", error);
    }
}

seedDatabase().then(() => process.exit(0));