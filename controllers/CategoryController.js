const Category = require("../models/Category");

class CategoryController {

    static index(req, res) {

        const categories = Category.getAll();

        res.render("pages/category/list", {
            categories
        });

    }

    static createPage(req, res) {
        res.render("pages/category/create");
    }

    static create(req, res) {

        const { category_name, description } = req.body;

        Category.create(category_name, description);

        res.redirect("/categories");
    }

    static editPage(req, res) {

        const category = Category.getById(req.params.id);

        res.render("pages/category/edit", {
            category
        });

    }

    static update(req, res) {

        const { category_name, description } = req.body;

        Category.update(
            req.params.id,
            category_name,
            description
        );

        res.redirect("/categories");
    }

    static delete(req, res) {

        Category.delete(req.params.id);

        res.redirect("/categories");
    }

}

module.exports = CategoryController;