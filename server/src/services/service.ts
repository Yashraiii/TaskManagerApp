import { prisma } from "../config/client";

// create a task
export  const createTask = async (title: string, description: string) => {
    return prisma.task.create({
        data: { title, description },
    });
};

// get all tasks
export const getAllTasks = async () => {
    return prisma.task.findMany();
};

// get task by id
export const getTaskById = async (id: string) => {
    return prisma.task.findUnique({
        where: { id },
    });
};

// mark task as completed
export const markTaskAsCompleted = async (id: string) => {
    return prisma.task.update({
        where: { id },
        data: { completed: true },
    });
};

// delete task
export const deleteTask = async (id: string) => {
    return prisma.task.delete({
        where: { id },
    });
};