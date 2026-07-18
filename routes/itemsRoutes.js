const express = require("express");
const router = express.Router();

const ItemController = require("../controllers/ItemsController");

router.get("/", ItemController.index);

router.get("/create", ItemController.createPage);
router.post("/create", ItemController.create);

router.get("/edit/:id", ItemController.editPage);
router.post("/edit/:id", ItemController.update);

router.get("/delete/:id", ItemController.delete);

module.exports = router;