const db = require("../database/config");
const bcrypt = require("bcrypt");

class Transaction {

    static getAll() {
        return db.prepare(`
            SELECT
                transactions.*,
                items.item_name,
                users.nama
            FROM transactions
            INNER JOIN items
                ON transactions.item_id = items.id
            INNER JOIN users
                ON transactions.user_id = users.id
            ORDER BY transactions.id DESC
        `).all();
    }

}

module.exports = Transaction;