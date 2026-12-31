"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express = require("express");
var cors = require("cors");
var taskRoutes_1 = require("./routes/taskRoutes");
var PORT = process.env.PORT || 8000;
var app = express();
app.use(cors());
app.use(express.json());
app.use('/api/tasks', taskRoutes_1.default);
app.listen(PORT, function () {
    console.log("Server is running on port ".concat(PORT));
});
