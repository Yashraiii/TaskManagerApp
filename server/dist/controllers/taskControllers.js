"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.markTaskCompletedControllers = exports.deleteTaskController = exports.getTaskByIdController = exports.getAllTaskController = exports.createTaskController = void 0;
const service_1 = require("../services/service");
//calling create task service
const createTaskController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { title, description } = req.body;
    try {
        const newTask = yield (0, service_1.createTask)(title, description);
        return res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Internal server error",
            errror: err
        });
    }
});
exports.createTaskController = createTaskController;
const getAllTaskController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const tasks = yield (0, service_1.getAllTasks)();
        return res.status(200).json({
            message: "Tasks fetched successfully",
            tasks: tasks
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Internal server error",
            errror: err
        });
    }
});
exports.getAllTaskController = getAllTaskController;
const getTaskByIdController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const task = yield (0, service_1.getTaskById)(req.params.id);
        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }
        return res.status(200).json({
            message: "Task fetched successfully",
            task: task
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Internal server error",
            errror: err
        });
    }
});
exports.getTaskByIdController = getTaskByIdController;
const deleteTaskController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const task = yield (0, service_1.deleteTask)(req.params.id);
        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }
        return res.status(200).json({
            message: "Task deleted successfully",
            task: task
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Internal server error",
            errror: err
        });
    }
});
exports.deleteTaskController = deleteTaskController;
const markTaskCompletedControllers = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const task = yield (0, service_1.markTaskAsCompleted)(req.params.id);
        return res.status(200).json({
            message: "Task marked as completed",
            task: task
        });
    }
    catch (err) {
        res.status(500).json({
            message: "Internal server error",
            errror: err
        });
    }
});
exports.markTaskCompletedControllers = markTaskCompletedControllers;
