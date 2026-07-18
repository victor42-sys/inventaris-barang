const Transaction = require("./../models/Transaction");
const Item = require("./../models/items");

class TransactionController {

    static index(req, res) {

        const transactions = Transaction.getAll();

        console.log("Transactions:");
        console.log(transactions);

        res.render("pages/transaction/list", {
            transactions
        });

    }

    static createPage(req, res) {

        const items = Item.getAll();

        res.render("pages/transaction/create", {
            items
        });

    }

    static create(req, res) {

        const {
            item_id,
            transaction_type,
            quantity,
            transaction_date,
            description
        } = req.body;

        Transaction.create(
            item_id,
            req.session.user.id,
            transaction_type,
            quantity,
            transaction_date,
            description
        );

        res.redirect("/transactions");
    }

    static editPage(req, res) {
    const transaction = Transaction.getById(req.params.id);

    if (!transaction) {
        return res.status(404).send("Transaction not found");
    }

    const items = Item.getAll();

    res.render("pages/transaction/edit", {
        transaction,
        items
    });
}

    static update(req, res) {

        const {
            item_id,
            transaction_type,
            quantity,
            transaction_date,
            description
        } = req.body;

        Transaction.update(
            req.params.id,
            item_id,
            transaction_type,
            quantity,
            transaction_date,
            description
        );

        res.redirect("/transactions");
    }

    static delete(req, res) {

        Transaction.delete(req.params.id);

        res.redirect("/transactions");
    }

}

module.exports = TransactionController;