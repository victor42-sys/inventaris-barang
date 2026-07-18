const Item = require("../models/items");
const Category = require("../models/category");

class ItemsController {

    static index(req, res) {

        const items = Item.getAll();

        res.render("pages/item/list", {
            items
        });

    }

    static createPage(req, res) {

        const categories = Category.getAll();

        res.render("pages/item/create", {
            categories
        });

    }

    static create(req, res) {

        const {
            item_code,
            item_name,
            stock,
            item_condition,
            location,
            entry_date,
            category_id
        } = req.body;

        Item.create(
            item_code,
            item_name,
            stock,
            item_condition,
            location,
            entry_date,
            category_id,
            req.session.user.id
        );

        res.redirect("/items");
    }

    static editPage(req, res) {

        const item = Item.getById(req.params.id);
        const categories = Category.getAll();

        res.render("pages/item/edit", {
            item,
            categories
        });

    }

    static update(req, res) {

        const {
            item_code,
            item_name,
            stock,
            item_condition,
            location,
            entry_date,
            category_id
        } = req.body;

        Item.update(
            req.params.id,
            item_code,
            item_name,
            stock,
            item_condition,
            location,
            entry_date,
            category_id
        );

        res.redirect("/items");
    }

    static delete(req, res) {

        Item.delete(req.params.id);

        res.redirect("/items");
    }

}

module.exports = ItemsController;