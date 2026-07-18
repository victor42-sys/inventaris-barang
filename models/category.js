const db = require("../database/config");
const bcrypt = require("bcrypt");

class Category {

    static getAll() {
        return db.prepare(`
            SELECT * FROM categories
            ORDER BY id DESC
        `).all();
    }

    static getById(id) {
        return db.prepare(`
            SELECT * FROM categories
            WHERE id = ?
        `).get(id);
    }

    static create(category_name, description) {
        return db.prepare(`
            INSERT INTO categories (category_name, description)
            VALUES (?, ?)
        `).run(category_name, description);
    }

    static update(id, category_name, description) {
        return db.prepare(`
            UPDATE categories
            SET category_name = ?,
                description = ?
            WHERE id = ?
        `).run(category_name, description, id);
    }

    static delete(id) {
        return db.prepare(`
            DELETE FROM categories
            WHERE id = ?
        `).run(id);
    }

}

module.exports = Category;