const db = require("../database/config");
const bcrypt = require("bcrypt");

class User {

    static getByEmail(email) {
        return db.prepare(`
            SELECT *
            FROM users
            WHERE email = ?
        `).get(email);
    }

    static getById(id) {
        return db.prepare(`
            SELECT *
            FROM users
            WHERE id = ?
        `).get(id);
    }

    static saveResetToken(id, token) {

        const expired = new Date(Date.now() + 1000 * 60 * 30).toISOString();

        db.prepare(`
            UPDATE users
            SET
                reset_token = ?,
                reset_token_expired = ?
            WHERE id = ?
        `).run(token, expired, id);

    }

    static getByResetToken(token) {

        return db.prepare(`
            SELECT *
            FROM users
            WHERE reset_token = ?
        `).get(token);

    }

    static updatePassword(id, password) {

        db.prepare(`
            UPDATE users
            SET
                password = ?,
                reset_token = NULL,
                reset_token_expired = NULL
            WHERE id = ?
        `).run(password, id);

    }

}

module.exports = User;