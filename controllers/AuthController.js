const bcrypt = require("bcrypt");
const User = require("../models/User");

class AuthController {

    static loginPage(req, res) {
        res.render("pages/auth/login");
    }

    static async login(req, res) {

        const { email, password } = req.body;

        const user = User.getByEmail(email);

        if (!user) {
            return res.render("pages/auth/login", {
                error: "Email tidak ditemukan!"
            });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.render("pages/auth/login", {
                error: "Password salah!"
            });
        }

        req.session.user = user;

        res.redirect("/dashboard");
    }

    static logout(req, res) {
        req.session.destroy(() => {
            res.redirect("/login");
        });
    }

}

module.exports = AuthController;