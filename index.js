const express = require("express"); // Import Express
const app = express(); // Khởi tạo Express application
const port = 3000; // Khai báo port

// Bắt tất cả HTTP GET requests, bao gồm cả "/"
app.get("/{*splat}", (req, res) => {
  res.json({
    message: "Just a simple request",
  });
});

// Khởi động server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
