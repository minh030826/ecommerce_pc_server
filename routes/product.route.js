const express = require("express");
const router = express.Router();

const productController = require("../controllers/product.controller");
const { verifyToken, checkAdmin } = require("../middleware/auth");
const { productUploads } = require("../middleware/upload.middleware");

// Products
router.get("/categories", productController.getProductCategories);
router.get("/", productController.getProductList);
router.get("/:id", productController.getProductById);
router.post(
  "/",
  verifyToken,
  checkAdmin,
  productUploads.single("image"),
  productController.createProduct
);
router.patch("/:id", verifyToken, checkAdmin, productController.updateProduct);
router.delete("/:id", verifyToken, checkAdmin, productController.deleteProduct);

module.exports = router;
