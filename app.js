const express = require("express");
const path = require("path");
const morgan = require("morgan");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

require("dotenv").config();

// const http = require("http");
// const { Server } = require("socket.io");

// const server = http.createServer(app);
// const io = new Server(server, { cors: { origin: "*" } });

// const ADMIN_ROOM = "admin_room";

// io.on("connection", (socket) => {
//   console.log("Một người dùng đã kết nối: ", socket.id);

//   // Lăng nghe khi một khách hàng bắt đầu chat
//   socket.on("client_join_chat", (userData) => {
//     // userData có thể là { userId: 123} hoặc {guestId: "xyz"}
//     const roomName = userData.userId
//       ? `user_${userData.userId}`
//       : `guest_${userData.guestId}`;
//     socket.join(roomName);
//     console.log(`Client ${socket.id} đã tham gia phòng ${roomName}`);
//     // Thông báo cho admin có cuộc chat mới
//     io.to(ADMIN_ROOM).emit("new_chat_session", {
//       roomName,
//       clientId: socket.id,
//     });
//   });

//   // Lắng nghe sự kiện khi admin tham gia dashboard
//   socket.on("admin_join_dashboard", () => {
//     socket.join(ADMIN_ROOM);
//     console.log(`Admin ${socket.id} đã tham gia dashboard`);
//   });

//   // lắng nghe tin nhắn từ client ( cả guest và user)
//   socket.on("client_send_message", (data) => {
//     // data: {roomName: "user_123", message: "Xin chào"}
//     // Gửi tin nhắn này vào phòng của client và phòng của admin
//     io.to(data.roomName).to(ADMIN_ROOM).emit("receive_message", {
//       roomName: data.roomName,
//       sender: socket.id,
//       message: data.message,
//     });
//   });

//   // lắng nghe tin nhắn từ admin
//   socket.on("admin_send_message", (data) => {
//     // data: {roomName: "user_123", message: "Shop có thể giúp gì cho bạn?"}
//     // Gửi tin nhắn này vào phòng của client và phòng của admin
//     io.to(data.roomName).to(ADMIN_ROOM).emit("receive_message", {
//       roomName: data.roomName,
//       sender: "Shop",
//       message: data.message,
//     });
//   });

//   socket.on("disconnect", () => {
//     console.log("Người đùng đã ngắt kết nối: ", socket.id);
//   });
// });

const authRoutes = require("./routes/auth.route");
const productRoutes = require("./routes/product.route");
const categoryRoutes = require("./routes/category.route");
const userRoutes = require("./routes/user.route");
const { Socket } = require("dgram");

const app = express();

app.use(express.static("public"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/users", userRoutes);

app.listen(3000, () => {
  console.log("Đã chạy ok");
});
