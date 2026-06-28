require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const authRoutes = require("./routes/authRoutes");
const apiKeyRoutes = require("./routes/apiKeyRoutes");
const demoRoutes = require("./routes/demoRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const logRoutes = require("./routes/logRoutes");


const app = express();


app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/auth", authRoutes);
app.use("/apikey", apiKeyRoutes);
app.use("/demo", demoRoutes);
app.use("/analytics", analyticsRoutes);
app.use("/logs", logRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "API Platform V2 Running"
    });
});




const PORT = process.env.PORT || 3005;


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});