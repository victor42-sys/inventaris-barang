const db = require("../database/config");
const bcrypt = require("bcrypt");

class Item {

    static getAll() {
        return db.prepare(`
            SELECT
                items.*,
                categories.category_name,
                users.nama
            FROM items
            JOIN categories
                ON items.category_id = categories.id
            JOIN users
                ON items.user_id = users.id
            ORDER BY items.id DESC
        `).all();
    }

    static getById(id) {
        return db.prepare(`
            SELECT * FROM items
            WHERE id = ?
        `).get(id);
    }

    static create(
        item_code,
        item_name,
        stock,
        item_condition,
        location,
        entry_date,
        category_id,
        user_id
    ) {
        return db.prepare(`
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
            item_code,
            item_name,
            stock,
            item_condition,
            location,
            entry_date,
            category_id,
            user_id
        );
    }

    static update(
        id,
        item_code,
        item_name,
        stock,
        item_condition,
        location,
        entry_date,
        category_id
    ) {
        return db.prepare(`
            UPDATE items
            SET
                item_code = ?,
                item_name = ?,
                stock = ?,
                item_condition = ?,
                location = ?,
                entry_date = ?,
                category_id = ?
            WHERE id = ?
        `).run(
            item_code,
            item_name,
            stock,
            item_condition,
            location,
            entry_date,
            category_id,
            id
        );
    }

    static delete(id) {
        return db.prepare(`
            DELETE FROM items
            WHERE id = ?
        `).run(id);
    }

}

module.exports = Item;