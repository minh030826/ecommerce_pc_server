const { users } = require("../models");

const getAllUsers = async (req, res) => {
  try {
    let { page = 1, limit = 5 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const offset = (page - 1) * limit;

    const result = await users.findAndCountAll({
      attributes: { exclude: ["password", "refresh_token"] },
      limit,
      offset,
    });

    res.status(200).json({
      data: result.rows,
      meta: {
        total: result.count,
        page,
        limit,
        totalPages: Math.ceil(result.count / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await users.findByPk(req.params.id, {
      attributes: { exclude: ["password", "refresh_token"] },
    });
    if (!user) return res.status(400).json({ message: "Không tìm thấy user" });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Vui lòng nhập đầy đủ thông tin!" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Email không hợp lệ!" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Mật khẩu phải ít nhất 6 ký tự!" });
    }

    const existingUser = await users.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email đã được sử dụng!" });
    }

    if (role && !["user", "admin"].includes(role)) {
      return res.status(400).json({ message: "Role không hợp lệ!" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await users.create({
      username,
      email,
      password: hashedPassword,
      role: role || "user",
    });

    const { password: _, ...userWithoutPassword } = newUser.toJSON();
    res.status(201).json(userWithoutPassword);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { username, email, role } = req.body;
    const user = await users.findByPk(req.params.id);
    if (!user) return res.status(400).json({ message: "Không tìm thấy user" });

    await user.update({ username, email, role });
    res.status(200).json({ message: "Cập nhật user thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await users.findByPk(req.params.id);
    if (!user) return res.status(400).json({ message: "không tìm thấy user" });

    await user.destroy();
    res.status(200).json({ message: "Xoá user thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
