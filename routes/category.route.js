const express = require("express");
const router = express.Router();

const categoryController = require("../controllers/category.controller");
const { verifyToken, checkAdmin } = require("../middleware/auth");

// Category
router.get("/", categoryController.getAllCategories);
router.get("/:id", categoryController.getCategoryById);
router.post("/", categoryController.createCategory);
router.patch(
  "/:id",
  verifyToken,
  checkAdmin,
  categoryController.updateCategory
);
router.delete(
  "/:id",
  verifyToken,
  checkAdmin,
  categoryController.deleteCategory
);

module.exports = router;
