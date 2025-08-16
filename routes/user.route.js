const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const { verifyToken, checkAdmin } = require("../middleware/auth");

router.get("/", verifyToken, checkAdmin, userController.getAllUsers);
router.get("/:id", verifyToken, checkAdmin, userController.getUserById);
router.post("/", verifyToken, checkAdmin, userController.createUser);
router.put("/:id", verifyToken, checkAdmin, userController.updateUser);
router.delete("/:id", verifyToken, checkAdmin, userController.deleteUser);

module.exports = router;
