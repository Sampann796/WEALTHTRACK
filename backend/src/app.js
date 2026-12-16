const express = require('express');
const cors = require('cors');

const app = express();

const authRoutes = require("./routes/routes");
// Configure JSON request parsing.
app.use(express.json());

// Configure CORS.
app.use(cors());
app.use("/api", authRoutes);
//app
app.get("/", (req,res)=>{
    
    return res.status(200).json({message: "Application is running"});
});

app.use((req, res) => {
    return res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
    if (err.name === "SequelizeUniqueConstraintError") {
        return res.status(409).json({ message: err.errors?.[0]?.message || "Duplicate entry" });
    }
    if (err.name === "SequelizeValidationError" || err.name === "SequelizeForeignKeyConstraintError") {
        return res.status(400).json({ message: err.errors?.[0]?.message || err.message });
    }

    const statusCode = err.statusCode || 500;
    return res.status(statusCode).json({
        message: err.message || "Internal Server Error"
    });
});

// Export the application.
module.exports = app;