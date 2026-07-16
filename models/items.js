const db = require("../database/config");

class Item {

    static getAll() {
        return db.prepare(`
            SELECT
                items.*,
                categories.category_name,
                users.nama
            FROM items
            INNER JOIN categories
                ON items.category_id = categories.id
            INNER JOIN users
                ON items.user_id = users.id
            ORDER BY items.id DESC
        `).all();
    }

    static getById(id) {
        return db.prepare(`
            SELECT * FROM items
            WHERE id=?
        `).get(id);
    }

}

module.exports = Item;