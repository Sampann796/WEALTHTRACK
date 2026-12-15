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

// Export the application.
module.exports = app;