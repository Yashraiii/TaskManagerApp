//router
const express = require("express");
const router= express.Router();

import {createTaskController,getAllTaskController,getTaskByIdController,deleteTaskController,markTaskCompletedControllers} from "../controllers/taskControllers";

router.post('/create',createTaskController);
router.get('/all',getAllTaskController);
router.get('/:id',getTaskByIdController);
router.delete('/:id',deleteTaskController);
router.put('/:id/complete',markTaskCompletedControllers);
export default router;