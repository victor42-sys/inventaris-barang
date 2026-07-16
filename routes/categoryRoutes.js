const express = require("express");
const router = express.Router();

const CategoryController = require("../controllers/CategoryController");

router.get("/", CategoryController.index);

router.get("/create", CategoryController.createPage);
router.post("/create", CategoryController.create);

router.get("/edit/:id", CategoryController.editPage);
router.post("/edit/:id", CategoryController.update);

router.get("/delete/:id", CategoryController.delete);

module.exports = router;