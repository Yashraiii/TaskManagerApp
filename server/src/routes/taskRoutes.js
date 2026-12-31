"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//router
var express = require("express");
var router = express.Router();
var taskControllers_1 = require("../controllers/taskControllers");
router.post('/create', taskControllers_1.createTaskController);
router.get('/all', taskControllers_1.getAllTaskController);
router.get('/:id', taskControllers_1.getTaskByIdController);
router.delete('/:id', taskControllers_1.deleteTaskController);
router.put('/:id/complete', taskControllers_1.markTaskCompletedControllers);
exports.default = router;
