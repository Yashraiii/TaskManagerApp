
import { Request, Response } from "express";
import {createTask,getAllTasks,getTaskById,deleteTask,markTaskAsCompleted} from "../services/service";

//calling create task service
const createTaskController=async(req:Request,res:Response)=>{
    const{title,description} = req.body;
    try{
        const newTask  = await createTask(title,description);
        return res.status(201).json({
            message:"Task created successfully",
            task:newTask
        })
    }
    catch(err){
        res.status(500).json({
            message:"Internal server error",
            errror:err
        })
    }
}
const getAllTaskController  = async(req:Request,res:Response)=>{
    try{
        const tasks = await getAllTasks();
        return res.status(200).json({
            message:"Tasks fetched successfully",
            tasks:tasks
        })
    }
    catch(err){
        res.status(500).json({
            message:"Internal server error",
            errror:err
        })
    }
}
const getTaskByIdController = async(req:Request,res:Response)=>{
    try{
        const task= await getTaskById(req.params.id as string);
        if(!task){
            return res.status(404).json({
                message:"Task not found"
            })
        }
        return res.status(200).json({
            message:"Task fetched successfully",
            task:task
        })
    }
    catch(err){
         res.status(500).json({
            message:"Internal server error",
            errror:err
        })
    }
}
const deleteTaskController = async(req:Request,res:Response)=>{
    try{
        const task = await deleteTask(req.params.id as string);
        if(!task){
            return res.status(404).json({
                message:"Task not found"
            })
        }
        return res.status(200).json({
            message:"Task deleted successfully",
            task:task
        })
    }
    catch(err){
         res.status(500).json({
            message:"Internal server error",
            errror:err
        })
    }
}
const markTaskCompletedControllers = async(req:Request, res:Response)=>{
    try{
        const task = await markTaskAsCompleted(req.params.id as string);
        return res.status(200).json({
            message:"Task marked as completed",
            task:task
        })
    }
    catch(err){
         res.status(500).json({
            message:"Internal server error",
            errror:err
        })
    }
}

export {createTaskController,getAllTaskController,getTaskByIdController,deleteTaskController,markTaskCompletedControllers}