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
exports.deleteTask = exports.markTaskAsCompleted = exports.getTaskById = exports.getAllTasks = exports.createTask = void 0;
const client_1 = require("../config/client");
// create a task
const createTask = (title, description) => __awaiter(void 0, void 0, void 0, function* () {
    return client_1.prisma.task.create({
        data: { title, description },
    });
});
exports.createTask = createTask;
// get all tasks
const getAllTasks = () => __awaiter(void 0, void 0, void 0, function* () {
    return client_1.prisma.task.findMany();
});
exports.getAllTasks = getAllTasks;
// get task by id
const getTaskById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return client_1.prisma.task.findUnique({
        where: { id },
    });
});
exports.getTaskById = getTaskById;
// mark task as completed
const markTaskAsCompleted = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return client_1.prisma.task.update({
        where: { id },
        data: { completed: true },
    });
});
exports.markTaskAsCompleted = markTaskAsCompleted;
// delete task
const deleteTask = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return client_1.prisma.task.delete({
        where: { id },
    });
});
exports.deleteTask = deleteTask;
