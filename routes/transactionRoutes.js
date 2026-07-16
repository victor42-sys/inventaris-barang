const express = require("express");
const router = express.Router();

const TransactionController = require("../controllers/TransactionController");

router.get("/", TransactionController.index);

router.get("/create", TransactionController.createPage);
router.post("/create", TransactionController.create);

router.get("/edit/:id", TransactionController.editPage);
router.post("/edit/:id", TransactionController.update);

router.get("/delete/:id", TransactionController.delete);

module.exports = router;