const path = require("path");
const db = require("../config/db");

const { categories } = require("../models");

const getAllCategories = async (req, res) => {
  try {
    const { page, limit } = req.query;

    if (page && limit) {
      const offset = (page - 1) * limit;
      const result = await categories.findAndCountAll({
        limit: parseInt(limit),
        offset: parseInt(offset),
      });

      res.json({
        data: result.rows,
        meta: {
          total: result.count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(result.count / limit),
        },
      });
    } else {
      const allCategories = await categories.findAll();
      res.json(allCategories);
    }
  } catch (error) {
    console.error("Error in getAllCategories:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await categories.findByPk(id);

    if (!category) {
      return res.status(404).json({ message: "Không tìm thấy danh mục" });
    }
    res.json(category);
  } catch (error) {
    console.error("Error in getCategoryById:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({
        message: "Tên danh mục là bắt buộc và phải là chuỗi không rỗng",
      });
    }

    const newCategory = await categories.create({
      name: name.trim(),
    });

    res.status(201).json(newCategory);
  } catch (error) {
    console.error("Error in createCategory:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const category = await categories.findByPk(id);
    if (!category) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy danh mục để cập nhật" });
    }

    await category.update({ name });
    res.json(category);
  } catch (error) {
    console.error("Error in updateCategory:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await categories.findByPk(id);
    if (!category) {
      return res
        .status(404)
        .json({ message: "Không tìm thấy danh mục để xóa" });
    }

    await category.destroy();
    res.json({ message: "Xóa danh mục thành công" });
  } catch (error) {
    console.error("Error in deleteCategory:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
