
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const AIRoutes = require("./routes/AiRoutes");

dotenv.config();


connectDB();

const app = express();
app.use(cors());

app.use(express.json());

const taskRoutes = require("./routes/TaskRoutes");

app.use("/api/tasks", taskRoutes);
app.use("/api/ai", AIRoutes);

app.get("/", (req, res) => {
    res.send("Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});