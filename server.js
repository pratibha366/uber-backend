const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// ADD THIS → Import user routes
const userRoutes = require("./routes/user.route");

// DEFAULT ROUTE
app.get('/', (req, res) => {
    res.send('Server is running!');
});

// ADD THIS → Use user routes
app.use("/users", userRoutes);

// PORT
const PORT = process.env.PORT || 5000;

// CONNECT MONGO
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// START SERVER
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
