const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const filePath = "./qa.json";

// Lấy tất cả thẻ
app.get("/cards", (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath));
  res.json(data);
});

// Thêm thẻ
app.post("/cards", (req, res) => {
  const { front, back } = req.body;
  let data = JSON.parse(fs.readFileSync(filePath));
  const newCard = { id: Date.now(), front, back };
  data.push(newCard);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json(newCard);
});

// Xóa thẻ
app.delete("/cards/:id", (req, res) => {
  const id = parseInt(req.params.id);
  let data = JSON.parse(fs.readFileSync(filePath));
  data = data.filter(c => c.id !== id);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json({ success: true });
});

app.listen(5000, () => console.log("✅ Server chạy ở http://localhost:5000"));
