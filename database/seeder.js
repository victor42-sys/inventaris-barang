const db = require("../database/config");
const bcrypt = require("bcrypt");

db.pragma("foreign_keys = ON");

async function hashPassword(password) {
    return await bcrypt.hash(password, 10);
}

async function seedDatabase() {

    try {

        console.log("=================================");
        console.log(" MEMULAI SEED DATABASE");
        console.log("=================================");

        // =====================================
        // HAPUS DATA LAMA
        // =====================================

        console.log("Menghapus data lama...");

        db.prepare("DELETE FROM transactions").run();
        db.prepare("DELETE FROM items").run();
        db.prepare("DELETE FROM categories").run();
        db.prepare("DELETE FROM users").run();

        // Reset AUTOINCREMENT
        db.prepare("DELETE FROM sqlite_sequence").run();

        // =====================================
        // USERS
        // =====================================

        console.log("Seeding users...");

        const password = await hashPassword("123456");

        const users = [
            {
                nama: "Admin",
                email: "admin@gmail.com"
            },
            {
                nama: "Mahen",
                email: "mahen@gmail.com"
            },
            {
                nama: "Jisung",
                email: "jisung@gmail.com"
            },
            {
                nama: "Victor",
                email: "victor@gmail.com"
            },
            {
                nama: "Mutiah",
                email: "mutiah@gmail.com"
            }
        ];

        const userIds = [];

        for (const user of users) {

            const result = db.prepare(`
                INSERT INTO users
                (
                    nama,
                    email,
                    password
                )
                VALUES
                (
                    ?,?,?
                )
            `).run(
                user.nama,
                user.email,
                password
            );

            userIds.push(result.lastInsertRowid);
        }

        // =====================================
        // CATEGORIES
        // =====================================

        console.log("Seeding categories...");

        const categories = [
            {
                category_name: "Laptop",
                description: "Semua jenis laptop"
            },
            {
                category_name: "Printer",
                description: "Semua jenis printer"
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
            },
            {
                category_name: "Monitor",
                description: "Monitor komputer"
            },
            {
                category_name: "Keyboard",
                description: "Keyboard komputer"
            },
            {
                category_name: "Mouse",
                description: "Mouse komputer"
            }
        ];

        const categoryIds = [];

        for (let i = 0; i < categories.length; i++) {

            const category = categories[i];

            const result = db.prepare(`
                INSERT INTO categories
                (
                    category_name,
                    description,
                    user_id
                )
                VALUES
                (
                    ?,?,?
                )
            `).run(
                category.category_name,
                category.description,
                userIds[i % userIds.length]
            );

            categoryIds.push(result.lastInsertRowid);
        }

        // =====================================
        // ITEMS
        // =====================================

        console.log("Seeding items...");

        const items = [
            {
                item_code: "BRG001",
                item_name: "Laptop Asus VivoBook",
                stock: 10,
                item_condition: "Baik",
                location: "Gudang A",
                entry_date: "2025-01-10"
            },
            {
                item_code: "BRG002",
                item_name: "Laptop Lenovo IdeaPad",
                stock: 8,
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
                item_name: "Printer Canon G2010",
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
                item_name: "Monitor LG 24 inch",
                stock: 6,
                item_condition: "Baik",
                location: "Lab Komputer",
                entry_date: "2025-02-10"
            },
            {
                item_code: "BRG009",
                item_name: "Keyboard Logitech K120",
                stock: 15,
                item_condition: "Baik",
                location: "Gudang C",
                entry_date: "2025-02-15"
            },
            {
                item_code: "BRG010",
                item_name: "Mouse Logitech M90",
                stock: 20,
                item_condition: "Baik",
                location: "Gudang C",
                entry_date: "2025-02-16"
            },
            {
                item_code: "BRG011",
                item_name: "Laptop Acer Aspire",
                stock: 6,
                item_condition: "Baik",
                location: "Gudang A",
                entry_date: "2025-02-18"
            },
            {
                item_code: "BRG012",
                item_name: "Monitor Samsung 24 Inch",
                stock: 10,
                item_condition: "Baik",
                location: "Lab Komputer",
                entry_date: "2025-02-20"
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
                VALUES
                (
                    ?,?,?,?,?,?,?,?
                )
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

        // =====================================
        // TRANSACTIONS
        // =====================================

        console.log("Seeding transactions...");

        const transactions = [
            {
                transaction_type: "masuk",
                quantity: 10,
                transaction_date: "2025-01-10",
                description: "Pembelian Laptop Asus"
            },
            {
                transaction_type: "keluar",
                quantity: 2,
                transaction_date: "2025-01-18",
                description: "Digunakan ruang dosen"
            },
            {
                transaction_type: "masuk",
                quantity: 5,
                transaction_date: "2025-01-20",
                description: "Pengadaan Printer Epson"
            },
            {
                transaction_type: "keluar",
                quantity: 1,
                transaction_date: "2025-02-02",
                description: "Dipinjam laboratorium"
            },
            {
                transaction_type: "masuk",
                quantity: 20,
                transaction_date: "2025-02-05",
                description: "Pengadaan meja kantor"
            },
            {
                transaction_type: "keluar",
                quantity: 5,
                transaction_date: "2025-02-12",
                description: "Penempatan ruang kelas"
            },
            {
                transaction_type: "masuk",
                quantity: 8,
                transaction_date: "2025-02-15",
                description: "Pengadaan monitor"
            },
            {
                transaction_type: "keluar",
                quantity: 3,
                transaction_date: "2025-02-18",
                description: "Digunakan laboratorium"
            },
            {
                transaction_type: "masuk",
                quantity: 15,
                transaction_date: "2025-02-20",
                description: "Pengadaan keyboard"
            },
            {
                transaction_type: "keluar",
                quantity: 4,
                transaction_date: "2025-02-25",
                description: "Dipinjam ruang rapat"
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
                VALUES
                (
                    ?,?,?,?,?,?
                )
            `).run(
                itemIds[i % itemIds.length],
                userIds[i % userIds.length],
                trx.transaction_type,
                trx.quantity,
                trx.transaction_date,
                trx.description
            );
        }
        console.log("\n=================================");
        console.log("SEEDING BERHASIL!");
        console.log("=================================");

        console.log(`Users        : ${userIds.length}`);
        console.log(`Categories   : ${categoryIds.length}`);
        console.log(`Items        : ${itemIds.length}`);
        console.log(`Transactions : ${transactions.length}`);

        console.log("\nDatabase siap digunakan!");

    } catch (error) {

        console.error("\n=================================");
        console.error("SEEDING GAGAL!");
        console.error("=================================");
        console.error(error);

        process.exit(1);
    }

}

seedDatabase()
    .then(() => {
        console.log("\nProses seeding selesai.");
        process.exit(0);
    })
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
        