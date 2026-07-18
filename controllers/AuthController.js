const bcrypt = require("bcrypt");
const crypto = require("crypto");

const User = require("../models/User");
const { transporter } = require("../config/mail");

class AuthController {

    // ======================
    // LOGIN
    // ======================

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

    // ======================
    // LOGOUT
    // ======================

    static logout(req, res) {

        req.session.destroy(() => {
            res.redirect("/login");
        });

    }

    // ======================
    // FORGOT PASSWORD
    // ======================

    static forgotPasswordPage(req, res) {

        res.render("pages/auth/forgot-password");

    }

    static async forgotPassword(req, res) {

        try {

            const { email } = req.body;

            const user = User.getByEmail(email);

            if (!user) {
                return res.render("pages/auth/forgot-password", {
                    error: "Email tidak ditemukan!"
                });
            }

            // Generate Token
            const token = crypto.randomBytes(32).toString("hex");

            // Simpan token ke database
            User.saveResetToken(user.id, token);

            // Link reset password
            const resetLink = `${process.env.APP_URL}/reset-password?token=${token}`;

            // Kirim email ke Mailtrap
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: user.email,
                subject: "Reset Password Inventaris Barang",
                html: `
                    <h2>Reset Password</h2>

                    <p>Halo <b>${user.nama}</b>,</p>

                    <p>Silakan klik tombol di bawah untuk mereset password Anda.</p>

                    <p>
                        <a href="${resetLink}"
                        style="
                            background:#0d6efd;
                            color:white;
                            padding:10px 20px;
                            text-decoration:none;
                            border-radius:5px;
                        ">
                            Reset Password
                        </a>
                    </p>

                    <p>Atau buka link berikut:</p>

                    <p>${resetLink}</p>
                `
            });

            res.render("pages/auth/forgot-password", {
                success: "Link reset password berhasil dikirim ke email."
            });

        } catch (err) {

            console.log(err);

            res.render("pages/auth/forgot-password", {
                error: "Gagal mengirim email reset password."
            });

        }

    }

    // ======================
    // RESET PASSWORD
    // ======================

    static resetPasswordPage(req, res) {

        res.render("pages/auth/reset-password", {
            token: req.query.token
        });

    }

    static async resetPassword(req, res) {

        try {

            const { token, password } = req.body;

            const user = User.getByResetToken(token);

            if (!user) {
                return res.render("pages/auth/reset-password", {
                    error: "Token tidak valid!",
                    token
                });
            }

            const hash = await bcrypt.hash(password, 10);

            User.updatePassword(user.id, hash);

            res.render("pages/auth/login", {
                success: "Password berhasil direset. Silakan login kembali."
            });

        } catch (err) {

            console.log(err);

            res.render("pages/auth/reset-password", {
                error: "Reset password gagal!"
            });

        }

    }

}

module.exports = AuthController;