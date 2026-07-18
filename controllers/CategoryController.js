const Category = require("../models/category");

class CategoryController {

    // Menampilkan semua kategori
    static index(req, res) {

        const categories = Category.getAll();

        res.render("pages/category/list", {
            categories
        });

    }

    // Menampilkan halaman tambah kategori
    static createPage(req, res) {

        res.render("pages/category/create");

    }

    // Menyimpan kategori baru
    static create(req, res) {

        const { category_name, description } = req.body;

        Category.create(category_name, description);

        res.redirect("/categories");

    }

    // Menampilkan halaman edit kategori
    static editPage(req, res) {

        const category = Category.getById(req.params.id);

        if (!category) {
            return res.redirect("/categories");
        }

        res.render("pages/category/edit", {
            category
        });

    }

    // Mengupdate kategori
    static update(req, res) {

        const { category_name, description } = req.body;

        Category.update(
            req.params.id,
            category_name,
            description
        );

        res.redirect("/categories");

    }

    // Menghapus kategori
    static delete(req, res) {

        Category.delete(req.params.id);

        res.redirect("/categories");

    }

}

module.exports = CategoryController;